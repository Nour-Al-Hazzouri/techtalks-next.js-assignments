import type { SessionOptions } from "iron-session";

export const AUTH_COOKIE = "admin_session";

export interface SessionData {
  adminId?: string;
}

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error("SESSION_SECRET environment variable is required");
}

export const sessionOptions: SessionOptions = {
  password: sessionSecret,
  cookieName: AUTH_COOKIE,
  cookieOptions: {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  },
};
