import { NextResponse, type NextRequest } from "next/server";
import { isAuthenticatedCookieHeader } from "@/lib/admin-auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const loggedIn = isAuthenticatedCookieHeader(request.headers.get("cookie"));
  const isLogin = pathname === "/admin/login";

  if (!loggedIn && !isLogin) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (loggedIn && isLogin) {
    return NextResponse.redirect(new URL("/admin/leads", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
