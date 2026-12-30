import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { ADMIN_USERS, AdminUser } from "@/lib/users";
import { type SessionData, sessionOptions } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  // 2. get pathName to check current route
  const pathName = request.nextUrl.pathname;
  // 3. read the signed session cookie from the request
  const response = NextResponse.next();
  const session = await getIronSession<SessionData>(
    request,
    response,
    sessionOptions
  );
  // 4. actually check if session adminId matches admins credentials
  const isValidAdmin =
    Boolean(session.adminId) &&
    ADMIN_USERS.some((admin: AdminUser) => admin.id === session.adminId);
  // 5. handle unauthenticated users navigating to `/admin` route
  if (!isValidAdmin && pathName.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 6. handle admin users navigating to login
  if (isValidAdmin && pathName === "/login") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  // 7. otherwise the request continues
  return response;
}

// 1. export which routes should be watched
export const config = {
  matcher: ["/admin/:path*", "/login"],
};
