"use client"

import { useState, useEffect, useCallback } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Search,
  Navigation,
  MapPin,
  Star,
  Phone,
  Globe,
  LucideCaptions as Directions,
  Filter,
  Heart,
  Share2,
  MoreVertical,
  Compass,
  Route,
  Car,
  Train,
  Scaling as Walking,
  Navigation2,
  Locate,
  X,
} from "lucide-react"

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(
  () => import('react-leaflet').then(mod => mod.Popup),
  { ssr: false }
)

interface Place {
  id: string
  name: string
  address: string
  rating: number
  reviews: number
  category: string
  distance: string
  isOpen: boolean
  phone?: string
  website?: string
  image: string
  coordinates: { lat: number; lng: number }
  priceLevel: number
  features: string[]
}

interface OSMMapInterfaceProps {
  className?: string
}

export function OSMMapInterface({ className }: OSMMapInterfaceProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const [places, setPlaces] = useState<Place[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [directions, setDirections] = useState<any>(null)
  const [travelMode, setTravelMode] = useState<"driving" | "walking" | "transit">("driving")
  const [showDirections, setShowDirections] = useState(false)
  const [mapMode, setMapMode] = useState<"search" | "directions">("search")
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Enhanced mock data with more Mumbai locations
  const mockPlaces: Place[] = [
    {
      id: "1",
      name: "Gateway of India",
      address: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
      rating: 4.5,
      reviews: 15420,
      category: "Historical Landmark",
      distance: "2.3 km",
      isOpen: true,
      phone: "+91 22 2284 1877",
      website: "https://mumbaitourism.gov.in",
      image: "/gateway-of-india-mumbai.png",
      coordinates: { lat: 18.922, lng: 72.8347 },
      priceLevel: 0,
      features: ["Historical", "Photography", "Waterfront", "Tourist Attraction"],
    },
    {
      id: "2",
      name: "Leopold Cafe",
      address: "SB Marg, Colaba Causeway, Colaba, Mumbai, Maharashtra 400001",
      rating: 4.2,
      reviews: 8934,
      category: "Restaurant",
      distance: "2.1 km",
      isOpen: true,
      phone: "+91 22 2282 8185",
      website: "https://leopoldcafe.com",
      image: "/leopold-cafe-mumbai-interior.jpg",
      coordinates: { lat: 18.9167, lng: 72.8333 },
      priceLevel: 2,
      features: ["Continental", "Historic", "Live Music", "Outdoor Seating"],
    },
    {
      id: "3",
      name: "Chhatrapati Shivaji Terminus",
      address: "Dadabhai Naoroji Rd, Fort, Mumbai, Maharashtra 400001",
      rating: 4.6,
      reviews: 12567,
      category: "Railway Station",
      distance: "3.8 km",
      isOpen: true,
      image: "/cst-mumbai-railway-station-architecture.jpg",
      coordinates: { lat: 18.9398, lng: 72.8355 },
      priceLevel: 0,
      features: ["UNESCO Heritage", "Architecture", "Transportation Hub", "Historical"],
    },
    {
      id: "4",
      name: "Marine Drive",
      address: "Netaji Subhash Chandra Bose Rd, Mumbai, Maharashtra",
      rating: 4.4,
      reviews: 25000,
      category: "Scenic Drive",
      distance: "1.5 km",
      isOpen: true,
      image: "/marine-drive-mumbai-sunset.jpg",
      coordinates: { lat: 18.9432, lng: 72.8234 },
      priceLevel: 0,
      features: ["Scenic", "Walking", "Sunset Views", "Queen's Necklace"],
    },
    {
      id: "5",
      name: "Juhu Beach",
      address: "Juhu, Mumbai, Maharashtra 400049",
      rating: 4.1,
      reviews: 18500,
      category: "Beach",
      distance: "12.5 km",
      isOpen: true,
      image: "/juhu-beach-mumbai-street-food.jpg",
      coordinates: { lat: 19.099, lng: 72.8265 },
      priceLevel: 1,
      features: ["Beach", "Street Food", "Bollywood", "Sunset"],
    },
    // Additional places for better search results
    {
      id: "6",
      name: "Hanging Gardens",
      address: "Malabar Hill, Mumbai, Maharashtra 400006",
      rating: 4.0,
      reviews: 5432,
      category: "Garden",
      distance: "4.2 km",
      isOpen: true,
      image: "/placeholder.svg?height=200&width=300&text=Hanging+Gardens",
      coordinates: { lat: 18.9561, lng: 72.8081 },
      priceLevel: 0,
      features: ["Garden", "Views", "Walking", "Photography"],
    },
    {
      id: "7",
      name: "Crawford Market",
      address: "Dr Dadabhai Naoroji Rd, Fort, Mumbai, Maharashtra 400001",
      rating: 4.1,
      reviews: 3210,
      category: "Market",
      distance: "3.1 km",
      isOpen: true,
      image: "/placeholder.svg?height=200&width=300&text=Crawford+Market",
      coordinates: { lat: 18.9469, lng: 72.8342 },
      priceLevel: 1,
      features: ["Shopping", "Local", "Historic", "Fresh Produce"],
    },
    {
      id: "8",
      name: "Elephanta Caves",
      address: "Elephanta Island, Mumbai, Maharashtra 400094",
      rating: 4.3,
      reviews: 8765,
      category: "Heritage Site",
      distance: "25.6 km",
      isOpen: true,
      image: "/placeholder.svg?height=200&width=300&text=Elephanta+Caves",
      coordinates: { lat: 18.9633, lng: 72.9315 },
      priceLevel: 1,
      features: ["UNESCO Heritage", "Caves", "Ferry", "Ancient Art"],
    }
  ]

  useEffect(() => {
    setMounted(true)
    // Get user location
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    setIsLoadingLocation(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          setUserLocation(location)
          setIsLoadingLocation(false)
          console.log("User location obtained:", location)
        },
        (error) => {
          console.log("Location access denied:", error)
          // Default to Mumbai coordinates
          setUserLocation({ lat: 18.9388, lng: 72.8354 })
          setIsLoadingLocation(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        },
      )
    } else {
      setUserLocation({ lat: 18.9388, lng: 72.8354 })
      setIsLoadingLocation(false)
    }
  }

  // Free geocoding using Nominatim (OpenStreetMap's geocoding service)
  const searchPlacesWithNominatim = async (query: string) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query + " Mumbai"
        )}&limit=10&addressdetails=1`
      )
      const data = await response.json()
      
      return data.map((item: any, index: number) => ({
        id: `osm-${item.place_id}`,
        name: item.display_name.split(',')[0] || item.name || "Unknown Place",
        address: item.display_name || "Address not available",
        rating: 4.0 + Math.random(), // Mock rating
        reviews: Math.floor(Math.random() * 5000) + 100,
        category: item.type?.replace(/_/g, " ") || item.class || "Place",
        distance: userLocation ? 
          `${(calculateDistance(
            userLocation.lat, 
            userLocation.lng, 
            parseFloat(item.lat), 
            parseFloat(item.lon)
          )).toFixed(1)} km` : "Unknown",
        isOpen: true,
        image: `/placeholder.svg?height=200&width=300&text=${encodeURIComponent(item.display_name.split(',')[0] || "Place")}`,
        coordinates: {
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
        },
        priceLevel: Math.floor(Math.random() * 3) + 1,
        features: [item.type, item.class].filter(Boolean).map(f => f.replace(/_/g, " ")),
      }))
    } catch (error) {
      console.error("Nominatim search error:", error)
      return []
    }
  }

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) return

      setIsSearching(true)
      console.log("Searching for:", query)

      try {
        // First search in mock data
        const mockResults = mockPlaces.filter(
          (place) =>
            place.name.toLowerCase().includes(query.toLowerCase()) ||
            place.category.toLowerCase().includes(query.toLowerCase()) ||
            place.address.toLowerCase().includes(query.toLowerCase()) ||
            place.features.some((feature) => feature.toLowerCase().includes(query.toLowerCase()))
        )

        // Then search using free Nominatim API
        const osmResults = await searchPlacesWithNominatim(query)
        
        // Combine results, prioritize mock data
        const combinedResults = [...mockResults, ...osmResults.slice(0, 5)]
        setPlaces(combinedResults.slice(0, 10)) // Limit to 10 results
        
      } catch (error) {
        console.error("Search error:", error)
        // Fallback to mock data only
        const filteredPlaces = mockPlaces.filter(
          (place) =>
            place.name.toLowerCase().includes(query.toLowerCase()) ||
            place.category.toLowerCase().includes(query.toLowerCase()) ||
            place.address.toLowerCase().includes(query.toLowerCase()) ||
            place.features.some((feature) => feature.toLowerCase().includes(query.toLowerCase()))
        )
        setPlaces(filteredPlaces)
      } finally {
        setIsSearching(false)
      }
    },
    [userLocation]
  )

  const handleGetDirections = useCallback(
    (place: Place) => {
      if (!userLocation) return

      setSelectedPlace(place)
      setShowDirections(true)
      setMapMode("directions")

      // Mock directions data (in real app, you'd use routing service)
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        place.coordinates.lat,
        place.coordinates.lng
      )

      setDirections({
        distance: `${distance.toFixed(1)} km`,
        duration: travelMode === "walking" ? 
          `${Math.ceil(distance * 12)} min` : 
          travelMode === "transit" ? 
            `${Math.ceil(distance * 4)} min` : 
            `${Math.ceil(distance * 2)} min`,
        steps: [
          "Head southeast from your current location",
          `Navigate towards ${place.name}`,
          `Continue for ${distance.toFixed(1)} km`,
          `Arrive at ${place.address}`,
        ],
      })
    },
    [userLocation, travelMode]
  )

  const handlePointToPointDirections = useCallback(async () => {
    if (!fromLocation || !toLocation) return

    setIsSearching(true)
    setMapMode("directions")

    // Mock point-to-point directions
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setDirections({
      distance: "5.2 km",
      duration: travelMode === "walking" ? "62 min" : travelMode === "transit" ? "28 min" : "14 min",
      steps: [
        `Start from ${fromLocation}`,
        "Head towards main road",
        `Navigate to ${toLocation}`,
        "Arrive at destination",
      ],
    })
    setShowDirections(true)
    setIsSearching(false)
  }, [fromLocation, toLocation, travelMode])

  const handleLocateMe = () => {
    getCurrentLocation()
  }

  const clearDirections = () => {
    setDirections(null)
    setShowDirections(false)
    setMapMode("search")
    setFromLocation("")
    setToLocation("")
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
              ? "fill-yellow-400/50 text-yellow-400"
              : "text-muted-foreground"
        }`}
      />
    ))
  }

  const getPriceLevelText = (level: number) => {
    return "₹".repeat(level || 1) + "·".repeat(Math.max(0, 3 - (level || 1)))
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col lg:flex-row h-screen bg-background ${className}`}>
      {/* Search Panel */}
      <div className="w-full lg:w-96 border-r border-border bg-card">
        <div className="p-4 border-b border-border">
          <div className="mb-4 text-center">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              🗺️ Free OpenStreetMap - No API Key Required!
            </Badge>
          </div>
          
          <Tabs value={mapMode} onValueChange={(value) => setMapMode(value as "search" | "directions")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="search">Search Places</TabsTrigger>
              <TabsTrigger value="directions">Directions</TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="space-y-3 mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search for places, food, attractions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch(searchQuery)}
                  className="pl-10 pr-4"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSearch(searchQuery)} disabled={isSearching} className="flex-1">
                  {isSearching ? "Searching..." : "Search"}
                </Button>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Powered by OpenStreetMap & Nominatim - Completely Free!
              </p>
            </TabsContent>

            <TabsContent value="directions" className="space-y-3 mt-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                <Input
                  placeholder="From (or use current location)"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  className="pl-10 pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2"
                  onClick={handleLocateMe}
                  disabled={isLoadingLocation}
                >
                  <Locate className={`w-4 h-4 ${isLoadingLocation ? "animate-spin" : ""}`} />
                </Button>
              </div>
              <div className="relative">
                <Navigation2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500 w-4 h-4" />
                <Input
                  placeholder="To (destination)"
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  className="pl-10 pr-4"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handlePointToPointDirections}
                  disabled={!fromLocation || !toLocation || isSearching}
                  className="flex-1"
                >
                  {isSearching ? "Getting Directions..." : "Get Directions"}
                </Button>
                {showDirections && (
                  <Button variant="outline" size="icon" onClick={clearDirections}>
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <ScrollArea className="flex-1">
          {places.length > 0 ? (
            <div className="p-4 space-y-4">
              {places.map((place) => (
                <Card
                  key={place.id}
                  className="cursor-pointer hover:shadow-lg transition-all duration-200"
                  onClick={() => setSelectedPlace(place)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <img
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        className="w-16 h-16 rounded-lg object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder.svg?height=64&width=64&text=Place"
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{place.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          {renderStars(place.rating)}
                          <span className="text-sm text-muted-foreground ml-1">
                            {place.rating.toFixed(1)} ({place.reviews.toLocaleString()})
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 truncate">{place.address}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant="secondary" className="text-xs">
                            {place.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{place.distance}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              <Compass className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Search for places to explore Mumbai</p>
              <p className="text-sm mt-1">Try "food", "temples", or "shopping"</p>
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Map Container */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 relative">
          {userLocation && (
            <MapContainer
              center={[userLocation.lat, userLocation.lng]}
              zoom={13}
              className="w-full h-full"
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* User location marker */}
              <Marker position={[userLocation.lat, userLocation.lng]}>
                <Popup>Your current location</Popup>
              </Marker>
              
              {/* Place markers */}
              {places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.coordinates.lat, place.coordinates.lng]}
                  eventHandlers={{
                    click: () => setSelectedPlace(place),
                  }}
                >
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-semibold">{place.name}</h3>
                      <p className="text-sm text-muted-foreground">{place.category}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {renderStars(place.rating)}
                        <span className="text-sm">{place.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="shadow-lg"
              onClick={handleLocateMe}
              disabled={isLoadingLocation}
            >
              <Navigation className={`w-4 h-4 ${isLoadingLocation ? "animate-spin" : ""}`} />
            </Button>
          </div>

          {/* Travel Mode Selector */}
          {showDirections && (
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Button
                size="sm"
                variant={travelMode === "driving" ? "default" : "outline"}
                onClick={() => setTravelMode("driving")}
              >
                <Car className="w-4 h-4 mr-1" />
                Drive
              </Button>
              <Button
                size="sm"
                variant={travelMode === "transit" ? "default" : "outline"}
                onClick={() => setTravelMode("transit")}
              >
                <Train className="w-4 h-4 mr-1" />
                Transit
              </Button>
              <Button
                size="sm"
                variant={travelMode === "walking" ? "default" : "outline"}
                onClick={() => setTravelMode("walking")}
              >
                <Walking className="w-4 h-4 mr-1" />
                Walk
              </Button>
            </div>
          )}
        </div>

        {/* Place Details Panel */}
        {selectedPlace && (
          <div className="h-80 border-t border-border bg-card">
            <Tabs defaultValue="details" className="h-full">
              <TabsList className="w-full justify-start border-b rounded-none">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="directions">Directions</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold">{selectedPlace.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      {renderStars(selectedPlace.rating)}
                      <span className="text-sm text-muted-foreground">
                        {selectedPlace.rating.toFixed(1)} ({selectedPlace.reviews.toLocaleString()} reviews)
                      </span>
                      <Badge variant={selectedPlace.isOpen ? "default" : "destructive"} className="ml-2">
                        {selectedPlace.isOpen ? "Open" : "Closed"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{selectedPlace.address}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="outline">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedPlace.features.map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button onClick={() => handleGetDirections(selectedPlace)} className="flex-1">
                    <Directions className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  {selectedPlace.phone && (
                    <Button variant="outline">
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                  )}
                  {selectedPlace.website && (
                    <Button variant="outline">
                      <Globe className="w-4 w-4 mr-2" />
                      Website
                    </Button>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="directions" className="p-4">
                {directions ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{directions.distance}</p>
                        <p className="text-sm text-muted-foreground">{directions.duration} via fastest route</p>
                      </div>
                      <Button>
                        <Route className="w-4 h-4 mr-2" />
                        Start Navigation
                      </Button>
                    </div>
                    <ScrollArea className="h-40">
                      <div className="space-y-2">
                        {directions.steps.map((step: string, index: number) => (
                          <div key={index} className="flex gap-3 text-sm">
                            <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">
                              {index + 1}
                            </div>
                            <p>{step}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Click "Get Directions" to see route details</p>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}