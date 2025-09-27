import { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/db/mongo"
import bcrypt from "bcryptjs"
import { SignJWT } from "jose"

export async function POST(request: NextRequest) {
  try {
    console.log("[Signup API] Starting signup process...")
    const { name, email, password } = await request.json()
    console.log("[Signup API] Received signup request for email:", email)

    // Check environment variables
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      console.error("[Signup API] JWT_SECRET missing")
      return NextResponse.json({ error: "Server not configured" }, { status: 500 })
    }

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      )
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Basic password validation
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      )
    }

    console.log("[Signup API] Connecting to database...")
    const db = await getDb()
    const users = db.collection("users")
    console.log("[Signup API] Database connection successful")

    // Check if user already exists
    console.log("[Signup API] Checking for existing user...")
    const existingUser = await users.findOne({ email })
    if (existingUser) {
      console.log("[Signup API] User already exists")
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      )
    }

    // Hash the password
    console.log("[Signup API] Hashing password...")
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // Create the user
    const now = new Date()
    const newUser = {
      name,
      email,
      passwordHash,
      role: "user", // Default role for new users
      createdAt: now,
      updatedAt: now,
      // Add some default fields
      bio: "",
      location: "",
      avatar: "",
      achievements: ["New Explorer"],
      favoriteSpots: [],
      recentActivity: []
    }

    console.log("[Signup API] Creating user in database...")
    const result = await users.insertOne(newUser)
    console.log("[Signup API] User created successfully with ID:", result.insertedId)

    // Generate JWT token for immediate login
    console.log("[Signup API] Generating authentication token...")
    const token = await new SignJWT({
      sub: email,
      role: "user",
      userId: result.insertedId.toString(),
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    // Return success with user info (excluding password hash)
    const userResponse = {
      id: result.insertedId.toString(),
      name,
      email,
      role: "user",
      createdAt: now,
      updatedAt: now
    }

    console.log("[Signup API] Signup successful for user:", email)
    const response = NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: userResponse,
      role: "user",
      userId: result.insertedId.toString()
    })

    // Set authentication cookie
    response.cookies.set("auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response

  } catch (error) {
    console.error("[Signup API] Error:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return NextResponse.json(
      { 
        error: "Failed to create account",
        details: process.env.NODE_ENV === "development" ? errorMessage : undefined
      },
      { status: 500 }
    )
  }
}