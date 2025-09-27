import { NextResponse } from "next/server"

export async function GET() {
  try {
    const envCheck = {
      NODE_ENV: process.env.NODE_ENV,
      hasMongoURI: !!process.env.MONGODB_URI,
      hasJwtSecret: !!process.env.JWT_SECRET,
      hasNextAuthSecret: !!process.env.NEXTAUTH_SECRET,
      hasGoogleClientId: !!process.env.GOOGLE_CLIENT_ID,
      hasGoogleClientSecret: !!process.env.GOOGLE_CLIENT_SECRET,
      mongoDbName: process.env.MONGODB_DB_NAME,
      nextAuthUrl: process.env.NEXTAUTH_URL,
      timestamp: new Date().toISOString(),
      // Show partial values for debugging (without exposing secrets)
      mongoUriPrefix: process.env.MONGODB_URI?.substring(0, 20) + "...",
      jwtSecretLength: process.env.JWT_SECRET?.length,
    }

    return NextResponse.json(envCheck)
  } catch (error) {
    console.error("Environment debug error:", error)
    return NextResponse.json({ 
      error: "Failed to check environment",
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}