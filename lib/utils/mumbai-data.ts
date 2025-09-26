// Mumbai-specific data and utilities for the agents
export const MUMBAI_LANDMARKS = [
  {
    id: "gateway-of-india",
    name: "Gateway of India",
    coordinates: { lat: 18.922, lng: 72.8347 },
    category: "Historical Landmark",
    description: "Iconic arch monument built in 1924",
    historicalContext: "Built to commemorate the visit of King George V and Queen Mary",
    bestTime: "Early morning or evening",
    nearbyAttractions: ["Taj Mahal Palace Hotel", "Colaba Causeway", "Elephanta Caves Ferry"],
  },
  {
    id: "marine-drive",
    name: "Marine Drive",
    coordinates: { lat: 18.9432, lng: 72.8236 },
    category: "Scenic Drive",
    description: "The Queen's Necklace - Mumbai's most famous promenade",
    historicalContext: "Built on reclaimed land in the 1920s",
    bestTime: "Sunset hours",
    nearbyAttractions: ["Chowpatty Beach", "Nariman Point", "Oval Maidan"],
  },
  {
    id: "cst-station",
    name: "Chhatrapati Shivaji Terminus",
    coordinates: { lat: 18.9398, lng: 72.8355 },
    category: "Railway Station",
    description: "UNESCO World Heritage Victorian Gothic architecture",
    historicalContext: "Built in 1887, originally named Victoria Terminus",
    bestTime: "Morning hours for photography",
    nearbyAttractions: ["Crawford Market", "BMC Building", "St. Thomas Cathedral"],
  },
]

export const MUMBAI_FOOD_SPOTS = [
  {
    id: "leopold-cafe",
    name: "Leopold Cafe",
    coordinates: { lat: 18.9167, lng: 72.8333 },
    cuisine: "Continental",
    priceRange: "₹₹",
    rating: 4.2,
    specialties: ["Fish & Chips", "Chicken Tikka", "Beer"],
    historicalNote: "Operating since 1871, famous for its colonial charm",
  },
  {
    id: "trishna",
    name: "Trishna",
    coordinates: { lat: 18.9067, lng: 72.8147 },
    cuisine: "Seafood",
    priceRange: "₹₹₹",
    rating: 4.6,
    specialties: ["Koliwada Prawns", "Soft Shell Crab", "Fish Curry"],
    historicalNote: "Modern Indian seafood restaurant with innovative preparations",
  },
]

export const MUMBAI_TRANSPORT_HUBS = [
  {
    id: "cst-station",
    name: "Chhatrapati Shivaji Terminus",
    type: "Railway Station",
    lines: ["Central Line", "Harbour Line"],
    coordinates: { lat: 18.9398, lng: 72.8355 },
  },
  {
    id: "churchgate",
    name: "Churchgate Station",
    type: "Railway Station",
    lines: ["Western Line"],
    coordinates: { lat: 18.9322, lng: 72.8264 },
  },
]

export const MUMBAI_EVENTS_VENUES = [
  {
    id: "ncpa",
    name: "National Centre for the Performing Arts",
    coordinates: { lat: 18.9254, lng: 72.8224 },
    type: "Cultural Center",
    events: ["Classical Music", "Theatre", "Dance Performances"],
  },
  {
    id: "prithvi-theatre",
    name: "Prithvi Theatre",
    coordinates: { lat: 19.1041, lng: 72.8302 },
    type: "Theatre",
    events: ["Hindi Plays", "English Theatre", "Experimental Drama"],
  },
]

export function getLocationsByCategory(category: string) {
  switch (category.toLowerCase()) {
    case "landmarks":
    case "historical":
      return MUMBAI_LANDMARKS
    case "food":
    case "restaurants":
      return MUMBAI_FOOD_SPOTS
    case "transport":
    case "stations":
      return MUMBAI_TRANSPORT_HUBS
    case "events":
    case "venues":
      return MUMBAI_EVENTS_VENUES
    default:
      return [...MUMBAI_LANDMARKS, ...MUMBAI_FOOD_SPOTS, ...MUMBAI_TRANSPORT_HUBS, ...MUMBAI_EVENTS_VENUES]
  }
}

export function findNearbyLocations(coordinates: { lat: number; lng: number }, radius = 5) {
  // Simple distance calculation (in a real app, you'd use proper geospatial queries)
  const allLocations = getLocationsByCategory("all")

  return allLocations.filter((location) => {
    if (!location.coordinates) return false

    const distance = calculateDistance(
      coordinates.lat,
      coordinates.lng,
      location.coordinates.lat,
      location.coordinates.lng,
    )

    return distance <= radius
  })
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Radius of the Earth in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const d = R * c // Distance in kilometers
  return d
}
