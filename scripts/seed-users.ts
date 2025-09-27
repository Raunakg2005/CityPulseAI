// This script seeds one admin and one regular user into the "users" collection.
// It uses env vars for configuration and is idempotent (safe to run multiple times).
//
// Env vars (all optional except Mongo):
// - MONGODB_URI            (required)  e.g. "mongodb+srv://..."
// - MONGODB_DB_NAME        (required)  e.g. "citypulse"
// - ADMIN_SEED_EMAIL       default: "admin@example.com"
// - USER_SEED_EMAIL        default: "user@example.com"
// - SEED_PASSWORD          default: "Password123!"
//
// Output: Logs the upserted documents (sanitized) and basic collection stats.

import { MongoClient } from "mongodb"
import bcrypt from "bcryptjs"
import dotenv from "dotenv"

// Load environment variables from .env.local file
dotenv.config({ path: '.env.local' })

type SeedUser = {
  email: string
  name: string
  role: "admin" | "user"
  passwordHash: string
  createdAt: Date
  updatedAt: Date
}

async function main() {
  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB_NAME

  if (!uri || !dbName) {
    console.error("[v0] Missing required env vars: MONGODB_URI and/or MONGODB_DB_NAME")
    process.exit(1)
  }

  const ADMIN_SEED_EMAIL = process.env.ADMIN_SEED_EMAIL || "admin@example.com"
  const USER_SEED_EMAIL = process.env.USER_SEED_EMAIL || "user@example.com"
  const SEED_PASSWORD = process.env.SEED_PASSWORD || "Password123!"

  console.log("[v0] Connecting to MongoDB...")
  const client = new MongoClient(uri)
  await client.connect()
  console.log("[v0] Connected.")

  try {
    const db = client.db(dbName)
    const users = db.collection<SeedUser>("users")

    // Ensure a unique index on email
    await users.createIndex({ email: 1 }, { unique: true })
    console.log("[v0] Ensured unique index on users.email")

    // Hash a single password for both seed users
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(SEED_PASSWORD, saltRounds)

    const now = new Date()

    // Upsert Admin
    const adminDoc: Partial<SeedUser> = {
      email: ADMIN_SEED_EMAIL,
      name: "Admin User",
      role: "admin",
      passwordHash,
      updatedAt: now,
    }

    const adminResult = await users.updateOne(
      { email: ADMIN_SEED_EMAIL },
      {
        $set: adminDoc,
        $setOnInsert: { createdAt: now },
      },
      { upsert: true },
    )

    // Upsert Regular User
    const userDoc: Partial<SeedUser> = {
      email: USER_SEED_EMAIL,
      name: "Regular User",
      role: "user",
      passwordHash,
      updatedAt: now,
    }

    const userResult = await users.updateOne(
      { email: USER_SEED_EMAIL },
      {
        $set: userDoc,
        $setOnInsert: { createdAt: now },
      },
      { upsert: true },
    )

    // Fetch and log sanitized results
    const [admin, user] = await Promise.all([
      users.findOne({ email: ADMIN_SEED_EMAIL }, { projection: { passwordHash: 0 } }),
      users.findOne({ email: USER_SEED_EMAIL }, { projection: { passwordHash: 0 } }),
    ])

    const count = await users.countDocuments()

    console.log("[v0] Seed summary:")
    console.log(
      JSON.stringify(
        {
          db: dbName,
          collection: "users",
          totalUsers: count,
          adminUpserted: !!(adminResult.upsertedId || adminResult.matchedCount),
          userUpserted: !!(userResult.upsertedId || userResult.matchedCount),
          admin,
          user,
          credentialsInfo: {
            passwordUsed: SEED_PASSWORD ? "SEED_PASSWORD env or default applied" : "N/A",
            adminEmail: ADMIN_SEED_EMAIL,
            userEmail: USER_SEED_EMAIL,
          },
        },
        null,
        2,
      ),
    )

    console.log("[v0] Done.")
    process.exit(0)
  } catch (err: any) {
    console.error("[v0] Seeding failed:", err?.message || err)
    process.exit(1)
  } finally {
    await client.close()
  }
}

main().catch((e) => {
  console.error("[v0] Uncaught error:", e)
  process.exit(1)
})
