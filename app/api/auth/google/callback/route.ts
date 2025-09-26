import { NextResponse, type NextRequest } from "next/server"
import { SignJWT, decodeJwt } from "jose"

export async function GET(req: NextRequest) {
  try {
    const code = req.nextUrl.searchParams.get("code")
    const state = req.nextUrl.searchParams.get("state")
    const stateCookie = req.cookies.get("g_state")?.value
    const next = req.cookies.get("g_next")?.value || "/admin"

    if (!code || !state || !stateCookie || state !== stateCookie) {
      return NextResponse.redirect(new URL(`/auth/signin?error=oauth_state`, req.url))
    }

    const clientId = process.env.GOOGLE_CLIENT_ID
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET
    const jwtSecret = process.env.JWT_SECRET
    if (!clientId || !clientSecret || !jwtSecret) {
      return NextResponse.redirect(new URL(`/auth/signin?error=oauth_config`, req.url))
    }

    const origin = req.nextUrl.origin
    const redirectUri = `${origin}/api/auth/google/callback`

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    })
    if (!tokenRes.ok) {
      return NextResponse.redirect(new URL(`/auth/signin?error=oauth_token`, req.url))
    }
    const tokenJson = await tokenRes.json()
    const idToken = tokenJson.id_token as string | undefined
    if (!idToken) {
      return NextResponse.redirect(new URL(`/auth/signin?error=oauth_idtoken`, req.url))
    }

    // Basic validation: decode and check aud
    const payload = decodeJwt(idToken)
    if (payload.aud !== clientId) {
      return NextResponse.redirect(new URL(`/auth/signin?error=oauth_aud`, req.url))
    }
    const email = (payload.email as string) || ""
    const role = email === (process.env.ADMIN_EMAIL || "admin@citypulse.com") ? "admin" : "user"

    const appToken = await new SignJWT({ sub: email, role })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(jwtSecret))

    const res = NextResponse.redirect(new URL(next, req.url))
    res.cookies.set("auth", appToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
    // clear temp cookies
    res.cookies.set("g_state", "", { path: "/", maxAge: 0 })
    res.cookies.set("g_next", "", { path: "/", maxAge: 0 })
    return res
  } catch {
    return NextResponse.redirect(new URL(`/auth/signin?error=oauth_error`, req.url))
  }
}
