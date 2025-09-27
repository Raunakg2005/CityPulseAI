import { NextResponse } from "next/server"
import { SignJWT } from "jose"
import { getDb } from "@/lib/db/mongo"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    console.log("[Login API] Starting login process...")
    const { email, password } = await req.json()
    console.log("[Login API] Received login request for email:", email)

    const jwtSecret = process.env.JWT_SECRET
    const mongoUri = process.env.MONGODB_URI

    console.log("[Login API] Environment check - JWT_SECRET:", !!jwtSecret, "MONGODB_URI:", !!mongoUri)

    if (!jwtSecret) {
      console.error("[Login API] JWT_SECRET missing")
      return NextResponse.json({ error: "Server not configured (JWT_SECRET missing)" }, { status: 500 })
    }

    if (!mongoUri) {
      console.error("[Login API] MONGODB_URI missing")
      return NextResponse.json({ error: "Database not configured" }, { status: 500 })
    }

    if (!email || !password) {
      console.log("[Login API] Missing credentials")
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    console.log("[Login API] Connecting to database...")
    const db = await getDb()
    const users = db.collection("users")
    console.log("[Login API] Database connection successful")

    // Find user in database
    console.log("[Login API] Searching for user with email:", email)
    const user = await users.findOne({ email })
    
    if (!user) {
      console.log("[Login API] User not found")
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[Login API] User found, verifying password...")
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.passwordHash)
    
    if (!isValidPassword) {
      console.log("[Login API] Invalid password")
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[Login API] Password valid, generating token...")

    const token = await new SignJWT({
      sub: email,
      role: user.role,
      userId: user._id.toString(),
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    console.log("[Login API] Token generated successfully")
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
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
    console.log("[Login API] Login successful for user:", email)
    return res
  } catch (e) {
    console.error("[Login API] Login error:", e)
    const errorMessage = e instanceof Error ? e.message : "Unknown error"
    return NextResponse.json({ 
      error: "Failed to login", 
      details: process.env.NODE_ENV === "development" ? errorMessage : undefined 
    }, { status: 500 })
  }
}
