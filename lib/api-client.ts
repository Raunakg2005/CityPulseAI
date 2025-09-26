// API Client for CityPulse FastAPI Backend

import type { ApiResponse, PaginatedResponse } from "@/types/api"

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
  }

  setToken(token: string) {
    this.token = token
    if (typeof window !== "undefined") {
      localStorage.setItem("citypulse_token", token)
    }
  }

  getToken(): string | null {
    if (this.token) return this.token
    if (typeof window !== "undefined") {
      return localStorage.getItem("citypulse_token")
    }
    return null
  }

  clearToken() {
    this.token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("citypulse_token")
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`
    const token = this.getToken()

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error("API request failed:", error)
      throw error
    }
  }

  // Authentication
  async login(email: string, password: string) {
    return this.request<{ user: any; token: string }>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async register(userData: any) {
    return this.request<{ user: any; token: string }>("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async getCurrentUser() {
    return this.request<any>("/api/v1/auth/me")
  }

  async logout() {
    return this.request<void>("/api/v1/auth/logout", { method: "POST" })
  }

  // Locations
  async searchLocations(params: any) {
    const queryString = new URLSearchParams(params).toString()
    return this.request<any[]>(`/api/v1/locations/search?${queryString}`)
  }

  async getLocation(id: string) {
    return this.request<any>(`/api/v1/locations/${id}`)
  }

  async getLocations(params: any = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request<PaginatedResponse<any>>(`/api/v1/locations?${queryString}`)
  }

  // Saved Places
  async getSavedPlaces(userId: string) {
    return this.request<any[]>(`/api/v1/users/${userId}/saved-places`)
  }

  async savePlace(userId: string, locationId: string, notes?: string) {
    return this.request<any>(`/api/v1/users/${userId}/saved-places`, {
      method: "POST",
      body: JSON.stringify({ locationId, notes }),
    })
  }

  async removeSavedPlace(userId: string, locationId: string) {
    return this.request<void>(`/api/v1/users/${userId}/saved-places/${locationId}`, {
      method: "DELETE",
    })
  }

  // Chat
  async sendChatMessage(message: string, crewMembers: string[], context?: any) {
    return this.request<any>("/api/v1/chat", {
      method: "POST",
      body: JSON.stringify({ message, crewMembers, context }),
    })
  }

  async getChatHistory(limit = 50) {
    return this.request<any[]>(`/api/v1/chat/history?limit=${limit}`)
  }

  // Real-time Data
  async getWeather(coordinates?: [number, number]) {
    const params = coordinates ? `?lat=${coordinates[0]}&lng=${coordinates[1]}` : ""
    return this.request<any>(`/api/v1/weather${params}`)
  }

  async getTransportStatus() {
    return this.request<any>("/api/v1/transport/status")
  }

  async getCityAlerts() {
    return this.request<any[]>("/api/v1/alerts")
  }

  // Routes
  async generateRoute(origin: [number, number], destination: [number, number], type = "fastest") {
    return this.request<any>("/api/v1/routes/generate", {
      method: "POST",
      body: JSON.stringify({ origin, destination, type }),
    })
  }
}

export const apiClient = new ApiClient()
