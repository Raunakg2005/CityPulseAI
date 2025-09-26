"use client"

import React from "react"

interface WebSocketMessage {
  type: "event_update" | "location_update" | "traffic_update" | "weather_alert" | "system_alert"
  data: any
  timestamp: string
}

interface WebSocketCallbacks {
  onEventUpdate?: (event: any) => void
  onLocationUpdate?: (location: any) => void
  onTrafficUpdate?: (traffic: any) => void
  onWeatherAlert?: (alert: any) => void
  onSystemAlert?: (alert: any) => void
  onConnect?: () => void
  onDisconnect?: () => void
  onError?: (error: Event) => void
}

class WebSocketClient {
  private ws: WebSocket | null = null
  private callbacks: WebSocketCallbacks = {}
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000
  private url: string
  private isDisabled: boolean

  constructor() {
    this.url = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:5000/ws"
    this.isDisabled = this.url === 'disabled'
  }

  connect(callbacks: WebSocketCallbacks = {}) {
    this.callbacks = callbacks

    // If WebSocket is disabled, just call onConnect to prevent infinite loading
    if (this.isDisabled) {
      console.log("[v0] WebSocket disabled, using mock mode")
      this.callbacks.onConnect?.()
      return
    }

    try {
      this.ws = new WebSocket(this.url)

      this.ws.onopen = () => {
        console.log("[v0] WebSocket connected")
        this.reconnectAttempts = 0
        this.callbacks.onConnect?.()
      }

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data)
          this.handleMessage(message)
        } catch (error) {
          console.error("[v0] Failed to parse WebSocket message:", error)
        }
      }

      this.ws.onclose = () => {
        console.log("[v0] WebSocket disconnected")
        this.callbacks.onDisconnect?.()
        this.attemptReconnect()
      }

      this.ws.onerror = (error) => {
        console.error("[v0] WebSocket error:", error)
        this.callbacks.onError?.(error)
      }
    } catch (error) {
      console.error("[v0] Failed to create WebSocket connection:", error)
      this.attemptReconnect()
    }
  }

  private handleMessage(message: WebSocketMessage) {
    console.log("[v0] WebSocket message received:", message.type)

    switch (message.type) {
      case "event_update":
        this.callbacks.onEventUpdate?.(message.data)
        break
      case "location_update":
        this.callbacks.onLocationUpdate?.(message.data)
        break
      case "traffic_update":
        this.callbacks.onTrafficUpdate?.(message.data)
        break
      case "weather_alert":
        this.callbacks.onWeatherAlert?.(message.data)
        break
      case "system_alert":
        this.callbacks.onSystemAlert?.(message.data)
        break
      default:
        console.warn("[v0] Unknown WebSocket message type:", message.type)
    }
  }

  private attemptReconnect() {
    // Don't attempt reconnection if disabled
    if (this.isDisabled) {
      return
    }

    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)

      console.log(
        `[v0] Attempting to reconnect WebSocket in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`,
      )

      setTimeout(() => {
        this.connect(this.callbacks)
      }, delay)
    } else {
      console.error("[v0] Max WebSocket reconnection attempts reached")
    }
  }

  send(message: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message))
    } else {
      console.warn("[v0] WebSocket not connected, cannot send message")
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  isConnected(): boolean {
    return this.isDisabled || this.ws?.readyState === WebSocket.OPEN
  }
}

// Create singleton instance
export const wsClient = new WebSocketClient()

// React hook for WebSocket
export function useWebSocket(callbacks: WebSocketCallbacks) {
  const [isConnected, setIsConnected] = React.useState(false)

  React.useEffect(() => {
    const enhancedCallbacks = {
      ...callbacks,
      onConnect: () => {
        setIsConnected(true)
        callbacks.onConnect?.()
      },
      onDisconnect: () => {
        setIsConnected(false)
        callbacks.onDisconnect?.()
      },
    }

    wsClient.connect(enhancedCallbacks)

    return () => {
      wsClient.disconnect()
      setIsConnected(false)
    }
  }, [])

  return {
    isConnected,
    send: wsClient.send.bind(wsClient),
    disconnect: wsClient.disconnect.bind(wsClient),
  }
}
