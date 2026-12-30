import type { SessionOptions } from "iron-session";

export const AUTH_COOKIE = "admin_session";

export interface SessionData {
  adminId?: string;
}

export const sessionOptions: SessionOptions = {
  password:
    process.env.SESSION_SECRET ??
    "complex_password_at_least_32_characters_long_dev_only",
  cookieName: AUTH_COOKIE,
  cookieOptions: {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  },
};
