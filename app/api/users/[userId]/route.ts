import { NextRequest, NextResponse } from "next/server"
import { MongoClient, ObjectId } from "mongodb"

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB_NAME

export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { userId } = params

    if (!uri || !dbName) {
      return NextResponse.json(
        { error: "Database configuration missing" },
        { status: 500 }
      )
    }

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      )
    }

    const client = new MongoClient(uri)
    await client.connect()

    const db = client.db(dbName)
    const users = db.collection("users")

    // Find user by ID
    const user = await users.findOne(
      { _id: new ObjectId(userId) },
      { projection: { passwordHash: 0 } } // Exclude password hash
    )

    await client.close()

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    // Return actual user data with computed stats
    // In production, you'd fetch stats from various collections/tables
    const enhancedUser = {
      ...user,
      stats: {
        totalAdventures: user.stats?.totalAdventures || 0,
        placesVisited: user.stats?.placesVisited || 0,
        distanceTraveled: user.stats?.distanceTraveled || 0,
        aiInteractions: user.stats?.aiInteractions || 0,
      },
      achievements: user.achievements || [],
      favoriteSpots: user.favoriteSpots || [],
      recentActivity: user.recentActivity || []
    }

    return NextResponse.json(enhancedUser)

  } catch (error) {
    console.error("[GET /api/users/[userId]] Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch user data" },
      { status: 500 }
    )
  }
}