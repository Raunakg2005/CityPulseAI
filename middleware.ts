import { NextResponse, type NextRequest } from "next/server"
import { jwtVerify } from "jose"

const ADMIN_PATH = /^\/admin(\/.*)?$/
const DASHBOARD_PATH = /^\/dashboard\/([^\/]+)(\/.*)?$/

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if this is an admin or dashboard route
  const isAdminPath = ADMIN_PATH.test(pathname)
  const isDashboardPath = DASHBOARD_PATH.test(pathname)

  if (!isAdminPath && !isDashboardPath) {
    return NextResponse.next()
  }

  const token = request.cookies.get("auth")?.value
  const secret = process.env.JWT_SECRET

  if (!token || !secret) {
    const url = new URL("/auth/signin", request.url)
    url.searchParams.set("next", pathname)
    return NextResponse.redirect(url)
  }

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret))
    const role = payload.role as string | undefined
    const userId = payload.userId as string | undefined

    // Admin path protection
    if (isAdminPath) {
      if (role !== "admin") {
        const url = new URL("/auth/signin", request.url)
        url.searchParams.set("next", pathname)
        return NextResponse.redirect(url)
      }
      return NextResponse.next()
    }

    // Dashboard path protection
    if (isDashboardPath) {
      const match = pathname.match(DASHBOARD_PATH)
      const requestedUserId = match?.[1]

      // Users can only access their own dashboard, admins can access any
      if (role !== "admin" && userId !== requestedUserId) {
        // Redirect to their own dashboard
        const url = new URL(`/dashboard/${userId}`, request.url)
        return NextResponse.redirect(url)
      }
      return NextResponse.next()
    }

    return NextResponse.next()
  } catch {
    const url = new URL("/auth/signin", request.url)
    url.searchParams.set("next", pathname)
    return NextResponse.redirect(url)
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
}
