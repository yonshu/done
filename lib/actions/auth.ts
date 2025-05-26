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
 *
 * This function performs the following:
 * 1. Retrieves the client's IP address from the request headers and applies rate limiting.
 * 2. If rate limiting fails, redirects the client to the "/too-fast" page.
 * 3. Signs in the user using the provided credentials.
 * 4. Logs and returns an error message in case of failure at any step.
 */
export const signInWithCredentials = async (
  params: Pick<AuthCredentials, "email" | "password">,
) => {
  const { email, password } = params;

  const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
  const { success } = await ratelimit.limit(ip);

  if (!success) return redirect("/too-fast");

  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      return { success: false, error: result.error };
    }

    return { success: true };
  } catch (error) {
    console.log(error, "Signin error");
    return { success: false, error: "Signin error" };
  }
};

/**
 * Registers a new user in the system.
 *
 * @param params - An object containing the user's full name, email, and password.
 * @returns An object indicating the success or failure of the operation, and an error message if applicable.
 *
 * This function performs the following:
 * 1. Retrieves the client's IP address from the request headers and applies rate limiting.
 * 2. Checks if a user with the provided email already exists in the database.
 * 3. Hashes the user's password and stores the new user details in the database.
 * 4. Triggers an onboarding workflow for the new user.
 * 5. Attempts to sign in the new user using the provided credentials.
 * 6. Logs and returns an error message in case of failure at any step.
 */

export const signUp = async (params: AuthCredentials) => {
  const { fullName, email, password } = params;

  const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
  const { success } = await ratelimit.limit(ip);

  if (!success) return redirect("/too-fast");

  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existingUser.length > 0) {
    return { success: false, error: "User already exists" };
  }

  const hashedPassword = await hash(password, 10);

  try {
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
    console.log("url", URL);
    

    await signInWithCredentials({ email, password });

    return { success: true };
  } catch (error) {
    console.log(error, "Signup error");
    return { success: false, error: "Signup error" };
  }
};