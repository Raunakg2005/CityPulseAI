"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { MapPin, Plus, Search, Filter, Star, Clock, Trash2, Edit } from "lucide-react"

interface Location {
  id: string
  name: string
  description: string
  category: "restaurant" | "attraction" | "transport" | "shopping" | "hospital" | "school" | "park"
  coordinates: {
    lat: number
    lng: number
  }
  address: string
  rating: number
  isVerified: boolean
  openingHours?: string
  contactInfo?: string
  tags: string[]
  addedBy: string
  createdAt: string
  lastUpdated: string
}

const categoryColors = {
  restaurant: "bg-orange-100 text-orange-800 border-orange-200",
  attraction: "bg-purple-100 text-purple-800 border-purple-200",
  transport: "bg-blue-100 text-blue-800 border-blue-200",
  shopping: "bg-green-100 text-green-800 border-green-200",
  hospital: "bg-red-100 text-red-800 border-red-200",
  school: "bg-yellow-100 text-yellow-800 border-yellow-200",
  park: "bg-emerald-100 text-emerald-800 border-emerald-200",
}

export default function LocationsAdminPage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [filteredLocations, setFilteredLocations] = useState<Location[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddingLocation, setIsAddingLocation] = useState(false)
  const [newLocation, setNewLocation] = useState<Partial<Location>>({
    category: "restaurant",
    rating: 4.0,
    isVerified: false,
  })

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockLocations: Location[] = [
      {
        id: "1",
        name: "Gateway of India",
        description: "Historic monument and popular tourist attraction",
        category: "attraction",
        coordinates: { lat: 18.922, lng: 72.8347 },
        address: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
        rating: 4.5,
        isVerified: true,
        openingHours: "24/7",
        tags: ["monument", "historic", "tourist", "colaba"],
        addedBy: "Admin",
        createdAt: "2024-01-15T10:00:00Z",
        lastUpdated: "2024-01-15T10:00:00Z",
      },
      {
        id: "2",
        name: "Leopold Cafe",
        description: "Famous cafe and restaurant in Colaba",
        category: "restaurant",
        coordinates: { lat: 18.9067, lng: 72.8147 },
        address: "SB Marg, Colaba Causeway, Mumbai, Maharashtra 400001",
        rating: 4.2,
        isVerified: true,
        openingHours: "8:00 AM - 12:00 AM",
        contactInfo: "+91 22 2202 0131",
        tags: ["cafe", "restaurant", "colaba", "famous"],
        addedBy: "User",
        createdAt: "2024-01-10T14:30:00Z",
        lastUpdated: "2024-01-20T09:15:00Z",
      },
      {
        id: "3",
        name: "Chhatrapati Shivaji Terminus",
        description: "Historic railway station and UNESCO World Heritage Site",
        category: "transport",
        coordinates: { lat: 18.9398, lng: 72.8355 },
        address: "Chhatrapati Shivaji Terminus Area, Fort, Mumbai, Maharashtra 400001",
        rating: 4.3,
        isVerified: true,
        openingHours: "24/7",
        tags: ["railway", "unesco", "heritage", "transport"],
        addedBy: "Admin",
        createdAt: "2024-01-05T16:45:00Z",
        lastUpdated: "2024-01-05T16:45:00Z",
      },
    ]
    setLocations(mockLocations)
    setFilteredLocations(mockLocations)
  }, [])

  // Filter locations based on category and search
  useEffect(() => {
    let filtered = locations

    if (selectedCategory !== "all") {
      filtered = filtered.filter((location) => location.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (location) =>
          location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          location.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          location.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          location.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    setFilteredLocations(filtered)
  }, [locations, selectedCategory, searchQuery])

  const handleAddLocation = () => {
    if (newLocation.name && newLocation.description && newLocation.coordinates && newLocation.address) {
      const location: Location = {
        id: Date.now().toString(),
        name: newLocation.name,
        description: newLocation.description,
        category: newLocation.category as Location["category"],
        coordinates: newLocation.coordinates,
        address: newLocation.address,
        rating: newLocation.rating || 4.0,
        isVerified: newLocation.isVerified || false,
        openingHours: newLocation.openingHours,
        contactInfo: newLocation.contactInfo,
        tags: newLocation.tags || [],
        addedBy: "Admin",
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      }
      setLocations([...locations, location])
      setNewLocation({
        category: "restaurant",
        rating: 4.0,
        isVerified: false,
      })
      setIsAddingLocation(false)
    }
  }

  const handleVerifyLocation = (locationId: string) => {
    setLocations(
      locations.map((location) =>
        location.id === locationId
          ? { ...location, isVerified: true, lastUpdated: new Date().toISOString() }
          : location,
      ),
    )
  }

  const handleDeleteLocation = (locationId: string) => {
    setLocations(locations.filter((location) => location.id !== locationId))
  }

  const getLocationStats = () => {
    const total = locations.length
    const verified = locations.filter((l) => l.isVerified).length
    const categories = [...new Set(locations.map((l) => l.category))].length
    const avgRating = locations.reduce((sum, l) => sum + l.rating, 0) / locations.length
    return { total, verified, categories, avgRating: avgRating.toFixed(1) }
  }

  const stats = getLocationStats()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Location Management</h1>
          <p className="text-muted-foreground">Manage city locations, attractions, and points of interest</p>
        </div>
        <Dialog open={isAddingLocation} onOpenChange={setIsAddingLocation}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Location
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Location</DialogTitle>
              <DialogDescription>Add a new location to the CityPulse database</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Location Name</Label>
                  <Input
                    id="name"
                    value={newLocation.name || ""}
                    onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                    placeholder="Enter location name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newLocation.category}
                    onValueChange={(value) =>
                      setNewLocation({ ...newLocation, category: value as Location["category"] })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restaurant">Restaurant</SelectItem>
                      <SelectItem value="attraction">Attraction</SelectItem>
                      <SelectItem value="transport">Transport</SelectItem>
                      <SelectItem value="shopping">Shopping</SelectItem>
                      <SelectItem value="hospital">Hospital</SelectItem>
                      <SelectItem value="school">School</SelectItem>
                      <SelectItem value="park">Park</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newLocation.description || ""}
                  onChange={(e) => setNewLocation({ ...newLocation, description: e.target.value })}
                  placeholder="Describe the location"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={newLocation.address || ""}
                  onChange={(e) =>
                    setNewLocation({
                      ...newLocation,
                      address: e.target.value,
                      coordinates: { lat: 19.076, lng: 72.8777 }, // Default Mumbai coordinates
                    })
                  }
                  placeholder="Full address"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating</Label>
                  <Input
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={newLocation.rating || 4.0}
                    onChange={(e) => setNewLocation({ ...newLocation, rating: Number.parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">Opening Hours</Label>
                  <Input
                    id="hours"
                    value={newLocation.openingHours || ""}
                    onChange={(e) => setNewLocation({ ...newLocation, openingHours: e.target.value })}
                    placeholder="e.g., 9:00 AM - 10:00 PM"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddingLocation(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddLocation}>Add Location</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Locations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Across all categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.verified}</div>
            <p className="text-xs text-muted-foreground">Admin verified locations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.categories}</div>
            <p className="text-xs text-muted-foreground">Different location types</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgRating}</div>
            <p className="text-xs text-muted-foreground">Overall quality score</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Locations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="restaurant">Restaurant</SelectItem>
                <SelectItem value="attraction">Attraction</SelectItem>
                <SelectItem value="transport">Transport</SelectItem>
                <SelectItem value="shopping">Shopping</SelectItem>
                <SelectItem value="hospital">Hospital</SelectItem>
                <SelectItem value="school">School</SelectItem>
                <SelectItem value="park">Park</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Locations List */}
      <div className="space-y-4">
        {filteredLocations.map((location) => (
          <Card key={location.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg">{location.name}</CardTitle>
                      {location.isVerified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{location.description}</CardDescription>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{location.address}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{location.rating}</span>
                      </div>
                      {location.openingHours && (
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{location.openingHours}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <div className="flex space-x-2">
                    <Badge className={categoryColors[location.category]}>{location.category}</Badge>
                  </div>
                  <div className="flex space-x-2">
                    {!location.isVerified && (
                      <Button size="sm" variant="outline" onClick={() => handleVerifyLocation(location.id)}>
                        Verify
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDeleteLocation(location.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {filteredLocations.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No locations found</h3>
            <p className="text-muted-foreground text-center">
              No locations match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
