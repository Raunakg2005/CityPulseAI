// API Types for CityPulse FastAPI Backend Integration

export interface User {
  id: string
  email: string
  name: string
  adventureType?: "explorer" | "foodie" | "historian" | "photographer"
  favoriteCharacter?: "luffy" | "nami" | "sanji" | "robin" | "zoro" | "chopper" | "franky"
  bountyPoints: number
  createdAt: string
  updatedAt: string
}

export interface Location {
  id: string
  name: string
  type: string
  description: string
  address: string
  coordinates: [number, number]
  rating: number
  reviewCount: number
  images: string[]
  openingHours: Record<string, string>
  priceRange: string
  amenities: string[]
  crewInsights: {
    robin?: string
    sanji?: string
    nami?: string
    chopper?: string
    zoro?: string
    franky?: string
  }
  nearbyPlaces: NearbyPlace[]
}

export interface NearbyPlace {
  id: string
  name: string
  type: string
  distance: string
  rating: number
}

export interface SavedPlace {
  id: string
  userId: string
  locationId: string
  location: Location
  notes?: string
  savedAt: string
}

export interface ChatMessage {
  id: string
  content: string
  role: "user" | "assistant"
  crewMember?: string
  timestamp: string
  attachments?: MessageAttachment[]
  sources?: MessageSource[]
}

export interface MessageAttachment {
  type: "location" | "route" | "image"
  data: any
}

export interface MessageSource {
  title: string
  url: string
  snippet: string
}

export interface Route {
  id: string
  origin: [number, number]
  destination: [number, number]
  waypoints: [number, number][]
  distance: string
  duration: string
  type: "fastest" | "scenic" | "public_transport"
  instructions: RouteInstruction[]
}

export interface RouteInstruction {
  step: number
  instruction: string
  distance: string
  duration: string
  coordinates: [number, number]
}

export interface WeatherData {
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  icon: string
  alerts?: WeatherAlert[]
}

export interface WeatherAlert {
  type: "warning" | "watch" | "advisory"
  title: string
  description: string
  severity: "minor" | "moderate" | "severe" | "extreme"
}

export interface TransportStatus {
  metro: TransportLine[]
  bus: TransportLine[]
  train: TransportLine[]
}

export interface TransportLine {
  id: string
  name: string
  status: "normal" | "delayed" | "disrupted" | "suspended"
  delay?: string
  message?: string
}

export interface CityAlert {
  id: string
  type: "traffic" | "construction" | "event" | "emergency"
  title: string
  description: string
  location: string
  coordinates?: [number, number]
  severity: "low" | "medium" | "high" | "critical"
  startTime: string
  endTime?: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// API Request Types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
  adventureType?: string
  favoriteCharacter?: string
}

export interface LocationSearchRequest {
  query: string
  type?: string
  coordinates?: [number, number]
  radius?: number
  limit?: number
}

export interface ChatRequest {
  message: string
  crewMembers: string[]
  context?: {
    location?: string
    route?: string
    userPreferences?: Record<string, any>
  }
}

export interface SavePlaceRequest {
  locationId: string
  notes?: string
}
