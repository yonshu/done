// app/actions/auth.tsAdd commentMore actions
"use server";

import { signOut } from "@/auth";

export async function logoutAction() {
  await signOut({ redirectTo: "/sign-in" });
}