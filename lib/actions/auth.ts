"use server";

import { AuthCredentials } from "@/types";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ratelimit from "../ratelimit";
import { workflowClient } from "@/lib/workflow";
import config from "@/lib/config";
import { signIn } from '@/auth';
import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { hash } from "bcryptjs";

/**
 * Signs in a user with the provided email and password.
 *
 * @param params - An object containing the user's email and password.
 * @returns An object indicating the success or failure of the operation, and an error message if applicable.
 */
export const signInWithCredentials = async (
  params: Pick<AuthCredentials, "email" | "password">,
) => {
  const { email, password } = params;

  try {
    const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      console.error("Rate limit exceeded for IP:", ip);
      return redirect("/too-fast");
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/",
    });

    if (!result) {
      console.error("No response received from signIn");
      return { success: false, error: "No response from authentication provider" };
    }

    if (result.error) {
      console.error("Authentication error:", result.error);
      return { success: false, error: result.error };
    }

    return { success: true };
  } catch (error) {
    console.error("SignIn threw an unexpected error:", error);
    return { success: false, error: "Signin error (fetch failed or internal server error)" };
  }
};

/**
 * Registers a new user in the system.
 *
 * @param params - An object containing the user's full name, email, and password.
 * @returns An object indicating the success or failure of the operation, and an error message if applicable.
 */
export const signUp = async (params: AuthCredentials) => {
  const { fullName, email, password } = params;

  try {
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      return { success: false, error: "User already exists" };
    }

    const hashedPassword = await hash(password, 10);

    await db.insert(users).values({
      fullName,
      email,
      password: hashedPassword,
    });

    await workflowClient.trigger({
      url: `${config.env.apiEndpoint}/api/workflows/onboarding`,
      body: {
        email,
        fullName,
      },
    });

    const signInResult = await signInWithCredentials({ email, password });

    if (!signInResult.success) {
      return { success: false, error: signInResult.error || "Signin after registration failed" };
    }

    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return { success: false, error: "Signup error" };
  }
};