"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { useAuth } from "@/hooks/use-auth"

export default function UserProfilePage() {
  const params = useParams()
  const userId = params.userId as string
  const { user, isLoading: authLoading, isAuthenticated } = useAuth()

  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    location: "",
    joinDate: "",
    avatar: "/pirate-avatar.png"
  })

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        if (authLoading || !mounted) return
        
        if (!isAuthenticated || !user) {
          return
        }

        // Use mock data
        setProfile({
          name: user.name || 'User',
          email: user.email || '',
          phone: '+91 98765 43210',
          bio: 'Explorer and adventurer discovering Mumbai one street at a time.',
          location: 'Mumbai, Maharashtra',
          joinDate: 'September 2024',
          avatar: "/pirate-avatar.png"
        })
      } catch (error) {
        console.error('Failed to fetch user profile:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId && !authLoading && mounted) {
      fetchUserProfile()
    }
  }, [userId, user, isAuthenticated, authLoading, mounted])

  // Prevent hydration mismatch
  if (!mounted || authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <Navigation />
        <main className="container mx-auto p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-foreground">Loading profile...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // If not authenticated, let the useAuth hook handle the redirect
  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navigation />
      
      <main className="container mx-auto p-6 space-y-8">
        {/* Profile Header */}
        <div className="border shadow-lg bg-card rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <div className="h-32 w-32 border-4 border-border rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <img 
                  src={profile.avatar} 
                  alt={profile.name}
                  className="h-28 w-28 rounded-full object-cover"
                />
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">{profile.name}</h1>
                <p className="text-muted-foreground flex items-center gap-2 mt-1">
                  📍 {profile.location}
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="bg-blue-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">28</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Places Explored</div>
                </div>
                <div className="text-center">
                  <div className="bg-green-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">12</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Adventures</div>
                </div>
                <div className="text-center">
                  <div className="bg-purple-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">45</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="bg-orange-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">89</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Photos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="border shadow-lg bg-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              👤 Profile Information
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                <span className="text-primary">📧</span>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="text-foreground">{profile.email}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                <span className="text-primary">📱</span>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="text-foreground">{profile.phone}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                <span className="text-primary">📍</span>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="text-foreground">{profile.location}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                <span className="text-primary">📅</span>
                <div>
                  <div className="text-sm text-muted-foreground">Member Since</div>
                  <div className="text-foreground">{profile.joinDate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="border shadow-lg bg-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">About</h3>
            
            <div className="space-y-4">
              <p className="text-foreground/90 leading-relaxed">{profile.bio}</p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30 rounded-md text-sm">
                    City Exploration
                  </span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/30 rounded-md text-sm">
                    Street Food
                  </span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/30 rounded-md text-sm">
                    Photography
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Achievements</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 rounded bg-accent/10">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-foreground/90">Explorer - Discovered 25+ locations</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded bg-accent/10">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-foreground/90">Navigator - Expert in Mumbai routes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}