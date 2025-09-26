import { NextResponse } from "next/server"
import { getDb } from "@/lib/db/mongo"
import { SignJWT } from "jose"

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json()
    if (!email || !code) {
      return NextResponse.json({ error: "Email and code required" }, { status: 400 })
    }

    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      return NextResponse.json({ error: "Server not configured (JWT_SECRET missing)" }, { status: 500 })
    }

    const db = await getDb()
    const col = db.collection("otps")

    const otp = await col.findOne({ email }, { sort: { createdAt: -1 } })
    if (!otp) return NextResponse.json({ error: "Invalid or expired code" }, { status: 400 })
    if (otp.used) return NextResponse.json({ error: "Code already used" }, { status: 400 })
    if (new Date(otp.expiresAt) < new Date()) {
      return NextResponse.json({ error: "Code expired" }, { status: 400 })
    }
    if (otp.code !== code) {
      await col.updateOne({ _id: otp._id }, { $inc: { attempts: 1 } })
      return NextResponse.json({ error: "Incorrect code" }, { status: 400 })
    }

    await col.updateOne({ _id: otp._id }, { $set: { used: true } })

    // Find the user to get their ID
    const users = db.collection("users")
    const user = await users.findOne({ email })
    
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const role = user.role || (email === (process.env.ADMIN_EMAIL || "admin@citypulse.com") ? "admin" : "user")
    const token = await new SignJWT({ sub: email, role, userId: user._id.toString() })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    const res = NextResponse.json({ 
      success: true, 
      role, 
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
      maxAge: 60 * 60 * 24 * 7,
    })
    return res
  } catch (e: any) {
    console.log("[v0] OTP verify error", e?.message)
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 })
  }
}
