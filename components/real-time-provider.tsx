"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useWebSocket } from "@/lib/websocket"
import { useEvents, useLocations, useSystemHealth } from "@/hooks/use-api"
import { logger } from "@/lib/logger"

interface RealTimeContextType {
  events: any[]
  locations: any[]
  systemHealth: any
  isConnected: boolean
  lastUpdate: Date | null
  notifications: Array<{
    id: string
    type: "info" | "warning" | "error" | "success"
    title: string
    message: string
    timestamp: Date
  }>
  addNotification: (notification: Omit<RealTimeContextType["notifications"][0], "id" | "timestamp">) => void
  clearNotification: (id: string) => void
}

const RealTimeContext = createContext<RealTimeContextType | undefined>(undefined)

export function RealTimeProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<RealTimeContextType["notifications"]>([])
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  // Fetch initial data
  const { data: events = [], mutate: mutateEvents } = useEvents()
  const { data: locations = [], mutate: mutateLocations } = useLocations()
  const { data: systemHealth, mutate: mutateSystemHealth } = useSystemHealth()

  // WebSocket connection for real-time updates
  const { isConnected } = useWebSocket({
    onConnect: () => {
      logger.websocket("Connected to real-time updates")
      addNotification({
        type: "success",
        title: "Connected",
        message: "Real-time updates are now active",
      })
    },
    onDisconnect: () => {
      logger.websocket("Disconnected from real-time updates")
      addNotification({
        type: "warning",
        title: "Disconnected",
        message: "Real-time updates are temporarily unavailable",
      })
    },
    onEventUpdate: (eventData) => {
      logger.websocket("Event update received", eventData)
      mutateEvents() // Refresh events data
      setLastUpdate(new Date())

      // Show notification for critical events
      if (eventData.severity === "critical") {
        addNotification({
          type: "error",
          title: "Critical Event",
          message: `${eventData.title} - ${eventData.location.address}`,
        })
      }
    },
    onLocationUpdate: (locationData) => {
      logger.websocket("Location update received", locationData)
      mutateLocations() // Refresh locations data
      setLastUpdate(new Date())
    },
    onTrafficUpdate: (trafficData) => {
      logger.websocket("Traffic update received", trafficData)
      setLastUpdate(new Date())

      // Show notification for severe traffic
      if (trafficData.congestionLevel === "severe") {
        addNotification({
          type: "warning",
          title: "Severe Traffic",
          message: `Heavy congestion detected on ${trafficData.roadName}`,
        })
      }
    },
    onWeatherAlert: (alertData) => {
      logger.websocket("Weather alert received", alertData)
      addNotification({
        type: alertData.severity === "severe" ? "error" : "warning",
        title: "Weather Alert",
        message: alertData.description,
      })
    },
    onSystemAlert: (alertData) => {
      logger.websocket("System alert received", alertData)
      mutateSystemHealth() // Refresh system health
      addNotification({
        type: "error",
        title: "System Alert",
        message: alertData.message,
      })
    },
    onError: (error) => {
      logger.error("WebSocket error", error)
      addNotification({
        type: "error",
        title: "Connection Error",
        message: "Failed to connect to real-time updates",
      })
    },
  })

  const addNotification = (notification: Omit<RealTimeContextType["notifications"][0], "id" | "timestamp">) => {
    const newNotification = {
      ...notification,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    }

    setNotifications((prev) => [newNotification, ...prev.slice(0, 9)]) // Keep only 10 most recent

    // Auto-remove non-error notifications after 5 seconds
    if (notification.type !== "error") {
      setTimeout(() => {
        clearNotification(newNotification.id)
      }, 5000)
    }
  }

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  // Auto-refresh data every 5 minutes as fallback
  useEffect(() => {
    const interval = setInterval(
      () => {
        if (!isConnected) {
          logger.info("Auto-refreshing data (WebSocket disconnected)")
          mutateEvents()
          mutateLocations()
          mutateSystemHealth()
        }
      },
      5 * 60 * 1000,
    )

    return () => clearInterval(interval)
  }, [isConnected, mutateEvents, mutateLocations, mutateSystemHealth])

  const value: RealTimeContextType = {
    events,
    locations,
    systemHealth,
    isConnected,
    lastUpdate,
    notifications,
    addNotification,
    clearNotification,
  }

  return <RealTimeContext.Provider value={value}>{children}</RealTimeContext.Provider>
}

export function useRealTime() {
  const context = useContext(RealTimeContext)
  if (context === undefined) {
    throw new Error("useRealTime must be used within a RealTimeProvider")
  }
  return context
}
