"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Star,
  Trophy,
  Heart,
  Edit,
  Settings,
  Activity,
  Route,
  User,
} from "lucide-react"

type UserData = {
  _id: string
  name: string
  email: string
  role: string
  bio?: string
  location?: string
  avatar?: string
  stats: {
    totalAdventures: number
    placesVisited: number
    distanceTraveled: number
    aiInteractions: number
  }
  achievements: string[]
  favoriteSpots: string[]
  recentActivity: Array<{
    id: string
    activity: string
    date: string
    type: string
  }>
  createdAt: string
}

export default function UserDashboardPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params?.userId as string
  const { events, isConnected } = useRealTime()
  const { data: weatherData } = useWeatherData({
    lat: config.maps.defaultLocation.lat,
    lng: config.maps.defaultLocation.lng,
  })

  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [isOwnProfile, setIsOwnProfile] = useState(false)

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Check if user is authenticated
        const currentUserId = localStorage.getItem('currentUserId')
        const currentUser = localStorage.getItem('currentUser')
        
        console.log('Dynamic Dashboard Auth Check:', { currentUserId, currentUser, userId })
        
        if (!currentUserId || !currentUser) {
          console.log('User not authenticated, redirecting to signin')
          router.push('/auth/signin')
          return
        }

        const response = await fetch(`/api/users/${userId}`)
        if (response.ok) {
          const user = await response.json()
          setUserData(user)
          setIsOwnProfile(currentUserId === userId)
        } else if (response.status === 404) {
          // User not found
          setUserData(null)
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchUserData()
    }
  }, [userId, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading profile...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
            <p className="text-muted-foreground">The profile you're looking for doesn't exist.</p>
          </div>
        </main>
      </div>
    )
  }

  const activeEvents = events.filter((e) => e.status === "active").length
  const currentTemp = weatherData?.current?.temperature || 28
  const weatherCondition = weatherData?.current?.condition || "Partly Cloudy"

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const joinDate = new Date(userData.createdAt).toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <Card className="mb-8 border-2 border-accent/20">
          <CardContent className="pt-6">
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold mb-4 font-[var(--font-lucky)] bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {isOwnProfile ? "Welcome back!" : `${userData.name}'s Dashboard`} 👋
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                {isOwnProfile 
                  ? "Ready for your next Mumbai adventure?" 
                  : `Viewing ${userData.name}'s city exploration stats`}
              </p>
              
              {isOwnProfile && (
                <div className="flex justify-center md:justify-start space-x-4">
                  <Button variant="default" className="treasure-glow" onClick={() => router.push(`/profile/${userId}`)}>
                    <User className="mr-2 h-4 w-4" />
                    View Profile
                  </Button>
                  <Button variant="outline" onClick={() => router.push(`/dashboard/${userId}/settings`)}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Adventures</CardTitle>
              <NavigationIcon className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{userData.stats.totalAdventures}</div>
              <p className="text-xs text-muted-foreground">Total completed</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Places</CardTitle>
              <MapPin className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{userData.stats.placesVisited}</div>
              <p className="text-xs text-muted-foreground">Locations visited</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-destructive/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Distance</CardTitle>
              <Route className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{userData.stats.distanceTraveled}k</div>
              <p className="text-xs text-muted-foreground">Kilometers traveled</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-chart-4/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Chats</CardTitle>
              <MessageCircle className="h-4 w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-4">{userData.stats.aiInteractions}</div>
              <p className="text-xs text-muted-foreground">With crew members</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <DynamicDashboard />
          </div>

          {/* Sidebar with Personal Info */}
          <div className="space-y-6">
            {/* Favorite Spots */}
            <Card className="border-2 border-accent/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-accent" />
                  <span>Favorite Spots</span>
                </CardTitle>
                <CardDescription>{userData.name}'s top places in Mumbai</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {userData.favoriteSpots.length > 0 ? (
                  userData.favoriteSpots.map((spot, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm">{spot}</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <NavigationIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No favorite spots yet
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userData.recentActivity.length > 0 ? (
                  userData.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'adventure' ? 'bg-green-500' :
                        activity.type === 'discovery' ? 'bg-blue-500' : 'bg-orange-500'
                      }`}></div>
                      <div>
                        <p className="text-sm">{activity.activity}</p>
                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <p className="text-sm">No recent activity</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weather & Location Info */}
            <Card className="border-2 border-chart-4/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Thermometer className="h-5 w-5 text-chart-4" />
                  <span>Current Conditions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Temperature</span>
                  <span className="font-medium">{currentTemp}°C</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Weather</span>
                  <div className="flex items-center space-x-1">
                    <Cloud className="h-3 w-3" />
                    <span className="text-sm font-medium">{weatherCondition}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Events</span>
                  <Badge variant="secondary">{activeEvents}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Connection</span>
                  <Badge variant={isConnected ? "secondary" : "outline"}>
                    {isConnected ? "Live" : "Offline"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}