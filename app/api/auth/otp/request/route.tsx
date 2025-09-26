import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { getDb } from "@/lib/db/mongo"
import { generateOTPEmailTemplate } from "@/lib/email-templates"

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json()
    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 })
    }

    const db = await getDb()
    const col = db.collection("otps")

    // idempotent helpful indexes
    await col.createIndex({ email: 1, createdAt: -1 })
    await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })

    const code = generateCode()
    const now = new Date()
    const expiresAt = new Date(now.getTime() + 10 * 60 * 1000)

    // simple rate-limit
    const recentCount = await col.countDocuments({
      email,
      createdAt: { $gte: new Date(now.getTime() - 30 * 60 * 1000) },
    })
    if (recentCount > 5) {
      return NextResponse.json({ error: "Too many requests. Try later." }, { status: 429 })
    }

    await col.insertOne({
      email,
      code,
      createdAt: now,
      expiresAt,
      attempts: 0,
      used: false,
    })
    console.log("[v0] OTP generated", { email })

    const host = process.env.MAIL_HOST
    const port = Number(process.env.MAIL_PORT || "587")
    const user = process.env.MAIL_USER
    const pass = process.env.MAIL_PASS
    const from = process.env.MAIL_FROM || "no-reply@citypulse.local"

    if (!host || !user || !pass) {
      return NextResponse.json({ error: "Email not configured" }, { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    })

    // Generate enhanced email template
    const emailTemplate = generateOTPEmailTemplate({
      code,
      email,
      expiresInMinutes: 10,
      appName: process.env.NEXT_PUBLIC_APP_NAME || "CityPulse AI Agent",
      appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    })

    const info = await transporter.sendMail({
      from,
      to: email,
      subject: "🏴‍☠️ Your CityPulse Verification Code - Navigate Mumbai with AI",
      text: emailTemplate.text,
      html: emailTemplate.html,
    })

    console.log("[v0] OTP email sent", { messageId: info.messageId, to: email })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    console.log("[v0] OTP request error", e?.message)
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 })
  }
}
