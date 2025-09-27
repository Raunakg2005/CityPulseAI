"use client"

import { cn } from "@/lib/utils"

import { useRealTime } from "./real-time-provider"
import { TrafficDashboard } from "./traffic-dashboard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, MapPin, AlertTriangle, Clock, Wifi, WifiOff, TrendingUp, Zap } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export function DynamicDashboard() {
  const { events, locations, systemHealth, isConnected, lastUpdate } = useRealTime()

  // Calculate real-time statistics
  const activeEvents = events.filter((e) => e.status === "active").length
  const criticalEvents = events.filter((e) => e.severity === "critical").length
  const verifiedLocations = locations.filter((l) => l.isVerified).length
  const totalLocations = locations.length

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Card
        className={cn(
          "border-l-4",
          isConnected ? "border-l-green-500 bg-green-50/50" : "border-l-red-500 bg-red-50/50",
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {isConnected ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-red-600" />}
              <CardTitle className="text-sm">{isConnected ? "Real-time Connected" : "Connection Lost"}</CardTitle>
            </div>
            {lastUpdate && (
              <Badge variant="outline" className="text-xs">
                Updated {formatDistanceToNow(lastUpdate, { addSuffix: true })}
              </Badge>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Real-time Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Events</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeEvents}</div>
            <p className="text-xs text-muted-foreground">
              {criticalEvents > 0 && <span className="text-red-600 font-medium">{criticalEvents} critical</span>}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Locations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLocations}</div>
            <p className="text-xs text-muted-foreground">{verifiedLocations} verified</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {systemHealth?.status === "healthy" ? "100%" : systemHealth?.status === "degraded" ? "75%" : "0%"}
            </div>
            <p className="text-xs text-muted-foreground">{systemHealth?.status || "Unknown"}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Updates</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isConnected ? "Live" : "Cached"}</div>
            <p className="text-xs text-muted-foreground">
              {lastUpdate ? formatDistanceToNow(lastUpdate, { addSuffix: true }) : "No updates"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span>Recent Events</span>
          </CardTitle>
          <CardDescription>Live updates from across the city</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {events.slice(0, 5).map((event) => (
              <div key={event.id} className="flex items-start justify-between p-3 rounded-lg border">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium">{event.title}</h4>
                    <Badge variant={event.severity === "critical" ? "destructive" : "secondary"} className="text-xs">
                      {event.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{event.description}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{event.location.address}</span>
                    <Clock className="h-3 w-3 ml-2" />
                    <span>{formatDistanceToNow(new Date(event.startTime), { addSuffix: true })}</span>
                  </div>
                </div>
                <Badge variant={event.status === "active" ? "default" : "secondary"}>{event.status}</Badge>
              </div>
            ))}
            {events.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No events currently active</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* TomTom Traffic Data */}
      <TrafficDashboard />
    </div>
  )
}
