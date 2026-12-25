import { NextRequest, NextResponse } from "next/server";
import { ADMIN_USERS, AdminUser } from "@/lib/users";
import { AUTH_COOKIE } from "@/lib/auth";

export function proxy(request: NextRequest) {
  // 2. get pathName to check current route
  const pathName = request.nextUrl.pathname;
  // 3. read the cookie from the requested path
  const cookie = request.cookies.get(AUTH_COOKIE)?.value;
  // 4. actually check if cookie matches admins credentials
  const isValidAdmin = Boolean(cookie) && ADMIN_USERS.some(
    (admin: AdminUser) => String(admin.id) === cookie
  )
  // 5. handle unauthenticated users navigating to `/admin` route
  if (!isValidAdmin && pathName.startsWith("/admin")) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 6. handle admin users navigating to login
  if (isValidAdmin && pathName === "/login") {
    return NextResponse.redirect(new URL('/admin', request.url));
  }
  // 7. otherwise the request continues
  return NextResponse.next();
}

// 1. export which routes should be watched
export const config = {
  matcher: ["/admin/:path*", "/login"],
};
