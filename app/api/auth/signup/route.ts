import { NextRequest, NextResponse } from "next/server"
import { MongoClient } from "mongodb"
import bcrypt from "bcryptjs"

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB_NAME

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    if (!uri || !dbName) {
      return NextResponse.json(
        { error: "Database configuration missing" },
        { status: 500 }
      )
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

    const client = new MongoClient(uri)
    await client.connect()

    try {
      const db = client.db(dbName)
      const users = db.collection("users")

      // Check if user already exists
      const existingUser = await users.findOne({ email })
      if (existingUser) {
        return NextResponse.json(
          { error: "User with this email already exists" },
          { status: 409 }
        )
      }

      // Hash the password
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

      const result = await users.insertOne(newUser)

      // Return success with user info (excluding password hash)
      const userResponse = {
        _id: result.insertedId.toString(),
        name,
        email,
        role: "user",
        createdAt: now,
        updatedAt: now
      }

      return NextResponse.json({
        success: true,
        message: "Account created successfully",
        user: userResponse
      })

    } finally {
      await client.close()
    }

  } catch (error) {
    console.error("[POST /api/auth/signup] Error:", error)
    return NextResponse.json(
      { error: "Failed to create account" },
      { status: 500 }
    )
  }
}