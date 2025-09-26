"use client"

import { useState, useEffect, useRef, useCallback } from "react"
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

interface MapInterfaceProps {
  className?: string
}

export function MapInterface({ className }: MapInterfaceProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [mapError, setMapError] = useState(false)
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
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null)
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null)
  const placesServiceRef = useRef<google.maps.places.PlacesService | null>(null)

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
  ]

  useEffect(() => {
    const initializeMap = () => {
      if (!mapRef.current || !window.google) return

      const map = new google.maps.Map(mapRef.current, {
        center: userLocation || { lat: 18.9388, lng: 72.8354 }, // Mumbai center
        zoom: 13,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "on" }],
          },
        ],
      })

      mapInstanceRef.current = map
      directionsServiceRef.current = new google.maps.DirectionsService()
      directionsRendererRef.current = new google.maps.DirectionsRenderer({
        draggable: true,
        panel: document.getElementById("directions-panel"),
      })
      directionsRendererRef.current.setMap(map)
      placesServiceRef.current = new google.maps.places.PlacesService(map)

      // Add user location marker if available
      if (userLocation) {
        new google.maps.Marker({
          position: userLocation,
          map: map,
          title: "Your Location",
          icon: {
            url:
              "data:image/svg+xml;charset=UTF-8," +
              encodeURIComponent(`
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="8" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2"/>
                <circle cx="12" cy="12" r="3" fill="#FFFFFF"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(24, 24),
          },
        })
      }
    }

    // Load Google Maps script if not already loaded
    if (!window.google) {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
      
      // Check if API key is valid (not the placeholder value)
      if (!apiKey || apiKey === 'your_google_maps_api_key_here') {
        console.warn('[MapInterface] Google Maps API key is missing or invalid. Using fallback mode.')
        setMapError(true)
        return
      }

      const script = document.createElement("script")
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
      script.async = true
      script.defer = true
      script.onload = initializeMap
      script.onerror = () => {
        console.error('[MapInterface] Failed to load Google Maps API. Check your API key.')
        setMapError(true)
      }
      document.head.appendChild(script)
    } else {
      initializeMap()
    }
  }, [userLocation])

  useEffect(() => {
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
            console.log("[v0] User location obtained:", location)
          },
          (error) => {
            console.log("[v0] Location access denied:", error)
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

    getCurrentLocation()
  }, [])

  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) return

      setIsSearching(true)
      console.log("[v0] Searching for:", query)

      try {
        // First try Google Places API if available
        if (placesServiceRef.current && userLocation) {
          const request = {
            query: query,
            location: new google.maps.LatLng(userLocation.lat, userLocation.lng),
            radius: 10000, // 10km radius
          }

          placesServiceRef.current.textSearch(request, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
              const googlePlaces = results.slice(0, 5).map((place, index) => ({
                id: `google-${index}`,
                name: place.name || "Unknown Place",
                address: place.formatted_address || "Address not available",
                rating: place.rating || 0,
                reviews: place.user_ratings_total || 0,
                category: place.types?.[0]?.replace(/_/g, " ") || "Place",
                distance: "Calculating...",
                isOpen: place.opening_hours?.open_now ?? true,
                phone: place.formatted_phone_number,
                website: place.website,
                image: place.photos?.[0]
                  ? place.photos[0].getUrl({ maxWidth: 300, maxHeight: 200 })
                  : `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(place.name || "place")}`,
                coordinates: {
                  lat: place.geometry?.location?.lat() || 0,
                  lng: place.geometry?.location?.lng() || 0,
                },
                priceLevel: place.price_level || 1,
                features: place.types?.slice(0, 4).map((type) => type.replace(/_/g, " ")) || [],
              }))
              setPlaces(googlePlaces)
            } else {
              // Fallback to mock data
              const filteredPlaces = mockPlaces.filter(
                (place) =>
                  place.name.toLowerCase().includes(query.toLowerCase()) ||
                  place.category.toLowerCase().includes(query.toLowerCase()) ||
                  place.address.toLowerCase().includes(query.toLowerCase()) ||
                  place.features.some((feature) => feature.toLowerCase().includes(query.toLowerCase())),
              )
              setPlaces(filteredPlaces)
            }
            setIsSearching(false)
          })
        } else {
          // Fallback to mock data
          await new Promise((resolve) => setTimeout(resolve, 1000))
          const filteredPlaces = mockPlaces.filter(
            (place) =>
              place.name.toLowerCase().includes(query.toLowerCase()) ||
              place.category.toLowerCase().includes(query.toLowerCase()) ||
              place.address.toLowerCase().includes(query.toLowerCase()) ||
              place.features.some((feature) => feature.toLowerCase().includes(query.toLowerCase())),
          )
          setPlaces(filteredPlaces)
          setIsSearching(false)
        }
      } catch (error) {
        console.error("[v0] Search error:", error)
        setIsSearching(false)
      }
    },
    [userLocation],
  )

  const handleGetDirections = useCallback(
    (place: Place) => {
      if (!directionsServiceRef.current || !userLocation) return

      setSelectedPlace(place)
      setShowDirections(true)
      setMapMode("directions")

      const request = {
        origin: new google.maps.LatLng(userLocation.lat, userLocation.lng),
        destination: new google.maps.LatLng(place.coordinates.lat, place.coordinates.lng),
        travelMode: google.maps.TravelMode[travelMode.toUpperCase() as keyof typeof google.maps.TravelMode],
      }

      directionsServiceRef.current.route(request, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRendererRef.current?.setDirections(result)

          const route = result.routes[0]
          const leg = route.legs[0]

          setDirections({
            distance: leg.distance?.text || place.distance,
            duration: leg.duration?.text || "Calculating...",
            steps: leg.steps?.map((step) => step.instructions) || [
              "Directions will be calculated based on your current location",
              `Navigate to ${place.name}`,
              `Arrive at ${place.address}`,
            ],
          })
        } else {
          // Fallback directions
          setDirections({
            distance: place.distance,
            duration: travelMode === "walking" ? "25 min" : travelMode === "transit" ? "18 min" : "12 min",
            steps: [
              "Head southeast from your current location",
              `Navigate towards ${place.name}`,
              `Turn as needed to reach ${place.address}`,
              "Arrive at destination",
            ],
          })
        }
      })
    },
    [userLocation, travelMode],
  )

  const handlePointToPointDirections = useCallback(() => {
    if (!directionsServiceRef.current || !fromLocation || !toLocation) return

    setIsSearching(true)
    setMapMode("directions")

    const request = {
      origin: fromLocation,
      destination: toLocation,
      travelMode: google.maps.TravelMode[travelMode.toUpperCase() as keyof typeof google.maps.TravelMode],
    }

    directionsServiceRef.current.route(request, (result, status) => {
      if (status === google.maps.DirectionsStatus.OK && result) {
        directionsRendererRef.current?.setDirections(result)

        const route = result.routes[0]
        const leg = route.legs[0]

        setDirections({
          distance: leg.distance?.text || "Calculating...",
          duration: leg.duration?.text || "Calculating...",
          steps: leg.steps?.map((step) => step.instructions) || [],
        })
        setShowDirections(true)
      }
      setIsSearching(false)
    })
  }, [fromLocation, toLocation, travelMode])

  const handleLocateMe = () => {
    setIsLoadingLocation(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          setUserLocation(location)
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setCenter(location)
            mapInstanceRef.current.setZoom(15)
          }
          setIsLoadingLocation(false)
        },
        (error) => {
          console.error("[v0] Location error:", error)
          setIsLoadingLocation(false)
        },
      )
    }
  }

  const clearDirections = () => {
    directionsRendererRef.current?.setDirections({ routes: [] } as any)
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
            ? "fill-treasure text-treasure"
            : i < rating
              ? "fill-treasure/50 text-treasure"
              : "text-muted-foreground"
        }`}
      />
    ))
  }

  const getPriceLevelText = (level: number) => {
    return "₹".repeat(level || 1) + "·".repeat(Math.max(0, 3 - (level || 1)))
  }

  return (
    <div className={`flex flex-col lg:flex-row h-screen bg-background ${className}`}>
      {/* Search Panel */}
      <div className="w-full lg:w-96 border-r border-border bg-card">
        <div className="p-4 border-b border-border">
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
                  className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:shadow-treasure/20"
                  onClick={() => setSelectedPlace(place)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <img
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{place.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          {renderStars(place.rating)}
                          <span className="text-sm text-muted-foreground ml-1">
                            {place.rating} ({place.reviews.toLocaleString()})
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

      {/* Map and Details Panel */}
      <div className="flex-1 flex flex-col">
        {/* Map Container */}
        <div className="flex-1 relative bg-muted">
          {mapError ? (
            <div className="w-full h-full flex items-center justify-center min-h-[400px] bg-gradient-to-br from-muted to-muted/50">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">Map Currently Unavailable</h3>
                <p className="text-muted-foreground mb-4">
                  Google Maps API key is not configured. You can still search for places below.
                </p>
                <p className="text-sm text-muted-foreground">
                  To enable maps, configure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment settings.
                </p>
              </div>
            </div>
          ) : (
            <div ref={mapRef} className="w-full h-full" style={{ minHeight: "400px" }} />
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
            <Button size="icon" variant="secondary" className="shadow-lg">
              <Compass className="w-4 h-4" />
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
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold">{selectedPlace.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      {renderStars(selectedPlace.rating)}
                      <span className="text-sm text-muted-foreground">
                        {selectedPlace.rating} ({selectedPlace.reviews.toLocaleString()} reviews)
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
                    <Button size="icon" variant="outline">
                      <MoreVertical className="w-4 h-4" />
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
                      <Globe className="w-4 h-4 mr-2" />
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
                            <p dangerouslySetInnerHTML={{ __html: step }} />
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Click "Get Directions" to see route details</p>
                )}
              </TabsContent>

              <TabsContent value="reviews" className="p-4">
                <div className="space-y-4">
                  <div className="text-center text-muted-foreground">
                    <Star className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Reviews integration with Google Places</p>
                    <p className="text-sm">Real reviews will be loaded from Google Places API</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}
