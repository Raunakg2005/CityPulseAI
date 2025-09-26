"use client"

import { useState, useEffect, useCallback } from "react"
import { useWebSocket } from "./use-websocket"

interface TrafficAlert {
  id: string
  type: "traffic" | "accident" | "construction" | "event"
  title: string
  description: string
  location: {
    lat: number
    lng: number
    address: string
  }
  severity: "low" | "medium" | "high"
  timestamp: string
  source: string
}

interface TransportUpdate {
  id: string
  type: "metro" | "bus" | "train"
  line: string
  status: "on_time" | "delayed" | "cancelled"
  delay?: number
  location?: {
    lat: number
    lng: number
  }
  timestamp: string
}

interface WeatherData {
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  visibility: number
  alerts?: string[]
  timestamp: string
}

export function useRealTimeData() {
  const [alerts, setAlerts] = useState<TrafficAlert[]>([])
  const [transportUpdates, setTransportUpdates] = useState<TransportUpdate[]>([])
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleWebSocketMessage = useCallback((message: any) => {
    switch (message.type) {
      case "traffic_alert":
        setAlerts((prev) => {
          const existing = prev.find((alert) => alert.id === message.data.id)
          if (existing) {
            return prev.map((alert) => (alert.id === message.data.id ? message.data : alert))
          }
          return [message.data, ...prev.slice(0, 9)] // Keep last 10 alerts
        })
        break

      case "transport_update":
        setTransportUpdates((prev) => {
          const existing = prev.find((update) => update.id === message.data.id)
          if (existing) {
            return prev.map((update) => (update.id === message.data.id ? message.data : update))
          }
          return [message.data, ...prev.slice(0, 19)] // Keep last 20 updates
        })
        break

      case "weather_update":
        setWeather(message.data)
        break

      default:
        console.log("Unknown message type:", message.type)
    }
  }, [])

  const { isConnected, connectionStatus } = useWebSocket(process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws", {
    onMessage: handleWebSocketMessage,
    onConnect: () => {
      console.log("Connected to real-time data stream")
      setIsLoading(false)
    },
    onDisconnect: () => {
      console.log("Disconnected from real-time data stream")
    },
    onError: (error) => {
      console.error("WebSocket error:", error)
      setIsLoading(false)
    },
  })

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Fetch initial alerts
        const alertsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/alerts`)
        if (alertsResponse.ok) {
          const alertsData = await alertsResponse.json()
          setAlerts(alertsData)
        }

        // Fetch initial transport updates
        const transportResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/transport`)
        if (transportResponse.ok) {
          const transportData = await transportResponse.json()
          setTransportUpdates(transportData)
        }

        // Fetch initial weather
        const weatherResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/weather`)
        if (weatherResponse.ok) {
          const weatherData = await weatherResponse.json()
          setWeather(weatherData)
        }
      } catch (error) {
        console.error("Failed to fetch initial data:", error)
        // Use mock data as fallback
        setAlerts(getMockAlerts())
        setTransportUpdates(getMockTransportUpdates())
        setWeather(getMockWeather())
      } finally {
        setIsLoading(false)
      }
    }

    fetchInitialData()
  }, [])

  return {
    alerts,
    transportUpdates,
    weather,
    isLoading,
    isConnected,
    connectionStatus,
  }
}

// Mock data for development
function getMockAlerts(): TrafficAlert[] {
  return [
    {
      id: "1",
      type: "traffic",
      title: "Heavy Traffic on Marine Drive",
      description: "Slow moving traffic due to ongoing construction work",
      location: {
        lat: 18.9435,
        lng: 72.8234,
        address: "Marine Drive, Mumbai",
      },
      severity: "medium",
      timestamp: new Date().toISOString(),
      source: "Mumbai Traffic Police",
    },
    {
      id: "2",
      type: "event",
      title: "Festival Procession",
      description: "Road closure expected from 6 PM to 10 PM",
      location: {
        lat: 18.9067,
        lng: 72.8147,
        address: "Colaba Causeway, Mumbai",
      },
      severity: "high",
      timestamp: new Date().toISOString(),
      source: "BMC Alerts",
    },
  ]
}

function getMockTransportUpdates(): TransportUpdate[] {
  return [
    {
      id: "1",
      type: "metro",
      line: "Blue Line",
      status: "delayed",
      delay: 5,
      timestamp: new Date().toISOString(),
    },
    {
      id: "2",
      type: "bus",
      line: "Route 123",
      status: "on_time",
      location: {
        lat: 19.076,
        lng: 72.8777,
      },
      timestamp: new Date().toISOString(),
    },
  ]
}

function getMockWeather(): WeatherData {
  return {
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 75,
    windSpeed: 12,
    visibility: 8,
    alerts: ["High humidity expected"],
    timestamp: new Date().toISOString(),
  }
}
