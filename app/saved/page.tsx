"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Heart, MapPin, Star, Trash2, Search } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"
import { ParchmentCard } from "@/components/ui/parchment-card"
import { useAuth } from "@/hooks/use-auth"

interface SavedPlace {
  id: string
  name: string
  type: string
  address: string
  rating: number
  image: string
  savedAt: string
  notes?: string
}

export default function SavedPlacesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")

  useEffect(() => {
    if (!user) {
      router.push("/")
      return
    }
    fetchSavedPlaces()
  }, [user])

  const fetchSavedPlaces = async () => {
    try {
      // Mock data - replace with actual API call
      const mockSavedPlaces: SavedPlace[] = [
        {
          id: "1",
          name: "Gateway of India",
          type: "Historical Monument",
          address: "Apollo Bandar, Colaba, Mumbai",
          rating: 4.5,
          image: "/gateway-of-india-mumbai.png",
          savedAt: "2024-01-15T10:30:00Z",
          notes: "Perfect sunset spot!",
        },
        {
          id: "2",
          name: "Marine Drive",
          type: "Scenic Route",
          address: "Marine Drive, Mumbai",
          rating: 4.7,
          image: "/marine-drive-mumbai-sunset.jpg",
          savedAt: "2024-01-14T18:45:00Z",
        },
        {
          id: "3",
          name: "Crawford Market",
          type: "Shopping",
          address: "Dr Dadabhai Naoroji Rd, Mumbai",
          rating: 4.2,
          image: "/crawford-market-mumbai-shopping.jpg",
          savedAt: "2024-01-13T14:20:00Z",
          notes: "Great for spices and fruits",
        },
      ]
      setSavedPlaces(mockSavedPlaces)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching saved places:", error)
      setLoading(false)
    }
  }

  const handleRemovePlace = async (placeId: string) => {
    try {
      const response = await fetch("/api/saved-places", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locationId: placeId }),
      })

      if (response.ok) {
        setSavedPlaces((prev) => prev.filter((place) => place.id !== placeId))
      }
    } catch (error) {
      console.error("Error removing place:", error)
    }
  }

  const filteredPlaces = savedPlaces.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === "all" || place.type.toLowerCase().includes(filterType.toLowerCase())
    return matchesSearch && matchesFilter
  })

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-treasure-gold border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-parchment font-pirata text-xl">Loading your treasure map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark">
      {/* Header */}
      <div className="bg-parchment border-b-2 border-treasure-gold p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-pirata text-3xl text-pirate-red">My Treasure Map</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Heart className="w-4 h-4 fill-pirate-red text-pirate-red" />
            <span>{savedPlaces.length} treasures saved</span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search your treasures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-treasure-gold rounded-lg bg-parchment focus:outline-none focus:ring-2 focus:ring-pirate-red"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border-2 border-treasure-gold rounded-lg bg-parchment focus:outline-none focus:ring-2 focus:ring-pirate-red"
          >
            <option value="all">All Types</option>
            <option value="historical">Historical</option>
            <option value="shopping">Shopping</option>
            <option value="scenic">Scenic</option>
            <option value="food">Food</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {filteredPlaces.length === 0 ? (
          <ParchmentCard className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="font-pirata text-2xl text-gray-600 mb-2">
              {savedPlaces.length === 0 ? "No Treasures Yet!" : "No Matching Treasures"}
            </h2>
            <p className="text-gray-500 mb-6">
              {savedPlaces.length === 0
                ? "Start exploring Mumbai and save your favorite places to build your personal treasure map!"
                : "Try adjusting your search or filter to find your treasures."}
            </p>
            <PirateButton onClick={() => router.push("/map")}>
              <MapPin className="w-4 h-4 mr-2" />
              Explore the Grand Line
            </PirateButton>
          </ParchmentCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPlaces.map((place) => (
              <ParchmentCard key={place.id} className="overflow-hidden">
                <div className="relative">
                  <img src={place.image || "/placeholder.svg"} alt={place.name} className="w-full h-48 object-cover" />
                  <button
                    onClick={() => handleRemovePlace(place.id)}
                    className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-ink text-lg">{place.name}</h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-treasure-gold text-treasure-gold" />
                      <span>{place.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-2">{place.type}</p>
                  <p className="text-gray-500 text-sm mb-3">{place.address}</p>

                  {place.notes && (
                    <div className="bg-treasure-gold/10 p-2 rounded mb-3">
                      <p className="text-sm text-gray-700 italic">"{place.notes}"</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Saved {new Date(place.savedAt).toLocaleDateString()}</span>
                    <PirateButton variant="ghost" size="sm" onClick={() => router.push(`/location/${place.id}`)}>
                      Visit
                    </PirateButton>
                  </div>
                </div>
              </ParchmentCard>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
