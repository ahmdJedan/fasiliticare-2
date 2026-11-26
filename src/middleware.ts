import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decryptSession } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookie = request.cookies.get("fasiliticare_session")?.value;
  const session = cookie ? await decryptSession(cookie) : null;

  // Redirect root "/" ke halaman sesuai status login
  if (pathname === "/") {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.redirect(
      new URL(session.role === "admin" ? "/admin/home" : "/user/home", request.url)
    );
  }

  // Jika sudah login, cegah buka /login lagi
  if (pathname === "/login" && session) {
    return NextResponse.redirect(
      new URL(session.role === "admin" ? "/admin/home" : "/user/home", request.url)
    );
  }

  // Proteksi rute /admin/*
  if (pathname.startsWith("/admin")) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (session.role !== "admin") {
      return NextResponse.redirect(new URL("/user/home", request.url));
    }
  }

  // Proteksi rute /user/*
  if (pathname.startsWith("/user")) {
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (session.role !== "user") {
      return NextResponse.redirect(new URL("/admin/home", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/admin/:path*", "/user/:path*"],
};
