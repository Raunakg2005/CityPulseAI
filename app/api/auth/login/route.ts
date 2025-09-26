import { NextResponse } from "next/server"
import { SignJWT } from "jose"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    const adminEmail = process.env.ADMIN_EMAIL || "admin@citypulse.com"
    const adminPassword = process.env.ADMIN_PASSWORD
    const jwtSecret = process.env.JWT_SECRET

    if (!jwtSecret) {
      return NextResponse.json({ error: "Server not configured (JWT_SECRET missing)" }, { status: 500 })
    }

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    // Basic admin check: only allow admin credentials for now
    const isAdmin = email === adminEmail && (!!adminPassword ? password === adminPassword : true)
    if (!isAdmin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = await new SignJWT({
      sub: email,
      role: "admin",
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    const res = NextResponse.json({ success: true })
    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
    return res
  } catch (e) {
    return NextResponse.json({ error: "Failed to login" }, { status: 500 })
  }
}
