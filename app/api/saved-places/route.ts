import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with actual database integration
let savedPlaces: Array<{
  userId: string
  locationId: string
  savedAt: string
  notes?: string
}> = []

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    // In a real app, fetch from your FastAPI backend
    const userSavedPlaces = savedPlaces.filter((place) => place.userId === userId)

    // Mock response - replace with actual API call to FastAPI
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/users/${userId}/saved-places`, {
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch saved places")
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching saved places:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, locationId, notes } = body

    if (!userId || !locationId) {
      return NextResponse.json({ error: "User ID and Location ID required" }, { status: 400 })
    }

    // Check if already saved
    const existingPlace = savedPlaces.find((place) => place.userId === userId && place.locationId === locationId)

    if (existingPlace) {
      return NextResponse.json({ error: "Place already saved" }, { status: 409 })
    }

    // Save to mock database
    const newSavedPlace = {
      userId,
      locationId,
      savedAt: new Date().toISOString(),
      notes,
    }
    savedPlaces.push(newSavedPlace)

    // In a real app, save to your FastAPI backend
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/users/${userId}/saved-places`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ locationId, notes }),
    })

    if (!response.ok) {
      throw new Error("Failed to save place")
    }

    const data = await response.json()
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error("Error saving place:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, locationId } = body

    if (!userId || !locationId) {
      return NextResponse.json({ error: "User ID and Location ID required" }, { status: 400 })
    }

    // Remove from mock database
    savedPlaces = savedPlaces.filter((place) => !(place.userId === userId && place.locationId === locationId))

    // In a real app, delete from your FastAPI backend
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/users/${userId}/saved-places/${locationId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${process.env.API_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    )

    if (!response.ok) {
      throw new Error("Failed to remove saved place")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error removing saved place:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
