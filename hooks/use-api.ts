"use client"

import useSWR from "swr"
import { apiClient, type ApiResponse, type CityEvent, type Location, type User } from "@/lib/api"

// Generic hook for API calls with SWR
function useApi<T>(
  key: string | null,
  fetcher: () => Promise<ApiResponse<T>>,
  options?: {
    refreshInterval?: number
    revalidateOnFocus?: boolean
    revalidateOnReconnect?: boolean
  },
) {
  const { data, error, mutate, isLoading } = useSWR(
    key,
    async () => {
      const response = await fetcher()
      if (!response.success) {
        throw new Error(response.error || "API request failed")
      }
      return response.data
    },
    {
      refreshInterval: options?.refreshInterval,
      revalidateOnFocus: options?.revalidateOnFocus ?? true,
      revalidateOnReconnect: options?.revalidateOnReconnect ?? true,
    },
  )

  return {
    data,
    error,
    isLoading,
    mutate,
  }
}

// Events hooks
export function useEvents(filters?: {
  type?: string
  status?: string
  severity?: string
  location?: { lat: number; lng: number; radius: number }
}) {
  const key = filters ? `events-${JSON.stringify(filters)}` : "events"

  return useApi<CityEvent[]>(
    key,
    () => apiClient.getEvents(filters),
    { refreshInterval: 30000 }, // Refresh every 30 seconds for real-time updates
  )
}

export function useCreateEvent() {
  const { mutate } = useSWR("events")

  return async (event: Omit<CityEvent, "id">) => {
    const response = await apiClient.createEvent(event)
    if (response.success) {
      mutate() // Revalidate events list
    }
    return response
  }
}

export function useUpdateEvent() {
  const { mutate } = useSWR("events")

  return async (id: string, updates: Partial<CityEvent>) => {
    const response = await apiClient.updateEvent(id, updates)
    if (response.success) {
      mutate() // Revalidate events list
    }
    return response
  }
}

// Locations hooks
export function useLocations(filters?: {
  category?: string
  verified?: boolean
  search?: string
  bounds?: { north: number; south: number; east: number; west: number }
}) {
  const key = filters ? `locations-${JSON.stringify(filters)}` : "locations"

  return useApi<Location[]>(
    key,
    () => apiClient.getLocations(filters),
    { refreshInterval: 60000 }, // Refresh every minute
  )
}

export function useCreateLocation() {
  const { mutate } = useSWR("locations")

  return async (location: Omit<Location, "id">) => {
    const response = await apiClient.createLocation(location)
    if (response.success) {
      mutate() // Revalidate locations list
    }
    return response
  }
}

// Users hooks
export function useUsers(filters?: {
  role?: string
  search?: string
  active?: boolean
}) {
  const key = filters ? `users-${JSON.stringify(filters)}` : "users"

  return useApi<User[]>(key, () => apiClient.getUsers(filters))
}

export function useUser(id: string | null) {
  return useApi<User>(id ? `user-${id}` : null, () => apiClient.getUser(id!))
}

// Analytics hooks
export function useAnalytics(timeRange: "24h" | "7d" | "30d" | "90d" = "24h") {
  return useApi(
    `analytics-${timeRange}`,
    () => apiClient.getAnalytics(timeRange),
    { refreshInterval: 300000 }, // Refresh every 5 minutes
  )
}

export function useSystemHealth() {
  return useApi(
    "system-health",
    () => apiClient.getSystemHealth(),
    { refreshInterval: 30000 }, // Refresh every 30 seconds
  )
}

// Real-time data hooks
export function useTrafficData(
  bounds: {
    north: number
    south: number
    east: number
    west: number
  } | null,
) {
  return useApi(
    bounds ? `traffic-${JSON.stringify(bounds)}` : null,
    () => apiClient.getTrafficData(bounds!),
    { refreshInterval: 60000 }, // Refresh every minute
  )
}

export function useWeatherData(location: { lat: number; lng: number } | null) {
  return useApi(
    location ? `weather-${location.lat}-${location.lng}` : null,
    () => apiClient.getWeatherData(location!),
    { refreshInterval: 600000 }, // Refresh every 10 minutes
  )
}

// Search hooks
export function useSearchPlaces(query: string, location?: { lat: number; lng: number }) {
  const key = query ? `search-${query}-${location ? `${location.lat}-${location.lng}` : "no-location"}` : null

  return useApi(
    key,
    () => apiClient.searchPlaces(query, location),
    { revalidateOnFocus: false }, // Don't auto-refresh search results
  )
}

// Chat hook
export function useChatHistory(userId: string | null, limit?: number) {
  const key = userId ? `chat-history-${userId}${limit ? `-${limit}` : ""}` : null

  return useApi(key, () => apiClient.getChatHistory(userId!, limit))
}

export function useSendMessage() {
  const chatHistoryKey = (userId: string) => `chat-history-${userId}`
  const { mutate: mutateChatHistory } = useSWR(chatHistoryKey)

  return async (message: string, userId: string, context?: any) => {
    const response = await apiClient.sendMessage(message, userId, context)

    // Revalidate chat history after sending message
    if (response.success) {
      mutateChatHistory(chatHistoryKey(userId))
    }

    return response
  }
}
