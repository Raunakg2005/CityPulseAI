import { NextResponse } from "next/server"
import { SignJWT } from "jose"
import { getDb } from "@/lib/db/mongo"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    const jwtSecret = process.env.JWT_SECRET

    if (!jwtSecret) {
      return NextResponse.json({ error: "Server not configured (JWT_SECRET missing)" }, { status: 500 })
    }

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const db = await getDb()
    const users = db.collection("users")

    // Find user in database
    const user = await users.findOne({ email })
    
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.passwordHash)
    
    if (!isValidPassword) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = await new SignJWT({
      sub: email,
      role: user.role,
      userId: user._id.toString(),
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    const res = NextResponse.json({ 
      success: true, 
      role: user.role,
      userId: user._id.toString(),
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
    return res
  } catch (e) {
    console.error("Login error:", e)
    return NextResponse.json({ error: "Failed to login" }, { status: 500 })
  }
}
