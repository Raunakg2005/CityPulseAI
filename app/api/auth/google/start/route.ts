import { NextResponse, type NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const next = req.nextUrl.searchParams.get("next") || "/admin"

  if (!clientId) {
    return NextResponse.json({ error: "Google not configured (GOOGLE_CLIENT_ID missing)" }, { status: 500 })
  }

  const origin = req.nextUrl.origin
  const redirectUri = `${origin}/api/auth/google/callback`
  const state = crypto.randomUUID()

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth")
  url.searchParams.set("client_id", clientId)
  url.searchParams.set("redirect_uri", redirectUri)
  url.searchParams.set("response_type", "code")
  url.searchParams.set("scope", "openid email profile")
  url.searchParams.set("include_granted_scopes", "true")
  url.searchParams.set("access_type", "offline")
  url.searchParams.set("prompt", "consent")
  url.searchParams.set("state", state)

  const res = NextResponse.redirect(url.toString())
  res.cookies.set("g_state", state, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 300 })
  res.cookies.set("g_next", next, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 600 })
  return res
}
