"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"

export default function UserProfilePage() {
  const params = useParams()
  const userId = params.userId as string
  const router = useRouter()
  
  const [user, setUser] = useState<{_id: string, name: string, email: string} | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    location: "",
    joinDate: "",
    avatar: "/pirate-avatar.png"
  })
  const [editForm, setEditForm] = useState(profile)

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true)
  }, [])
  
  useEffect(() => {
    if (!mounted) return

    // Check authentication
    const currentUserId = localStorage.getItem('currentUserId')
    const currentUserString = localStorage.getItem('currentUser')
    
    console.log('Auth Debug:', { currentUserId, currentUser: currentUserString, userId })
    
    if (!currentUserId || !currentUserString) {
      console.log('Authentication failed - redirecting to signin')
      router.push('/auth/signin')
      return
    }

    try {
      const currentUser = JSON.parse(currentUserString)
      
      // Set user data
      const userData = {
        _id: currentUserId,
        name: currentUser.name || currentUser.email.split('@')[0] || 'User',
        email: currentUser.email || 'user@example.com'
      }
      
      setUser(userData)
      
      // Set profile data
      setProfile({
        name: userData.name,
        email: userData.email,
        phone: '+91 98765 43210',
        bio: 'Explorer and adventurer discovering Mumbai one street at a time.',
        location: 'Mumbai, Maharashtra',
        joinDate: 'September 2024',
        avatar: "/pirate-avatar.png"
      })
      
      setLoading(false)
      
    } catch (error) {
      console.error('Failed to parse user data:', error)
      router.push('/auth/signin')
      return
    }
  }, [mounted, router])

  // Update edit form when profile changes
  useEffect(() => {
    setEditForm({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio,
      location: profile.location,
      joinDate: profile.joinDate,
      avatar: profile.avatar
    })
  }, [profile])

  // Handler functions
  const canEdit = user && user._id === userId

  const handleEditToggle = () => {
    setIsEditing(!isEditing)
    if (!isEditing) {
      setEditForm({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        bio: profile.bio,
        location: profile.location,
        joinDate: profile.joinDate,
        avatar: profile.avatar
      })
    }
  }

  const handleSave = (form: any) => {
    setProfile(prev => ({ ...prev, ...form }))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditForm({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio,
      location: profile.location,
      joinDate: profile.joinDate,
      avatar: profile.avatar
    })
  }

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
        <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg shadow-lg">
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <div className="h-32 w-32 border-4 border-border rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <img 
                    src={profile.avatar} 
                    alt={profile.name}
                    className="h-28 w-28 rounded-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      const fallback = target.nextElementSibling as HTMLElement
                      if (fallback) fallback.style.display = 'flex'
                    }}
                  />
                  <div className="hidden h-28 w-28 rounded-full bg-gradient-to-br from-primary to-accent items-center justify-center text-2xl font-bold text-white">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">{profile.name}</h1>
                    <p className="text-muted-foreground dark:text-gray-400 flex items-center gap-2 mt-1">
                      📍 {profile.location}
                    </p>
                  </div>
                  
                  {canEdit && (
                    <button
                      onClick={handleEditToggle}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      {isEditing ? "Cancel" : "Edit Profile"}
                    </button>
                  )}
                </div>
                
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
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg shadow-lg">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <h3 className="text-xl font-semibold text-foreground">
                  {canEdit ? "Personal Information" : "Profile Information"}
                </h3>
              </div>
              <p className="text-muted-foreground mb-6">
                {canEdit ? "Manage your personal details" : "User profile details"}
              </p>
              
              {isEditing && canEdit ? (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                    <input
                      id="phone"
                      type="text"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-foreground mb-1">Location</label>
                    <input
                      id="location"
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-foreground mb-1">Bio</label>
                    <textarea
                      id="bio"
                      value={editForm.bio}
                      onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button 
                      onClick={() => handleSave(editForm)} 
                      className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Save Changes
                    </button>
                    <button 
                      onClick={handleCancel} 
                      className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-accent transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                    <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <div className="text-sm text-muted-foreground">Email</div>
                      <div className="text-foreground">{profile.email}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                    <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <div className="text-sm text-muted-foreground">Phone</div>
                      <div className="text-foreground">{profile.phone}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                    <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <div className="text-sm text-muted-foreground">Location</div>
                      <div className="text-foreground">{profile.location}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                    <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 5a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <div>
                      <div className="text-sm text-muted-foreground">Member Since</div>
                      <div className="text-foreground">{profile.joinDate}</div>
                    </div>
                  </div>

                  {canEdit && (
                    <button 
                      onClick={() => setIsEditing(true)} 
                      className="w-full mt-4 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-accent transition-colors flex items-center justify-center gap-2"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Information
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* About Section */}
          <div className="bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg shadow-lg">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-2">About</h3>
              <p className="text-muted-foreground mb-6">
                Explorer interests and achievements
              </p>
              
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
                    <span className="px-2 py-1 bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/30 rounded-md text-sm">
                      Local Culture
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
                    <div className="flex items-center gap-3 p-2 rounded bg-accent/10">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-foreground/90">Photographer - 50+ amazing shots</span>
                    </div>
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