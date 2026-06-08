import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const role = (req.auth?.user as { role?: string })?.role
  const pathname = req.nextUrl.pathname

  const isAdminLoginPage = pathname === "/admin/login" || pathname === "/admin/login/"
  const isAuthPage = (pathname.startsWith("/login") || pathname.startsWith("/register")) && !isAdminLoginPage
  const isAdminRoute = pathname.startsWith("/admin") && !isAdminLoginPage
  const isPublicPage = pathname === "/"

  // Admin login page: allow through, redirect to dashboard if already logged in as admin
  if (isAdminLoginPage) {
    if (isLoggedIn && role === "ADMIN") {
      return NextResponse.redirect(new URL("/admin/dashboard", req.nextUrl))
    }
    return NextResponse.next()
  }

  // User auth pages: redirect to beranda if already logged in
  if (isAuthPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/beranda", req.nextUrl))
    }
    return NextResponse.next()
  }

  // Admin routes: must be logged in as ADMIN
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", req.nextUrl))
    }
    if (role !== "ADMIN") {
      return NextResponse.redirect(new URL("/beranda", req.nextUrl))
    }
    return NextResponse.next()
  }

  // All other protected routes: must be logged in
  if (!isLoggedIn && !isPublicPage) {
    return NextResponse.redirect(new URL("/login", req.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
}
