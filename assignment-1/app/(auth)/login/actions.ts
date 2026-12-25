"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/auth";
import { ADMIN_USERS } from "@/lib/users";

export interface LoginState {
  error: string | null;
}

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const admin = ADMIN_USERS.find(
    (user) => user.email === email && user.password === password
  );

  if (!admin) {
    return { error: "Invalid email or password." };
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, admin.id, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });
  redirect("/admin");
}
