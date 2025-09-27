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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AlertTriangle, Calendar, MapPin, Clock, Users, Zap, Car, Utensils, Droplets, Music } from "lucide-react"

interface CityEvent {
  id: string
  title: string
  description: string
  type: "traffic" | "event" | "emergency" | "food" | "utility" | "entertainment"
  location: {
    lat: number
    lng: number
    address: string
  }
  severity: "low" | "medium" | "high" | "critical"
  startTime: string
  endTime?: string
  status: "active" | "resolved" | "scheduled"
  affectedRadius: number // in meters
  tags: string[]
  reportedBy: string
  verificationStatus: "pending" | "verified" | "false"
}

const eventTypeIcons = {
  traffic: Car,
  event: Calendar,
  emergency: AlertTriangle,
  food: Utensils,
  utility: Droplets,
  entertainment: Music,
}

const eventTypeColors = {
  traffic: "bg-orange-100 text-orange-800 border-orange-200",
  event: "bg-blue-100 text-blue-800 border-blue-200",
  emergency: "bg-red-100 text-red-800 border-red-200",
  food: "bg-green-100 text-green-800 border-green-200",
  utility: "bg-purple-100 text-purple-800 border-purple-200",
  entertainment: "bg-pink-100 text-pink-800 border-pink-200",
}

const severityColors = {
  low: "bg-gray-100 text-gray-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
}

