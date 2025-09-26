import { NextResponse, type NextRequest } from "next/server"
import { jwtVerify } from "jose"

const ADMIN_PATH = /^\/admin(\/.*)?$/

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!ADMIN_PATH.test(pathname)) {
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

    if (role !== "admin") {
      const url = new URL("/auth/signin", request.url)
      url.searchParams.set("next", pathname)
      return NextResponse.redirect(url)
    }

    return NextResponse.next()
  } catch {
    const url = new URL("/auth/signin", request.url)
    url.searchParams.set("next", pathname)
    return NextResponse.redirect(url)
  }
}

export const config = {
  matcher: ["/admin/:path*"],
}
