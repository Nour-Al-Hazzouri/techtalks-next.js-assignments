"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getIronSession } from "iron-session";
import { type SessionData, sessionOptions } from "@/lib/auth";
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
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  session.adminId = admin.id;
  await session.save();
  redirect("/admin");
}