export default function EventsAdminPage() {
  const [events, setEvents] = useState<CityEvent[]>([])
  const [filteredEvents, setFilteredEvents] = useState<CityEvent[]>([])
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddingEvent, setIsAddingEvent] = useState(false)
  const [newEvent, setNewEvent] = useState<Partial<CityEvent>>({
    type: "traffic",
    severity: "medium",
    status: "active",
    verificationStatus: "pending",
  })

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockEvents: CityEvent[] = [
      {
        id: "1",
        title: "Traffic Jam on Western Express Highway",
        description: "Heavy traffic due to vehicle breakdown near Bandra",
        type: "traffic",
        location: { lat: 19.0596, lng: 72.8295, address: "Western Express Highway, Bandra" },
        severity: "high",
        startTime: new Date().toISOString(),
        status: "active",
        affectedRadius: 2000,
        tags: ["highway", "breakdown", "bandra"],
        reportedBy: "Traffic Control",
        verificationStatus: "verified",
      },
      {
        id: "2",
        title: "Food Truck Festival at Juhu Beach",
        description: "Weekend food truck festival with 20+ vendors",
        type: "food",
        location: { lat: 19.099, lng: 72.8258, address: "Juhu Beach, Mumbai" },
        severity: "low",
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: "active",
        affectedRadius: 500,
        tags: ["festival", "food", "weekend"],
        reportedBy: "Event Organizer",
        verificationStatus: "verified",
      },
      {
        id: "3",
        title: "Water Supply Disruption in Andheri",
        description: "Scheduled maintenance causing water cut from 10 AM to 6 PM",
        type: "utility",
        location: { lat: 19.1136, lng: 72.8697, address: "Andheri West, Mumbai" },
        severity: "medium",
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
        status: "active",
        affectedRadius: 1500,
        tags: ["water", "maintenance", "scheduled"],
        reportedBy: "BMC",
        verificationStatus: "verified",
      },
    ]
    setEvents(mockEvents)
    setFilteredEvents(mockEvents)
  }, [])

  // Filter events based on type, status, and search
  useEffect(() => {
    let filtered = events

    if (selectedType !== "all") {
      filtered = filtered.filter((event) => event.type === selectedType)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((event) => event.status === selectedStatus)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.address.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    setFilteredEvents(filtered)
  }, [events, selectedType, selectedStatus, searchQuery])

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.description && newEvent.location) {
      const event: CityEvent = {
        id: Date.now().toString(),
        title: newEvent.title,
        description: newEvent.description,
        type: newEvent.type as CityEvent["type"],
        location: newEvent.location,
        severity: newEvent.severity as CityEvent["severity"],
        startTime: new Date().toISOString(),
        endTime: newEvent.endTime,
        status: newEvent.status as CityEvent["status"],
        affectedRadius: newEvent.affectedRadius || 1000,
        tags: newEvent.tags || [],
        reportedBy: "Admin",
        verificationStatus: newEvent.verificationStatus as CityEvent["verificationStatus"],
      }
      setEvents([...events, event])
      setNewEvent({
        type: "traffic",
        severity: "medium",
        status: "active",
        verificationStatus: "pending",
      })
      setIsAddingEvent(false)
    }
  }

  const handleVerifyEvent = (eventId: string) => {
    setEvents(
      events.map((event) => (event.id === eventId ? { ...event, verificationStatus: "verified" as const } : event)),
    )
  }

  const handleResolveEvent = (eventId: string) => {
    setEvents(
      events.map((event) =>
        event.id === eventId ? { ...event, status: "resolved" as const, endTime: new Date().toISOString() } : event,
      ),
    )
  }

  const getEventStats = () => {
    const active = events.filter((e) => e.status === "active").length
    const critical = events.filter((e) => e.severity === "critical").length
    const pending = events.filter((e) => e.verificationStatus === "pending").length
    return { active, critical, pending }
  }

  const stats = getEventStats()

  return (
    <>
      <AdminNavigation />
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              Event Management
            </h1>
            <p className="text-sm text-muted-foreground">Monitor and manage live city updates, traffic, events, and emergencies</p>
          </div>
          <Dialog open={isAddingEvent} onOpenChange={setIsAddingEvent}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg">
                <Zap className="mr-2 h-4 w-4" />
                Add Event
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New City Event</DialogTitle>
              <DialogDescription>Create a new real-time event or update for the city</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    value={newEvent.title || ""}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    placeholder="Brief descriptive title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Event Type</Label>
                  <Select
                    value={newEvent.type}
                    onValueChange={(value) => setNewEvent({ ...newEvent, type: value as CityEvent["type"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="traffic">Traffic</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="food">Food & Dining</SelectItem>
                      <SelectItem value="utility">Utility</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newEvent.description || ""}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  placeholder="Detailed description of the event"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity</Label>
                  <Select
                    value={newEvent.severity}
                    onValueChange={(value) => setNewEvent({ ...newEvent, severity: value as CityEvent["severity"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="radius">Affected Radius (meters)</Label>
                  <Input
                    id="radius"
                    type="number"
                    value={newEvent.affectedRadius || 1000}
                    onChange={(e) => setNewEvent({ ...newEvent, affectedRadius: Number.parseInt(e.target.value) })}
                    placeholder="1000"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Location Address</Label>
                <Input
                  id="address"
                  value={newEvent.location?.address || ""}
                  onChange={(e) =>
                    setNewEvent({
                      ...newEvent,
                      location: { ...newEvent.location, address: e.target.value, lat: 19.076, lng: 72.8777 },
                    })
                  }
                  placeholder="Full address in Mumbai"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddingEvent(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddEvent}>Add Event</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Events</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">Currently happening in the city</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Events</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
            <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Awaiting verification</p>
          </CardContent>
        </Card>
      </div>

        {/* Filters */}
        <Card className="border-2 border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Filter Events
            </CardTitle>
            <CardDescription>Search and filter city events by type, status, and location</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search events, locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <SelectValue placeholder="Event Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="traffic">Traffic</SelectItem>
                    <SelectItem value="event">Events</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="food">Food & Dining</SelectItem>
                    <SelectItem value="utility">Utilities</SelectItem>
                    <SelectItem value="entertainment">Entertainment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full sm:w-[120px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Events List */}
        <div className="space-y-4">
          {filteredEvents.map((event) => {
            const IconComponent = eventTypeIcons[event.type]
            return (
              <Card key={event.id} className="hover:shadow-md transition-shadow border-2 border-border/40">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className={`p-2 rounded-lg ${eventTypeColors[event.type]} flex-shrink-0`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="space-y-2 flex-1 min-w-0">
                        <CardTitle className="text-base sm:text-lg leading-tight">{event.title}</CardTitle>
                        <CardDescription className="text-sm">{event.description}</CardDescription>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{event.location.address}</span>
                          </div>
                          <span className="hidden sm:inline">•</span>
                          <div className="flex items-center space-x-1">
                            <Users className="h-3 w-3 flex-shrink-0" />
                            <span>{event.affectedRadius}m radius</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start lg:items-end space-y-3 flex-shrink-0">
                      <div className="flex flex-wrap gap-1">
                        <Badge className={`${severityColors[event.severity]} text-xs`}>{event.severity}</Badge>
                        <Badge variant={event.status === "active" ? "default" : "secondary"} className="text-xs">{event.status}</Badge>
                        <Badge variant={event.verificationStatus === "verified" ? "default" : "outline"} className="text-xs">
                          {event.verificationStatus}
                        </Badge>
                      </div>
                      <div className="flex flex-row gap-2">
                        {event.verificationStatus === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => handleVerifyEvent(event.id)} className="text-xs px-2 py-1">
                            Verify
                          </Button>
                        )}
                        {event.status === "active" && (
                          <Button size="sm" variant="outline" onClick={() => handleResolveEvent(event.id)} className="text-xs px-2 py-1">
                            Resolve
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
      </div>

      {filteredEvents.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Zap className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No events found</h3>
            <p className="text-muted-foreground text-center">
              No events match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
      </div>
    </>
  )
}
