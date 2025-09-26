interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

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
  affectedRadius: number
  tags: string[]
  reportedBy: string
  verificationStatus: "pending" | "verified" | "false"
}

interface Location {
  id: string
  name: string
  description: string
  category: string
  coordinates: { lat: number; lng: number }
  address: string
  rating: number
  isVerified: boolean
  openingHours?: string
  contactInfo?: string
  tags: string[]
}

interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin"
  createdAt: string
  lastActive: string
  preferences: {
    notifications: boolean
    location: string
    interests: string[]
  }
}

interface ChatMessage {
  id: string
  userId: string
  message: string
  response: string
  agent: string
  timestamp: string
  context?: any
}

class ApiClient {
  private baseUrl: string
  private apiKey?: string
  private isDisabled: boolean

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
    this.apiKey = process.env.NEXT_PUBLIC_API_KEY
    this.isDisabled = this.baseUrl === 'disabled' || this.baseUrl === 'disabled/api'
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    // Return mock data if API is disabled
    if (this.isDisabled) {
      console.log(`[API] Mock response for ${endpoint}`)
      return {
        success: true,
        data: this.getMockData<T>(endpoint),
        message: "Using mock data (backend disabled)",
      }
    }

    const url = `${this.baseUrl}${endpoint}`

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    }

    if (this.apiKey) {
      headers["Authorization"] = `Bearer ${this.apiKey}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: data.error || `HTTP ${response.status}: ${response.statusText}`,
        }
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      }
    } catch (error) {
      console.error("API request failed:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
      }
    }
  }

  private getMockData<T>(endpoint: string): T {
    // Return appropriate mock data based on endpoint
    if (endpoint.includes('/events')) {
      return [] as T
    }
    if (endpoint.includes('/locations')) {
      return [] as T
    }
    if (endpoint.includes('/health')) {
      return {
        status: 'healthy',
        services: {
          api: { status: 'running' },
          database: { status: 'mock' },
          websocket: { status: 'disabled' }
        },
        uptime: 100,
        version: '1.0.0'
      } as T
    }
    if (endpoint.includes('/users')) {
      return [] as T
    }
    return {} as T
  }

  // Events API
  async getEvents(filters?: {
    type?: string
    status?: string
    severity?: string
    location?: { lat: number; lng: number; radius: number }
  }): Promise<ApiResponse<CityEvent[]>> {
    const params = new URLSearchParams()
    if (filters?.type) params.append("type", filters.type)
    if (filters?.status) params.append("status", filters.status)
    if (filters?.severity) params.append("severity", filters.severity)
    if (filters?.location) {
      params.append("lat", filters.location.lat.toString())
      params.append("lng", filters.location.lng.toString())
      params.append("radius", filters.location.radius.toString())
    }

    return this.request<CityEvent[]>(`/events?${params.toString()}`)
  }

  async createEvent(event: Omit<CityEvent, "id">): Promise<ApiResponse<CityEvent>> {
    return this.request<CityEvent>("/events", {
      method: "POST",
      body: JSON.stringify(event),
    })
  }

  async updateEvent(id: string, updates: Partial<CityEvent>): Promise<ApiResponse<CityEvent>> {
    return this.request<CityEvent>(`/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    })
  }

  async deleteEvent(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/events/${id}`, {
      method: "DELETE",
    })
  }

  async verifyEvent(id: string): Promise<ApiResponse<CityEvent>> {
    return this.request<CityEvent>(`/events/${id}/verify`, {
      method: "POST",
    })
  }

  // Locations API
  async getLocations(filters?: {
    category?: string
    verified?: boolean
    search?: string
    bounds?: { north: number; south: number; east: number; west: number }
  }): Promise<ApiResponse<Location[]>> {
    const params = new URLSearchParams()
    if (filters?.category) params.append("category", filters.category)
    if (filters?.verified !== undefined) params.append("verified", filters.verified.toString())
    if (filters?.search) params.append("search", filters.search)
    if (filters?.bounds) {
      params.append("north", filters.bounds.north.toString())
      params.append("south", filters.bounds.south.toString())
      params.append("east", filters.bounds.east.toString())
      params.append("west", filters.bounds.west.toString())
    }

    return this.request<Location[]>(`/locations?${params.toString()}`)
  }

  async createLocation(location: Omit<Location, "id">): Promise<ApiResponse<Location>> {
    return this.request<Location>("/locations", {
      method: "POST",
      body: JSON.stringify(location),
    })
  }

  async updateLocation(id: string, updates: Partial<Location>): Promise<ApiResponse<Location>> {
    return this.request<Location>(`/locations/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    })
  }

  async deleteLocation(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/locations/${id}`, {
      method: "DELETE",
    })
  }

  // Users API
  async getUsers(filters?: {
    role?: string
    search?: string
    active?: boolean
  }): Promise<ApiResponse<User[]>> {
    const params = new URLSearchParams()
    if (filters?.role) params.append("role", filters.role)
    if (filters?.search) params.append("search", filters.search)
    if (filters?.active !== undefined) params.append("active", filters.active.toString())

    return this.request<User[]>(`/users?${params.toString()}`)
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    return this.request<User>(`/users/${id}`)
  }

  async updateUser(id: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    })
  }

  async deleteUser(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/users/${id}`, {
      method: "DELETE",
    })
  }

  // Chat API
  async sendMessage(
    message: string,
    userId: string,
    context?: any,
  ): Promise<
    ApiResponse<{
      response: string
      agent: string
      context?: any
    }>
  > {
    return this.request("/chat", {
      method: "POST",
      body: JSON.stringify({ message, userId, context }),
    })
  }

  async getChatHistory(userId: string, limit?: number): Promise<ApiResponse<ChatMessage[]>> {
    const params = new URLSearchParams()
    if (limit) params.append("limit", limit.toString())

    return this.request<ChatMessage[]>(`/chat/history/${userId}?${params.toString()}`)
  }

  // Analytics API
  async getAnalytics(timeRange: "24h" | "7d" | "30d" | "90d"): Promise<
    ApiResponse<{
      users: { total: number; active: number; new: number }
      events: { total: number; active: number; resolved: number }
      interactions: { total: number; byAgent: Record<string, number> }
      locations: { total: number; verified: number; byCategory: Record<string, number> }
    }>
  > {
    return this.request(`/analytics?range=${timeRange}`)
  }

  async getSystemHealth(): Promise<
    ApiResponse<{
      status: "healthy" | "degraded" | "down"
      services: Record<string, { status: string; latency?: number; error?: string }>
      uptime: number
      version: string
    }>
  > {
    return this.request("/health")
  }

  // Real-time data
  async getTrafficData(bounds: {
    north: number
    south: number
    east: number
    west: number
  }): Promise<
    ApiResponse<{
      segments: Array<{
        coordinates: Array<{ lat: number; lng: number }>
        speed: number
        congestionLevel: "low" | "medium" | "high" | "severe"
        incidents: Array<{ type: string; description: string; location: { lat: number; lng: number } }>
      }>
    }>
  > {
    return this.request("/traffic", {
      method: "POST",
      body: JSON.stringify({ bounds }),
    })
  }

  async getWeatherData(location: { lat: number; lng: number }): Promise<
    ApiResponse<{
      current: {
        temperature: number
        humidity: number
        windSpeed: number
        condition: string
        description: string
      }
      forecast: Array<{
        date: string
        high: number
        low: number
        condition: string
        precipitation: number
      }>
      alerts: Array<{
        type: string
        severity: string
        description: string
        startTime: string
        endTime: string
      }>
    }>
  > {
    return this.request("/weather", {
      method: "POST",
      body: JSON.stringify({ location }),
    })
  }

  // Search and directions
  async searchPlaces(
    query: string,
    location?: { lat: number; lng: number },
  ): Promise<
    ApiResponse<
      Array<{
        id: string
        name: string
        address: string
        coordinates: { lat: number; lng: number }
        category: string
        rating?: number
        photos?: string[]
        openingHours?: string
      }>
    >
  > {
    const body: any = { query }
    if (location) body.location = location

    return this.request("/search/places", {
      method: "POST",
      body: JSON.stringify(body),
    })
  }

  async getDirections(
    origin: { lat: number; lng: number },
    destination: { lat: number; lng: number },
    mode: "driving" | "walking" | "transit" | "bicycling" = "driving",
  ): Promise<
    ApiResponse<{
      routes: Array<{
        summary: string
        distance: { text: string; value: number }
        duration: { text: string; value: number }
        steps: Array<{
          instruction: string
          distance: { text: string; value: number }
          duration: { text: string; value: number }
          startLocation: { lat: number; lng: number }
          endLocation: { lat: number; lng: number }
          polyline: string
        }>
        polyline: string
      }>
    }>
  > {
    return this.request("/directions", {
      method: "POST",
      body: JSON.stringify({ origin, destination, mode }),
    })
  }
}

// Create singleton instance
export const apiClient = new ApiClient()

// Export types for use in components
export type { ApiResponse, CityEvent, Location, User, ChatMessage }
