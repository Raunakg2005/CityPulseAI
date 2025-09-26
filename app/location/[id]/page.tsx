"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Star, Heart, Share2, Camera, Users, Utensils } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"
import { ParchmentCard } from "@/components/ui/parchment-card"
import { useAuth } from "@/hooks/use-auth"

interface LocationDetails {
  id: string
  name: string
  type: string
  description: string
  address: string
  coordinates: [number, number]
  rating: number
  reviews: number
  images: string[]
  openingHours: { [key: string]: string }
  priceRange: string
  amenities: string[]
  crewInsights: {
    robin: string
    sanji: string
    nami: string
    chopper: string
  }
  nearbyPlaces: Array<{
    id: string
    name: string
    type: string
    distance: string
    rating: number
  }>
}

export default function LocationPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [location, setLocation] = useState<LocationDetails | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    fetchLocationDetails()
  }, [params.id])

  const fetchLocationDetails = async () => {
    try {
      // Mock data - replace with actual API call
      const mockLocation: LocationDetails = {
        id: params.id as string,
        name: "Gateway of India",
        type: "Historical Monument",
        description:
          "An iconic arch monument built during the British colonial period, serving as a ceremonial entrance to Mumbai. This magnificent structure stands as a testament to the city's rich history and architectural heritage.",
        address: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
        coordinates: [18.922, 72.8347],
        rating: 4.5,
        reviews: 12847,
        images: ["/gateway-of-india-mumbai-historic-monument.jpg", "/gateway-of-india-sunset-view.jpg", "/gateway-of-india-crowd-tourists.jpg"],
        openingHours: {
          Monday: "Open 24 hours",
          Tuesday: "Open 24 hours",
          Wednesday: "Open 24 hours",
          Thursday: "Open 24 hours",
          Friday: "Open 24 hours",
          Saturday: "Open 24 hours",
          Sunday: "Open 24 hours",
        },
        priceRange: "Free",
        amenities: ["Photography", "Boat Rides", "Street Food", "Souvenir Shops"],
        crewInsights: {
          robin:
            "Built in 1924 to commemorate King George V's visit, this Indo-Saracenic arch witnessed the departure of the last British troops in 1948, marking India's true independence.",
          sanji:
            "The nearby street food is incredible! Try the bhel puri and pav bhaji from the vendors around Colaba Causeway - it's a feast fit for a king!",
          nami: "Best visited during sunset for stunning photos. Take the ferry to Elephanta Caves from here - it's only 60 rupees and offers great views of the Mumbai skyline.",
          chopper:
            "The sea breeze here is refreshing! Perfect spot to relax, but stay hydrated and wear sunscreen during the day. The crowds can be overwhelming for some.",
        },
        nearbyPlaces: [
          { id: "2", name: "Taj Mahal Palace Hotel", type: "Hotel", distance: "200m", rating: 4.8 },
          { id: "3", name: "Colaba Causeway", type: "Shopping", distance: "300m", rating: 4.2 },
          { id: "4", name: "Regal Cinema", type: "Entertainment", distance: "400m", rating: 4.0 },
          { id: "5", name: "Elephanta Caves Ferry", type: "Transport", distance: "50m", rating: 4.3 },
        ],
      }
      setLocation(mockLocation)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching location:", error)
      setLoading(false)
    }
  }

  const handleSaveLocation = async () => {
    if (!user) return

    try {
      const response = await fetch("/api/saved-places", {
        method: isSaved ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locationId: params.id }),
      })

      if (response.ok) {
        setIsSaved(!isSaved)
      }
    } catch (error) {
      console.error("Error saving location:", error)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: location?.name,
        text: location?.description,
        url: window.location.href,
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-treasure-gold border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-parchment font-pirata text-xl">Loading treasure details...</p>
        </div>
      </div>
    )
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark flex items-center justify-center">
        <ParchmentCard className="text-center p-8">
          <h2 className="font-pirata text-2xl text-pirate-red mb-4">Treasure Not Found!</h2>
          <p className="text-ink mb-6">This location seems to have sailed away...</p>
          <PirateButton onClick={() => router.back()}>Return to Map</PirateButton>
        </ParchmentCard>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-parchment/95 backdrop-blur-sm border-b-2 border-treasure-gold">
        <div className="flex items-center justify-between p-4">
          <PirateButton variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Map
          </PirateButton>
          <div className="flex gap-2">
            <PirateButton variant="ghost" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </PirateButton>
            {user && (
              <PirateButton variant={isSaved ? "default" : "ghost"} onClick={handleSaveLocation}>
                <Heart className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
              </PirateButton>
            )}
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={location.images[0] || "/placeholder.svg"}
          alt={location.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h1 className="font-pirata text-3xl mb-2">{location.name}</h1>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-treasure-gold text-treasure-gold" />
              <span>{location.rating}</span>
              <span className="text-gray-300">({location.reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location.type}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-parchment border-b-2 border-treasure-gold">
        <div className="flex overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: MapPin },
            { id: "crew-insights", label: "Crew Insights", icon: Users },
            { id: "nearby", label: "Nearby Treasures", icon: Camera },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-pirate-red text-pirate-red"
                  : "border-transparent text-ink hover:text-pirate-red"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {activeTab === "overview" && (
          <>
            {/* Basic Info */}
            <ParchmentCard>
              <h2 className="font-pirata text-xl text-pirate-red mb-4">Treasure Details</h2>
              <p className="text-ink mb-4">{location.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h3 className="font-semibold text-ink mb-2">Address</h3>
                  <p className="text-gray-600">{location.address}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-ink mb-2">Price Range</h3>
                  <p className="text-gray-600">{location.priceRange}</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-ink mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {location.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="px-3 py-1 bg-treasure-gold/20 text-treasure-gold rounded-full text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </ParchmentCard>

            {/* Opening Hours */}
            <ParchmentCard>
              <h2 className="font-pirata text-xl text-pirate-red mb-4">Opening Hours</h2>
              <div className="space-y-2">
                {Object.entries(location.openingHours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <span className="font-medium text-ink">{day}</span>
                    <span className="text-gray-600">{hours}</span>
                  </div>
                ))}
              </div>
            </ParchmentCard>
          </>
        )}

        {activeTab === "crew-insights" && (
          <div className="space-y-4">
            {/* Robin's Historical Insight */}
            <ParchmentCard className="border-l-4 border-purple-500">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  R
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-700 mb-2">Robin's Historical Notes</h3>
                  <p className="text-gray-700">{location.crewInsights.robin}</p>
                </div>
              </div>
            </ParchmentCard>

            {/* Sanji's Food Tips */}
            <ParchmentCard className="border-l-4 border-yellow-500">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white">
                  <Utensils className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-yellow-700 mb-2">Sanji's Food Recommendations</h3>
                  <p className="text-gray-700">{location.crewInsights.sanji}</p>
                </div>
              </div>
            </ParchmentCard>

            {/* Nami's Navigation Tips */}
            <ParchmentCard className="border-l-4 border-orange-500">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  N
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-700 mb-2">Nami's Navigation Tips</h3>
                  <p className="text-gray-700">{location.crewInsights.nami}</p>
                </div>
              </div>
            </ParchmentCard>

            {/* Chopper's Health Tips */}
            <ParchmentCard className="border-l-4 border-pink-500">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-pink-700 mb-2">Chopper's Health & Safety</h3>
                  <p className="text-gray-700">{location.crewInsights.chopper}</p>
                </div>
              </div>
            </ParchmentCard>
          </div>
        )}

        {activeTab === "nearby" && (
          <div className="space-y-4">
            <h2 className="font-pirata text-xl text-pirate-red">Nearby Treasures</h2>
            {location.nearbyPlaces.map((place) => (
              <ParchmentCard key={place.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-ink mb-1">{place.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{place.type}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-treasure-gold text-treasure-gold" />
                        <span>{place.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>{place.distance}</span>
                      </div>
                    </div>
                  </div>
                  <PirateButton variant="ghost" onClick={() => router.push(`/location/${place.id}`)}>
                    Explore
                  </PirateButton>
                </div>
              </ParchmentCard>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-4 left-4 right-4 flex gap-3">
        <PirateButton
          className="flex-1"
          onClick={() => router.push(`/map?destination=${location.coordinates.join(",")}`)}
        >
          <MapPin className="w-4 h-4 mr-2" />
          Navigate Here
        </PirateButton>
        <PirateButton variant="secondary" onClick={() => router.push(`/chat?location=${location.id}`)}>
          <Users className="w-4 h-4 mr-2" />
          Ask Crew
        </PirateButton>
      </div>
    </div>
  )
}
