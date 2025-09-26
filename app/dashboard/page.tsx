"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { DynamicDashboard } from "@/components/dynamic-dashboard"
import { useRealTime } from "@/components/real-time-provider"
import { useWeatherData } from "@/hooks/use-api"
import { config } from "@/lib/config"
import {
  MapPin,
  Clock,
  Thermometer,
  Cloud,
  NavigationIcon,
  MessageCircle,
  TrendingUp,
  Calendar,
  Users,
  Zap,
} from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const { events, isConnected } = useRealTime()
  const { data: weatherData } = useWeatherData({
    lat: config.maps.defaultLocation.lat,
    lng: config.maps.defaultLocation.lng,
  })

  useEffect(() => {
    // Redirect to user-specific dashboard
    const currentUserId = localStorage.getItem('currentUserId')
    console.log('Dashboard redirect check:', { currentUserId })
    
    if (currentUserId) {
      console.log('Redirecting to:', `/dashboard/${currentUserId}`)
      router.replace(`/dashboard/${currentUserId}`)
      return
    }
    
    // If no user ID found, redirect to signin
    console.log('No user ID found, redirecting to signin')
    router.replace('/auth/signin')
  }, [router])

  const activeEvents = events.filter((e) => e.status === "active").length
  const currentTemp = weatherData?.current?.temperature || 28
  const weatherCondition = weatherData?.current?.condition || "Partly Cloudy"

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 font-[var(--font-lucky)]">Welcome back, Captain!</h1>
          <p className="text-xl text-muted-foreground">Ready for your next Mumbai adventure?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Location</CardTitle>
              <MapPin className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{config.maps.defaultLocation.city}</div>
              <p className="text-xs text-muted-foreground">{config.maps.defaultLocation.country}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weather</CardTitle>
              <Thermometer className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentTemp}°C</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <Cloud className="h-3 w-3 mr-1" />
                {weatherCondition}
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-destructive/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Events</CardTitle>
              <NavigationIcon className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeEvents}</div>
              <p className="text-xs text-muted-foreground">{isConnected ? "Live updates" : "Cached data"}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-chart-4/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Connection</CardTitle>
              <TrendingUp className="h-4 w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isConnected ? "Live" : "Offline"}</div>
              <p className="text-xs text-muted-foreground">Real-time status</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <DynamicDashboard />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Crew Status */}
            <Card className="border-2 border-accent/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-accent" />
                  <span>Your AI Crew</span>
                </CardTitle>
                <CardDescription>Straw Hat Pirates ready to assist</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-yellow-500"}`}></div>
                    <span className="text-sm">Luffy - Captain</span>
                  </div>
                  <Badge variant={isConnected ? "secondary" : "outline"}>{isConnected ? "Online" : "Standby"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-yellow-500"}`}></div>
                    <span className="text-sm">Nami - Navigator</span>
                  </div>
                  <Badge variant={isConnected ? "secondary" : "outline"}>{isConnected ? "Online" : "Standby"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-yellow-500"}`}></div>
                    <span className="text-sm">Sanji - Chef</span>
                  </div>
                  <Badge variant={isConnected ? "secondary" : "outline"}>{isConnected ? "Online" : "Standby"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Robin - Archaeologist</span>
                  </div>
                  <Badge variant="outline">Busy</Badge>
                </div>
                <Button className="w-full mt-4 bg-transparent" variant="outline">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat with Crew
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {events.slice(0, 3).map((event, index) => (
                  <div key={event.id} className="flex items-start space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        event.severity === "critical"
                          ? "bg-red-500"
                          : event.severity === "high"
                            ? "bg-orange-500"
                            : "bg-blue-500"
                      }`}
                    ></div>
                    <div>
                      <p className="text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.location.address}</p>
                    </div>
                  </div>
                ))}
                {events.length === 0 && (
                  <div className="text-center py-4 text-muted-foreground">
                    <p className="text-sm">No recent activity</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-2 border-chart-4/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-chart-4" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <NavigationIcon className="mr-2 h-4 w-4" />
                  Plan Route
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Find Events
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Discover Places
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
