"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { User, Edit, Camera, MapPin, Calendar, Mail, Phone } from "lucide-react"

export default function UserProfilePage() {
  const params = useParams()
  const userId = params.userId as string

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
  const [loading, setLoading] = useState(true)

  const [editForm, setEditForm] = useState(profile)

  // Check if current user can edit this profile
  const [canEdit, setCanEdit] = useState(false)
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        // Check authentication
        const currentUserId = localStorage.getItem('currentUserId')
        const userEmail = localStorage.getItem('userEmail')
        
        if (!currentUserId || !userEmail) {
          // Redirect to signin if not authenticated
          window.location.href = '/auth/signin'
          return
        }

        setCanEdit(currentUserId === userId)

        // Fetch user profile data
        const response = await fetch(`/api/users/${userId}`)
        if (response.ok) {
          const userData = await response.json()
          setProfile({
            name: userData.name || 'User',
            email: userData.email || '',
            phone: userData.phone || '',
            bio: userData.bio || '',
            location: userData.location || '',
            joinDate: new Date(userData.createdAt).toLocaleDateString('en-US', { 
              month: 'long', 
              year: 'numeric' 
            }),
            avatar: userData.avatar || "/pirate-avatar.png"
          })
        } else if (response.status === 404) {
          // User not found
          console.error('User not found')
        }
      } catch (error) {
        console.error('Failed to fetch user profile:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchUserProfile()
    }
  }, [userId])

  const handleSave = () => {
    setProfile(editForm)
    setIsEditing(false)
    // Here you would typically save to your backend
  }

  const handleCancel = () => {
    setEditForm(profile)
    setIsEditing(false)
  }

  const stats = [
    { label: "Places Explored", value: "28", color: "bg-blue-500" },
    { label: "Adventures", value: "12", color: "bg-green-500" },
    { label: "Reviews", value: "45", color: "bg-purple-500" },
    { label: "Photos", value: "89", color: "bg-orange-500" }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
        <Navigation />
        <main className="container mx-auto p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-white">Loading profile...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!profile.name) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
        <Navigation />
        <main className="container mx-auto p-6">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4 text-white">Profile Not Found</h1>
            <p className="text-blue-200">The profile you're looking for doesn't exist.</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      <Navigation />
      
      <main className="container mx-auto p-6 space-y-8">
        {/* Profile Header */}
        <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-white/20">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-500">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {canEdit && isEditing && (
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute -bottom-2 -right-2 rounded-full h-8 w-8"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                )}
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
                    <p className="text-blue-200 flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" />
                      {profile.location}
                    </p>
                  </div>
                  
                  {canEdit && (
                    <Button
                      onClick={() => setIsEditing(!isEditing)}
                      variant={isEditing ? "secondary" : "default"}
                      className="treasure-glow"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {isEditing ? "Cancel" : "Edit Profile"}
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className={`${stat.color} text-white rounded-lg p-3 mb-2`}>
                        <div className="text-2xl font-bold">{stat.value}</div>
                      </div>
                      <div className="text-sm text-blue-200">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <User className="h-5 w-5" />
                {canEdit ? "Personal Information" : "Profile Information"}
              </CardTitle>
              <CardDescription className="text-blue-200">
                {canEdit ? "Manage your personal details" : "User profile details"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditing && canEdit ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-white">Full Name</Label>
                    <Input
                      id="name"
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-white">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-white">Phone Number</Label>
                    <Input
                      id="phone"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="location" className="text-white">Location</Label>
                    <Input
                      id="location"
                      value={editForm.location}
                      onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="bio" className="text-white">Bio</Label>
                    <Textarea
                      id="bio"
                      value={editForm.bio}
                      onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                      rows={4}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleSave} className="treasure-glow flex-1">
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline" className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <Mail className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-sm text-blue-200">Email</div>
                      <div className="text-white">{profile.email}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <Phone className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-sm text-blue-200">Phone</div>
                      <div className="text-white">{profile.phone}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <MapPin className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-sm text-blue-200">Location</div>
                      <div className="text-white">{profile.location}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <Calendar className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-sm text-blue-200">Member Since</div>
                      <div className="text-white">{profile.joinDate}</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* About Section */}
          <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-white">About</CardTitle>
              <CardDescription className="text-blue-200">
                Explorer interests and achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-white/90 leading-relaxed">{profile.bio}</p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-white">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-200 border-blue-500/30">
                      City Exploration
                    </Badge>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-200 border-green-500/30">
                      Street Food
                    </Badge>
                    <Badge variant="secondary" className="bg-purple-500/20 text-purple-200 border-purple-500/30">
                      Photography
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-500/20 text-orange-200 border-orange-500/30">
                      Local Culture
                    </Badge>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-white">Achievements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-white/90">Explorer - Discovered 25+ locations</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-white/90">Navigator - Expert in Mumbai routes</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-white/90">Photographer - 50+ amazing shots</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}