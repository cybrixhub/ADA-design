import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { SESSION_COOKIE, sessionSecret } from "@/lib/admin/secret";

// First check only: is there a validly signed session? Every page, action and
// API route then checks the account and its role in the database.

const PUBLIC = ["/dashboard/login", "/dashboard/signup", "/dashboard/forgot-password", "/dashboard/reset-password"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // The old admin panel moved into the dashboard
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const to = pathname.startsWith("/admin/projects") ? "/dashboard/projects" : pathname.startsWith("/admin/users") ? "/dashboard/users" : "/dashboard";
    return NextResponse.redirect(new URL(to, req.url), 307);
  }

  if (PUBLIC.includes(pathname)) return NextResponse.next();

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  try {
    if (token) {
      await jwtVerify(token, sessionSecret(), { algorithms: ["HS256"] });
      return NextResponse.next();
    }
  } catch {}
  const res = NextResponse.redirect(new URL("/dashboard/login", req.url));
  if (token) res.cookies.delete(SESSION_COOKIE);
  return res;
}

export const config = { matcher: ["/admin/:path*", "/dashboard/:path*"] };
