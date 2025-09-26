"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Settings,
  Bell,
  Shield,
  MapPin,
  Smartphone,
  Mail,
  Globe,
  Eye,
  Lock,
  Trash2,
  Save,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Camera,
} from "lucide-react"
import Link from "next/link"

type UserSettings = {
  // Profile Settings
  name: string
  email: string
  bio: string
  location: string
  avatar: string
  phone?: string
  website?: string
  
  // Privacy Settings
  profileVisibility: "public" | "private" | "friends"
  showEmail: boolean
  showPhone: boolean
  showLocation: boolean
  
  // Notification Settings
  emailNotifications: boolean
  pushNotifications: boolean
  smsNotifications: boolean
  weeklyDigest: boolean
  eventReminders: boolean
  trafficAlerts: boolean
  weatherUpdates: boolean
  
  // App Settings
  theme: "light" | "dark" | "system"
  language: string
  units: "metric" | "imperial"
  defaultMapType: "roadmap" | "satellite" | "hybrid" | "terrain"
  
  // Advanced Settings
  dataSharing: boolean
  analytics: boolean
  locationTracking: boolean
  autoBackup: boolean
}

export default function UserSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params?.userId as string
  
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isOwnProfile, setIsOwnProfile] = useState(false)

  useEffect(() => {
    const fetchUserSettings = async () => {
      try {
        const response = await fetch(`/api/users/${userId}/settings`)
        if (response.ok) {
          const userSettings = await response.json()
          setSettings(userSettings)
          
          // Check if this is the current user's own settings
          const currentUserId = localStorage.getItem('currentUserId')
          setIsOwnProfile(currentUserId === userId)
        } else {
          setError("Failed to load settings")
        }
      } catch (error) {
        console.error('Failed to fetch user settings:', error)
        setError("Failed to load settings")
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchUserSettings()
    }
  }, [userId])

  const handleSettingChange = (key: keyof UserSettings, value: any) => {
    if (!settings) return
    setSettings({ ...settings, [key]: value })
  }

  const handleSaveSettings = async () => {
    if (!settings || !isOwnProfile) return

    setSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch(`/api/users/${userId}/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        setSuccess("Settings saved successfully!")
        setTimeout(() => setSuccess(null), 3000)
      } else {
        const data = await response.json()
        setError(data.error || "Failed to save settings")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      return
    }

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        // Clear local storage and redirect to home
        localStorage.removeItem('currentUserId')
        localStorage.removeItem('currentUser')
        router.push('/')
      } else {
        setError("Failed to delete account")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading settings...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!settings) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Settings Not Found</h1>
            <p className="text-muted-foreground">Unable to load user settings.</p>
          </div>
        </main>
      </div>
    )
  }

  if (!isOwnProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
            <p className="text-muted-foreground">You can only view and edit your own settings.</p>
            <Button className="mt-4" onClick={() => router.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold font-[var(--font-lucky)]">Settings</h1>
            <p className="text-muted-foreground">Manage your account and preferences</p>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-500 text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <Tabs defaultValue="profile" orientation="vertical" className="w-full">
              <TabsList className="flex flex-col h-auto space-y-1">
                <TabsTrigger value="profile" className="w-full justify-start">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="privacy" className="w-full justify-start">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy
                </TabsTrigger>
                <TabsTrigger value="notifications" className="w-full justify-start">
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger value="preferences" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  Preferences
                </TabsTrigger>
                <TabsTrigger value="advanced" className="w-full justify-start">
                  <Lock className="mr-2 h-4 w-4" />
                  Advanced
                </TabsTrigger>
              </TabsList>

              {/* Settings Content */}
              <div className="lg:col-span-3 ml-8">
                <TabsContent value="profile" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile Information</CardTitle>
                      <CardDescription>Update your personal information and profile picture</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Avatar Upload */}
                      <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                          <AvatarImage src={settings.avatar} alt="Profile" />
                          <AvatarFallback className="text-lg">
                            {settings.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <Button variant="outline">
                            <Camera className="mr-2 h-4 w-4" />
                            Change Photo
                          </Button>
                          <p className="text-sm text-muted-foreground mt-1">JPG, PNG or GIF. Max 5MB.</p>
                        </div>
                      </div>

                      <Separator />

                      {/* Basic Info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={settings.name}
                            onChange={(e) => handleSettingChange('name', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={settings.email}
                            onChange={(e) => handleSettingChange('email', e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                          id="bio"
                          placeholder="Tell us about yourself..."
                          value={settings.bio}
                          onChange={(e) => handleSettingChange('bio', e.target.value)}
                          rows={3}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            placeholder="City, Country"
                            value={settings.location}
                            onChange={(e) => handleSettingChange('location', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone (Optional)</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+91 XXX XXX XXXX"
                            value={settings.phone || ''}
                            onChange={(e) => handleSettingChange('phone', e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="website">Website (Optional)</Label>
                        <Input
                          id="website"
                          type="url"
                          placeholder="https://yourwebsite.com"
                          value={settings.website || ''}
                          onChange={(e) => handleSettingChange('website', e.target.value)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="privacy" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Privacy Settings</CardTitle>
                      <CardDescription>Control who can see your information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <Label htmlFor="profileVisibility">Profile Visibility</Label>
                        <Select
                          value={settings.profileVisibility}
                          onValueChange={(value: "public" | "private" | "friends") => 
                            handleSettingChange('profileVisibility', value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public - Anyone can view</SelectItem>
                            <SelectItem value="friends">Friends only</SelectItem>
                            <SelectItem value="private">Private - Only you</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h4 className="font-medium">Show in profile</h4>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            <span>Email address</span>
                          </div>
                          <Switch
                            checked={settings.showEmail}
                            onCheckedChange={(checked) => handleSettingChange('showEmail', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Smartphone className="h-4 w-4" />
                            <span>Phone number</span>
                          </div>
                          <Switch
                            checked={settings.showPhone}
                            onCheckedChange={(checked) => handleSettingChange('showPhone', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>Location</span>
                          </div>
                          <Switch
                            checked={settings.showLocation}
                            onCheckedChange={(checked) => handleSettingChange('showLocation', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Notification Preferences</CardTitle>
                      <CardDescription>Choose how you want to be notified</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Email Notifications</p>
                            <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                          </div>
                          <Switch
                            checked={settings.emailNotifications}
                            onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Push Notifications</p>
                            <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
                          </div>
                          <Switch
                            checked={settings.pushNotifications}
                            onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">SMS Notifications</p>
                            <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                          </div>
                          <Switch
                            checked={settings.smsNotifications}
                            onCheckedChange={(checked) => handleSettingChange('smsNotifications', checked)}
                          />
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h4 className="font-medium">Notification Types</h4>
                        
                        <div className="flex items-center justify-between">
                          <span>Weekly digest</span>
                          <Switch
                            checked={settings.weeklyDigest}
                            onCheckedChange={(checked) => handleSettingChange('weeklyDigest', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <span>Event reminders</span>
                          <Switch
                            checked={settings.eventReminders}
                            onCheckedChange={(checked) => handleSettingChange('eventReminders', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <span>Traffic alerts</span>
                          <Switch
                            checked={settings.trafficAlerts}
                            onCheckedChange={(checked) => handleSettingChange('trafficAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <span>Weather updates</span>
                          <Switch
                            checked={settings.weatherUpdates}
                            onCheckedChange={(checked) => handleSettingChange('weatherUpdates', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="preferences" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>App Preferences</CardTitle>
                      <CardDescription>Customize your app experience</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Theme</Label>
                          <Select
                            value={settings.theme}
                            onValueChange={(value: "light" | "dark" | "system") => 
                              handleSettingChange('theme', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">Light</SelectItem>
                              <SelectItem value="dark">Dark</SelectItem>
                              <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Language</Label>
                          <Select
                            value={settings.language}
                            onValueChange={(value) => handleSettingChange('language', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="hi">Hindi</SelectItem>
                              <SelectItem value="mr">Marathi</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Units</Label>
                          <Select
                            value={settings.units}
                            onValueChange={(value: "metric" | "imperial") => 
                              handleSettingChange('units', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="metric">Metric (km, °C)</SelectItem>
                              <SelectItem value="imperial">Imperial (mi, °F)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Default Map Type</Label>
                          <Select
                            value={settings.defaultMapType}
                            onValueChange={(value: "roadmap" | "satellite" | "hybrid" | "terrain") => 
                              handleSettingChange('defaultMapType', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="roadmap">Roadmap</SelectItem>
                              <SelectItem value="satellite">Satellite</SelectItem>
                              <SelectItem value="hybrid">Hybrid</SelectItem>
                              <SelectItem value="terrain">Terrain</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Advanced Settings</CardTitle>
                      <CardDescription>Data and security preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Data Sharing</p>
                            <p className="text-sm text-muted-foreground">Share anonymous usage data to improve the app</p>
                          </div>
                          <Switch
                            checked={settings.dataSharing}
                            onCheckedChange={(checked) => handleSettingChange('dataSharing', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Analytics</p>
                            <p className="text-sm text-muted-foreground">Help us improve with usage analytics</p>
                          </div>
                          <Switch
                            checked={settings.analytics}
                            onCheckedChange={(checked) => handleSettingChange('analytics', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Location Tracking</p>
                            <p className="text-sm text-muted-foreground">Allow app to access your location</p>
                          </div>
                          <Switch
                            checked={settings.locationTracking}
                            onCheckedChange={(checked) => handleSettingChange('locationTracking', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Auto Backup</p>
                            <p className="text-sm text-muted-foreground">Automatically backup your data</p>
                          </div>
                          <Switch
                            checked={settings.autoBackup}
                            onCheckedChange={(checked) => handleSettingChange('autoBackup', checked)}
                          />
                        </div>
                      </div>

                      <Separator />

                      <div className="bg-destructive/10 p-4 rounded-lg">
                        <h4 className="font-medium text-destructive mb-2">Danger Zone</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Once you delete your account, there is no going back. Please be certain.
                        </p>
                        <Button variant="destructive" onClick={handleDeleteAccount}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>

        {/* Save Button */}
        <div className="fixed bottom-8 right-8">
          <Button
            onClick={handleSaveSettings}
            disabled={saving}
            className="shadow-lg treasure-glow"
            size="lg"
          >
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </main>
    </div>
  )
}