import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isAuthPage = req.nextUrl.pathname.startsWith("/login") ||
                     req.nextUrl.pathname.startsWith("/register")
  const isPublicPage = req.nextUrl.pathname === "/"
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin")

  if (isAuthPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/beranda", req.nextUrl))
    }
    return null
  }

  // Allow admin routes to pass through - role check is in admin layout
  if (isAdminRoute) {
    return null
  }

  if (!isLoggedIn && !isPublicPage) {
    return NextResponse.redirect(new URL("/login", req.nextUrl))
  }

  return null
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
}
