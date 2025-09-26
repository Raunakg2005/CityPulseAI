import { NextResponse } from "next/server"
import { getDb } from "@/lib/db/mongo"

export async function GET(request: Request) {
  const now = new Date().toISOString()
  let dbConnected = false
  let dbError: string | null = null

  try {
    const db = await getDb()
    await db.command({ ping: 1 })
    dbConnected = true
  } catch (err: any) {
    dbError = err?.message || "DB error"
  }

  const envs = {
    hasJwtSecret: Boolean(process.env.JWT_SECRET),
    hasAdminEmail: Boolean(process.env.ADMIN_EMAIL),
    hasMongoUri: Boolean(process.env.MONGODB_URI),
    hasMongoDbName: Boolean(process.env.MONGODB_DB_NAME),
    hasMailHost: Boolean(process.env.MAIL_HOST),
    hasMailUser: Boolean(process.env.MAIL_USER),
    hasGoogleClientId: Boolean(process.env.GOOGLE_CLIENT_ID),
  }

  console.log("[v0] /api/health", { now, dbConnected, dbError, envs })

  return NextResponse.json({
    ok: dbConnected && envs.hasJwtSecret,
    time: now,
    dbConnected,
    dbError,
    envs,
  })
}
