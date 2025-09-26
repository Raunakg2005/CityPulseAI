import { NextRequest, NextResponse } from "next/server"
import { MongoClient, ObjectId } from "mongodb"

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB_NAME

// Default settings for new users
const defaultSettings = {
  name: "",
  email: "",
  bio: "",
  location: "",
  avatar: "",
  phone: "",
  website: "",
  profileVisibility: "public",
  showEmail: false,
  showPhone: false,
  showLocation: true,
  emailNotifications: true,
  pushNotifications: true,
  smsNotifications: false,
  weeklyDigest: true,
  eventReminders: true,
  trafficAlerts: true,
  weatherUpdates: true,
  theme: "system",
  language: "en",
  units: "metric",
  defaultMapType: "roadmap",
  dataSharing: false,
  analytics: true,
  locationTracking: true,
  autoBackup: true,
}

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

    try {
      const db = client.db(dbName)
      const users = db.collection("users")

      // Find user by ID
      const user = await users.findOne(
        { _id: new ObjectId(userId) },
        { projection: { passwordHash: 0 } }
      )

      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      // Merge user data with default settings
      const userSettings = {
        ...defaultSettings,
        name: user.name || "",
        email: user.email || "",
        bio: user.bio || "",
        location: user.location || "",
        avatar: user.avatar || "",
        ...user.settings // User's saved settings override defaults
      }

      return NextResponse.json(userSettings)

    } finally {
      await client.close()
    }

  } catch (error) {
    console.error("[GET /api/users/[userId]/settings] Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch user settings" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { userId } = params
    const settings = await request.json()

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

    try {
      const db = client.db(dbName)
      const users = db.collection("users")

      // Update user with new settings
      const result = await users.updateOne(
        { _id: new ObjectId(userId) },
        {
          $set: {
            name: settings.name,
            email: settings.email,
            bio: settings.bio,
            location: settings.location,
            avatar: settings.avatar,
            phone: settings.phone,
            website: settings.website,
            settings: {
              profileVisibility: settings.profileVisibility,
              showEmail: settings.showEmail,
              showPhone: settings.showPhone,
              showLocation: settings.showLocation,
              emailNotifications: settings.emailNotifications,
              pushNotifications: settings.pushNotifications,
              smsNotifications: settings.smsNotifications,
              weeklyDigest: settings.weeklyDigest,
              eventReminders: settings.eventReminders,
              trafficAlerts: settings.trafficAlerts,
              weatherUpdates: settings.weatherUpdates,
              theme: settings.theme,
              language: settings.language,
              units: settings.units,
              defaultMapType: settings.defaultMapType,
              dataSharing: settings.dataSharing,
              analytics: settings.analytics,
              locationTracking: settings.locationTracking,
              autoBackup: settings.autoBackup,
            },
            updatedAt: new Date(),
          }
        }
      )

      if (result.matchedCount === 0) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        message: "Settings updated successfully"
      })

    } finally {
      await client.close()
    }

  } catch (error) {
    console.error("[PUT /api/users/[userId]/settings] Error:", error)
    return NextResponse.json(
      { error: "Failed to update user settings" },
      { status: 500 }
    )
  }
}