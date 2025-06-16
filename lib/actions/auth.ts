"use server";

import { AuthCredentials } from "@/types";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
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
    // Validate input
    if (!email || !password) {
      return { success: false, error: "Email ve şifre gereklidir" };
    }

    // Rate limiting check
    const ip = (await headers()).get("x-forwarded-for") || "127.0.0.1";
    const { success: rateLimitSuccess } = await ratelimit.limit(ip);

    if (!rateLimitSuccess) {
      return { success: false, error: "Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin." };
    }

    // Attempt to sign in with NextAuth
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    // Handle NextAuth response
    if (!result) {
      return { success: false, error: "Kimlik doğrulama hatası" };
    }

    if (result.error) {
      return { success: false, error: "Geçersiz email veya şifre" };
    }

    // Get user role for redirection
    const user = await db
      .select({
        id: users.id,
        email: users.email,
        role: users.role
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (user.length === 0) {
      return { success: false, error: "Kullanıcı bulunamadı" };
    }

    // Return success with appropriate redirect URL
    return {
      success: true,
      redirectUrl: user[0].role === "ADMIN" ? "/admin/" : "/"
    };

  } catch (error) {
    console.error("SignIn error:", error);
    return {
      success: false,
      error: "Giriş yapılırken bir hata oluştu. Lütfen daha sonra tekrar deneyin."
    };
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

    const signInResult = await signInWithCredentials({ email, password });

    if (!signInResult.success) {
      return { success: false, error: signInResult.error || "Signin after registration failed" };
    }

    // Kullanıcı rolünü kontrol et ve yönlendirme URL'sini döndür
    const user = await db
      .select({
        id: users.id,
        email: users.email,
        role: users.role
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (user.length === 0) {
      return { success: false, error: "User not found" };
    }

    console.log("User role after signup:", user[0].role); // Debug için rol bilgisini logla

    if (user[0].role === "ADMIN") {
      return { success: true, redirectUrl: "/admin/" };
    } else {
      return { success: true, redirectUrl: "/" };
    }
  } catch (error) {
    console.error("Signup error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Signup error"
    };
  }
};