import { getLocationsByCategory, findNearbyLocations } from "@/lib/utils/mumbai-data"
import { getDb } from "@/lib/db/mongo"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")
    const radius = searchParams.get("radius")

    // Try MongoDB first
    try {
      const db = await getDb()
      const col = db.collection("locations")
      const query: any = {}

      if (category && category !== "all") {
        query.category = category
      }

      // Simple geo query if lat/lng provided (requires 2dsphere index in DB)
      if (lat && lng) {
        const searchRadiusKm = radius ? Number.parseFloat(radius) : 5
        query.coordinates = {
          $near: {
            $geometry: { type: "Point", coordinates: [Number.parseFloat(lng), Number.parseFloat(lat)] },
            $maxDistance: searchRadiusKm * 1000,
          },
        }
      }

      const docs = await col
        .find(query, { projection: { _id: 0 } })
        .limit(200)
        .toArray()

      if (docs && docs.length) {
        return Response.json({ locations: docs })
      }
      // fall through to static if no results
    } catch (e) {
      // If DB is not configured or query fails, use static fallback
      // console.log("[v0] MongoDB not available, using static locations")
    }

    // Static fallback
    let locations
    if (lat && lng) {
      const coordinates = { lat: Number.parseFloat(lat), lng: Number.parseFloat(lng) }
      const searchRadius = radius ? Number.parseFloat(radius) : 5
      locations = findNearbyLocations(coordinates, searchRadius)
    } else if (category) {
      locations = getLocationsByCategory(category)
    } else {
      locations = getLocationsByCategory("all")
    }

    return Response.json({ locations })
  } catch (error) {
    console.error("[v0] Error fetching Mumbai locations:", error)
    return Response.json({ error: "Failed to fetch locations" }, { status: 500 })
  }
}
