/* 
  How to use:
  - Run this script from the Scripts panel in v0 (no terminal needed).
  - Ensure your environment variables are set in Project Settings.

  What it checks:
  1) Environment variables presence
  2) MongoDB connectivity + simple counts on a few common collections (if present)
  3) HTTP API reachability (NEXT_PUBLIC_API_URL)
  4) WebSocket connectivity (NEXT_PUBLIC_WS_URL) if 'ws' is available
  5) Admin protection presence by checking for middleware.ts
*/

import { readFile } from "node:fs/promises"
import { access } from "node:fs/promises"
import { constants as fsConstants } from "node:fs"
import { MongoClient } from "mongodb"

type CheckResult = { ok: boolean; details?: string }

function logHeader(title: string) {
  console.log("\n" + "=".repeat(60))
  console.log(`[v0] ${title}`)
  console.log("=".repeat(60))
}

function logKV(key: string, value: unknown) {
  console.log(`[v0] ${key}:`, value)
}

async function checkEnv(): Promise<CheckResult> {
  logHeader("1) Environment Variables")

  const required = [
    "JWT_SECRET",
    "ADMIN_EMAIL",
    // ADMIN_PASSWORD is optional if you allow any password for admin in your current setup
    "MONGODB_URI",
    "MONGODB_DB_NAME",
  ]
  const optional = [
    "NEXT_PUBLIC_API_URL",
    "NEXT_PUBLIC_WS_URL",
    "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
    "NEXT_PUBLIC_API_KEY",
    "EMAIL_SERVICE_API_KEY",
    "EMAIL_FROM_ADDRESS",
  ]

  const missing = required.filter((k) => !process.env[k])
  logKV(
    "Required present",
    required.filter((k) => !!process.env[k]),
  )
  logKV("Required missing", missing)
  logKV(
    "Optional present",
    optional.filter((k) => !!process.env[k]),
  )
  logKV(
    "Optional missing",
    optional.filter((k) => !process.env[k]),
  )

  return {
    ok: missing.length === 0,
    details: missing.length ? `Missing: ${missing.join(", ")}` : "All required env vars present",
  }
}

async function checkMongo(): Promise<CheckResult> {
  logHeader("2) MongoDB Connectivity")

  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB_NAME

  if (!uri || !dbName) {
    return { ok: false, details: "MONGODB_URI or MONGODB_DB_NAME not set" }
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
  try {
    await client.connect()
    await client.db(dbName).command({ ping: 1 })
    logKV("MongoDB", "Connected and ping OK")

    // Try to count common collections if they exist (non-fatal if they don't)
    const collectionsToProbe = ["locations", "events", "users"]
    for (const col of collectionsToProbe) {
      try {
        const count = await client.db(dbName).collection(col).countDocuments({})
        logKV(`Collection '${col}' count`, count)
      } catch (err) {
        logKV(`Collection '${col}'`, `Not found or error (${(err as Error).message})`)
      }
    }

    return { ok: true, details: "Mongo connected" }
  } catch (err) {
    return { ok: false, details: `Mongo error: ${(err as Error).message}` }
  } finally {
    await client.close().catch(() => {})
  }
}

async function checkHTTP(): Promise<CheckResult> {
  logHeader("3) HTTP API Reachability")

  const base = process.env.NEXT_PUBLIC_API_URL
  if (!base) {
    return { ok: false, details: "NEXT_PUBLIC_API_URL not set" }
  }

  const tryPaths = ["/health", "/status", "/agents", "/"]
  for (const p of tryPaths) {
    try {
      const url = `${base.replace(/\/+$/, "")}${p}`
      const res = await fetch(url, { method: "GET" })
      logKV(`GET ${url}`, `${res.status} ${res.statusText}`)
      try {
        const text = await res.text()
        logKV(`Response snippet (${p})`, text.slice(0, 200))
      } catch {
        // ignore body parse issues
      }
      if (res.ok) return { ok: true, details: `Reachable at ${url}` }
    } catch (err) {
      logKV(`Error ${p}`, (err as Error).message)
    }
  }

  return { ok: false, details: "API not reachable on common paths" }
}

async function checkWS(): Promise<CheckResult> {
  logHeader("4) WebSocket Connectivity")

  const wsUrl = process.env.NEXT_PUBLIC_WS_URL
  if (!wsUrl) {
    return { ok: false, details: "NEXT_PUBLIC_WS_URL not set" }
  }

  // Dynamically import 'ws' to avoid hard dependency if not available
  let WSImpl: any = null
  try {
    const mod = await import("ws")
    WSImpl = (mod as any).default || mod
  } catch (err) {
    logKV("ws module", "Not installed; skipping WS check")
    return { ok: false, details: "ws module not available; skipped" }
  }

  return new Promise<CheckResult>((resolve) => {
    try {
      const ws = new WSImpl(wsUrl, { handshakeTimeout: 4000 })

      const timeout = setTimeout(() => {
        try {
          ws.terminate()
        } catch {}
        resolve({ ok: false, details: "Timeout opening WebSocket" })
      }, 5000)

      ws.on("open", () => {
        clearTimeout(timeout)
        logKV("WebSocket", "Open OK")
        try {
          ws.close()
        } catch {}
        resolve({ ok: true, details: "WebSocket connected" })
      })

      ws.on("error", (err: Error) => {
        clearTimeout(timeout)
        resolve({ ok: false, details: `WebSocket error: ${err.message}` })
      })
    } catch (err) {
      resolve({ ok: false, details: `WebSocket failed to init: ${(err as Error).message}` })
    }
  })
}

async function checkAdminProtection(): Promise<CheckResult> {
  logHeader("5) Admin Protection Presence")

  // Look for a middleware.ts at project root (common place for route protection)
  try {
    await access("middleware.ts", fsConstants.F_OK)
    logKV("middleware.ts", "Found")
  } catch {
    logKV("middleware.ts", "Not found")
    return { ok: false, details: "middleware.ts not found (admin likely unprotected)" }
  }

  // Optional: scan file content for '/admin' or JWT checks (best-effort)
  try {
    const content = await readFile("middleware.ts", "utf8")
    const mentionsAdmin = content.includes("/admin")
    const mentionsJWT = /jwt|authorize|verify|jose|JWT_SECRET/i.test(content)
    logKV("Mentions '/admin'", mentionsAdmin)
    logKV("Mentions JWT/verify", mentionsJWT)
    if (mentionsAdmin && mentionsJWT) {
      return { ok: true, details: "middleware.ts appears to guard /admin with auth" }
    }
    return { ok: false, details: "middleware.ts present but may not guard /admin or verify JWT" }
  } catch (err) {
    return { ok: false, details: `Unable to read middleware.ts: ${(err as Error).message}` }
  }
}

async function main() {
  console.log("[v0] CityPulse Diagnostics — starting...")

  const env = await checkEnv()
  const mongo = await checkMongo()
  const http = await checkHTTP()
  const ws = await checkWS()
  const admin = await checkAdminProtection()

  logHeader("Summary")
  logKV("Env", env)
  logKV("Mongo", mongo)
  logKV("HTTP", http)
  logKV("WebSocket", ws)
  logKV("Admin Protection", admin)

  const overall =
    env.ok &&
    mongo.ok && // If Mongo is intentionally optional for you, you can relax this condition
    http.ok &&
    (ws.ok || ws.details?.includes("skipped")) &&
    admin.ok

  console.log("\n[v0] Overall status:", overall ? "OK" : "Issues detected — see above")
}

main().catch((err) => {
  console.error("[v0] Diagnostics crashed:", err)
})
