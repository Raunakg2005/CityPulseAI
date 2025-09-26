"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"

type User = {
  _id: string
  name: string
  email: string
  location: string
  phone: string
  bio: string
  joinDate: string
}

export default function UserProfilePage() {
  const params = useParams()
  const userId = params.userId as string
  const router = useRouter()
  
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Handle client-side mounting to prevent hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    // Check authentication
    const currentUserId = localStorage.getItem('currentUserId')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!currentUserId || !userEmail) {
      router.push('/auth/signin')
      return
    }

    // Set user data
    setUser({
      _id: currentUserId,
      name: userEmail.split('@')[0] || 'User',
      email: userEmail,
      location: 'Mumbai, Maharashtra',
      phone: '+91 98765 43210',
      bio: 'Explorer and adventurer discovering Mumbai one street at a time.',
      joinDate: 'September 2024'
    })
    
    setLoading(false)
  }, [mounted, router])

  // Show loading while mounting or checking auth
  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-background dark:bg-gray-900">
        <Navigation />
        <main className="container mx-auto p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-foreground dark:text-white">Loading profile...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-background dark:bg-gray-900">
      <Navigation />
      
      <main className="container mx-auto p-6 space-y-8">
        {/* Profile Header */}
        <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg p-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
            
            {/* User Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground dark:text-white">{user.name}</h1>
                <p className="text-muted-foreground dark:text-gray-400 flex items-center gap-2 mt-1">
                  📍 {user.location}
                </p>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="bg-blue-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">28</div>
                  </div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Places Explored</div>
                </div>
                <div className="text-center">
                  <div className="bg-green-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">12</div>
                  </div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Adventures</div>
                </div>
                <div className="text-center">
                  <div className="bg-purple-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">45</div>
                  </div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="bg-orange-500 text-white rounded-lg p-3 mb-2">
                    <div className="text-2xl font-bold">89</div>
                  </div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Photos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-foreground dark:text-white mb-6 flex items-center gap-2">
              👤 Profile Information
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 dark:bg-gray-700/50">
                <span className="text-2xl">📧</span>
                <div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Email</div>
                  <div className="text-foreground dark:text-white">{user.email}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 dark:bg-gray-700/50">
                <span className="text-2xl">📱</span>
                <div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Phone</div>
                  <div className="text-foreground dark:text-white">{user.phone}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 dark:bg-gray-700/50">
                <span className="text-2xl">📍</span>
                <div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Location</div>
                  <div className="text-foreground dark:text-white">{user.location}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 dark:bg-gray-700/50">
                <span className="text-2xl">📅</span>
                <div>
                  <div className="text-sm text-muted-foreground dark:text-gray-400">Member Since</div>
                  <div className="text-foreground dark:text-white">{user.joinDate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-foreground dark:text-white mb-6">About</h3>
            
            <div className="space-y-6">
              <p className="text-foreground/90 dark:text-gray-300 leading-relaxed">{user.bio}</p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground dark:text-white">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-full text-sm">
                    City Exploration
                  </span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-full text-sm">
                    Street Food
                  </span>
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 rounded-full text-sm">
                    Photography
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground dark:text-white">Achievements</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded bg-accent/10 dark:bg-gray-700/50">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-foreground/90 dark:text-gray-300">Explorer - Discovered 25+ locations</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded bg-accent/10 dark:bg-gray-700/50">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-foreground/90 dark:text-gray-300">Navigator - Expert in Mumbai routes</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded bg-accent/10 dark:bg-gray-700/50">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-foreground/90 dark:text-gray-300">Photographer - 50+ amazing shots</span>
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