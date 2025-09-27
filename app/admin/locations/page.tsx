"use client"

import { useState, useEffect } from "react"
import { AdminNavigation } from "@/components/admin-navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  MapPin, 
  Plus, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Trash2, 
  Edit, 
  Eye,
  MoreVertical,
  Building2,
  Phone,
  Globe,
  Users,
  TrendingUp
} from "lucide-react"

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
    <>
      <AdminNavigation />
      <div className="space-y-6 p-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            Location Management
          </h1>
          <p className="text-sm text-muted-foreground">Manage city locations, attractions, and points of interest</p>
        </div>
        <Dialog open={isAddingLocation} onOpenChange={setIsAddingLocation}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white shadow-lg">
              <Plus className="mr-2 h-4 w-4" />
              Add Location
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add New Location
              </DialogTitle>
              <DialogDescription>Add a new location to the CityPulse database with detailed information</DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[60vh] pr-4">
              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Location Name *</Label>
                    <Input
                      id="name"
                      value={newLocation.name || ""}
                      onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                      placeholder="Enter location name"
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-medium">Category *</Label>
                    <Select
                      value={newLocation.category}
                      onValueChange={(value) =>
                        setNewLocation({ ...newLocation, category: value as Location["category"] })
                      }
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">🍴 Restaurant</SelectItem>
                        <SelectItem value="attraction">🎭 Attraction</SelectItem>
                        <SelectItem value="transport">🚌 Transport</SelectItem>
                        <SelectItem value="shopping">🛍️ Shopping</SelectItem>
                        <SelectItem value="hospital">🏥 Hospital</SelectItem>
                        <SelectItem value="school">🏫 School</SelectItem>
                        <SelectItem value="park">🌳 Park</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">Description *</Label>
                  <Textarea
                    id="description"
                    value={newLocation.description || ""}
                    onChange={(e) => setNewLocation({ ...newLocation, description: e.target.value })}
                    placeholder="Describe the location, its features, and what makes it special..."
                    rows={3}
                    className="resize-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-medium">Full Address *</Label>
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
                    placeholder="Complete address with landmarks"
                    className="h-11"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rating" className="text-sm font-medium">Rating (1-5)</Label>
                    <Input
                      id="rating"
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={newLocation.rating || 4.0}
                      onChange={(e) => setNewLocation({ ...newLocation, rating: Number.parseFloat(e.target.value) })}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hours" className="text-sm font-medium">Opening Hours</Label>
                    <Input
                      id="hours"
                      value={newLocation.openingHours || ""}
                      onChange={(e) => setNewLocation({ ...newLocation, openingHours: e.target.value })}
                      placeholder="e.g., 9:00 AM - 10:00 PM"
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact" className="text-sm font-medium">Contact Information</Label>
                  <Input
                    id="contact"
                    value={newLocation.contactInfo || ""}
                    onChange={(e) => setNewLocation({ ...newLocation, contactInfo: e.target.value })}
                    placeholder="Phone number, website, or email"
                    className="h-11"
                  />
                </div>
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddingLocation(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddLocation}>Add Location</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Locations</CardTitle>
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <MapPin className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.total}</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Across all categories</p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/50 dark:to-green-900/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Verified</CardTitle>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Star className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{stats.verified}</div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">Admin verified locations</p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Categories</CardTitle>
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <Filter className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{stats.categories}</div>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Different location types</p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/50 dark:to-orange-900/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">Avg Rating</CardTitle>
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{stats.avgRating}</div>
            <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Overall quality score</p>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Filters */}
      <Card className="border-0 shadow-lg bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="w-5 h-5" />
            Filter & Search Locations
          </CardTitle>
          <CardDescription>Find and manage locations with advanced filtering</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, description, address, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11 border-2 focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px] h-11 border-2">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                    All Categories
                  </div>
                </SelectItem>
                <SelectItem value="restaurant">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    Restaurant
                  </div>
                </SelectItem>
                <SelectItem value="attraction">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    Attraction
                  </div>
                </SelectItem>
                <SelectItem value="transport">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Transport
                  </div>
                </SelectItem>
                <SelectItem value="shopping">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    Shopping
                  </div>
                </SelectItem>
                <SelectItem value="hospital">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    Hospital
                  </div>
                </SelectItem>
                <SelectItem value="school">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    School
                  </div>
                </SelectItem>
                <SelectItem value="park">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    Park
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          {(searchQuery || selectedCategory !== "all") && (
            <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
              <Filter className="w-4 h-4" />
              Showing {filteredLocations.length} of {locations.length} locations
              {searchQuery && <span> • Search: "{searchQuery}"</span>}
              {selectedCategory !== "all" && <span> • Category: {selectedCategory}</span>}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Enhanced Locations Grid */}
      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {filteredLocations.map((location) => (
          <Card key={location.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-900 overflow-hidden">
            {/* Card Header with Category Color */}
            <div className={`h-2 ${
              location.category === 'restaurant' ? 'bg-orange-500' :
              location.category === 'attraction' ? 'bg-purple-500' :
              location.category === 'transport' ? 'bg-blue-500' :
              location.category === 'shopping' ? 'bg-green-500' :
              location.category === 'hospital' ? 'bg-red-500' :
              location.category === 'school' ? 'bg-yellow-500' :
              'bg-emerald-500'
            }`}></div>
            
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className={`p-2 rounded-lg ${
                    location.category === 'restaurant' ? 'bg-orange-100 dark:bg-orange-900/30' :
                    location.category === 'attraction' ? 'bg-purple-100 dark:bg-purple-900/30' :
                    location.category === 'transport' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    location.category === 'shopping' ? 'bg-green-100 dark:bg-green-900/30' :
                    location.category === 'hospital' ? 'bg-red-100 dark:bg-red-900/30' :
                    location.category === 'school' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                    'bg-emerald-100 dark:bg-emerald-900/30'
                  } flex-shrink-0`}>
                    <MapPin className={`h-4 w-4 ${
                      location.category === 'restaurant' ? 'text-orange-600 dark:text-orange-400' :
                      location.category === 'attraction' ? 'text-purple-600 dark:text-purple-400' :
                      location.category === 'transport' ? 'text-blue-600 dark:text-blue-400' :
                      location.category === 'shopping' ? 'text-green-600 dark:text-green-400' :
                      location.category === 'hospital' ? 'text-red-600 dark:text-red-400' :
                      location.category === 'school' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-emerald-600 dark:text-emerald-400'
                    }`} />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <CardTitle className="text-lg font-semibold truncate">{location.name}</CardTitle>
                      {location.isVerified && (
                        <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 text-xs">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-sm line-clamp-2">{location.description}</CardDescription>
                  </div>
                </div>
                <Badge className={`${categoryColors[location.category]} text-xs flex-shrink-0`}>
                  {location.category}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="pt-0 space-y-4">
              {/* Location Details */}
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2 text-xs">{location.address}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-500" />
                    <span className="font-medium">{location.rating}</span>
                    <span className="text-muted-foreground">rating</span>
                  </div>
                  
                  {location.openingHours && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{location.openingHours}</span>
                    </div>
                  )}
                </div>

                {/* Contact Info */}
                {location.contactInfo && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-3 w-3" />
                    <span className="text-xs">{location.contactInfo}</span>
                  </div>
                )}

                {/* Tags */}
                {location.tags && location.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {location.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))}
                    {location.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs px-2 py-0.5">
                        +{location.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}
              </div>

              <Separator />

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  Added by {location.addedBy}
                </div>
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Eye className="h-3 w-3" />
                  </Button>
                  {!location.isVerified && (
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => handleVerifyLocation(location.id)}
                      className="h-8 px-2 text-xs text-green-600 hover:text-green-700 hover:bg-green-50"
                    >
                      Verify
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => handleDeleteLocation(location.id)}
                    className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredLocations.length === 0 && (
        <Card className="border-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-6">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No locations found</h3>
            <p className="text-muted-foreground text-center max-w-md">
              {searchQuery || selectedCategory !== "all" 
                ? "No locations match your current filters. Try adjusting your search criteria or browse all locations."
                : "Get started by adding your first location to the database."
              }
            </p>
            {(searchQuery || selectedCategory !== "all") && (
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                }}
              >
                Clear Filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
    </>
  )
}
