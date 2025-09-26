"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Shield, Settings, Save, User, Moon, Sun, Globe, Volume2 } from "lucide-react"

export default function UserSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params?.userId as string
  const { theme, setTheme } = useTheme()
  const [user, setUser] = useState<{ _id: string; name: string; email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [saving, setSaving] = useState(false)
  
  const [settings, setSettings] = useState({
    notifications: {
      traffic: true,
      weather: true,
      events: false,
      ai: true,
    },
    privacy: {
      shareLocation: true,
      publicProfile: false,
      dataCollection: true,
    },
    preferences: {
      language: "en",
      units: "metric",
    },
  })

  // Handle client-side mounting to prevent hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  // Load saved settings from localStorage
  useEffect(() => {
    if (!mounted) return
    
    const savedSettings = localStorage.getItem('userSettings')
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        setSettings(prev => ({ ...prev, ...parsed }))
      } catch (error) {
        console.error('Failed to parse saved settings:', error)
      }
    }
  }, [mounted])

  useEffect(() => {
    if (!mounted) return

    // Check authentication
    const currentUserId = localStorage.getItem('currentUserId')
    const currentUserString = localStorage.getItem('currentUser')
    
    if (!currentUserId || !currentUserString) {
      router.push('/auth/signin')
      return
    }

    // Check if this is the user's own settings page
    if (currentUserId !== userId) {
      router.push(`/dashboard/${currentUserId}/settings`)
      return
    }

    try {
      const currentUser = JSON.parse(currentUserString)
      
      // Set user data
      setUser({
        _id: currentUserId,
        name: currentUser.name || currentUser.email.split('@')[0] || 'User',
        email: currentUser.email
      })
    } catch (error) {
      console.error('Failed to parse user data:', error)
      router.push('/auth/signin')
      return
    }
    
    setLoading(false)
  }, [mounted, router, userId])

  const handleSave = async () => {
    setSaving(true)
    try {
      // Save settings to localStorage
      const settingsToSave = {
        ...settings,
        preferences: {
          ...settings.preferences,
          theme: theme || "system"
        }
      }
      
      localStorage.setItem('userSettings', JSON.stringify(settingsToSave))
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log("Saving settings:", settingsToSave)
      // Here you would typically save to backend
      
      // Show success message with theme info
      const event = new CustomEvent('showToast', {
        detail: {
          title: 'Settings saved!',
          description: `Theme: ${theme}, Language: ${settings.preferences.language}, and all preferences updated successfully.`,
          variant: 'success'
        }
      })
      window.dispatchEvent(event)
    } catch (error) {
      console.error('Failed to save settings:', error)
      const event = new CustomEvent('showToast', {
        detail: {
          title: 'Error saving settings',
          description: 'Please try again later.',
          variant: 'destructive'
        }
      })
      window.dispatchEvent(event)
    } finally {
      setSaving(false)
    }
  }

  // Show loading while mounting or checking auth
  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-slate-800">
        <Navigation />
        <main className="container mx-auto p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-foreground dark:text-white">Loading settings...</p>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-slate-800">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                <Settings className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Customize your CityPulse experience, {user?.name}
            </p>
          </div>

          <div className="grid gap-6">
            {/* Notifications Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  Manage how you receive notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Traffic Alerts</div>
                    <div className="text-sm text-muted-foreground">
                      Get notified about traffic conditions and route changes
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.traffic}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, traffic: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Weather Updates</div>
                    <div className="text-sm text-muted-foreground">
                      Receive weather forecasts and severe weather alerts
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.weather}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, weather: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Local Events</div>
                    <div className="text-sm text-muted-foreground">
                      Stay informed about events happening in your area
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.events}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, events: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">AI Crew Suggestions</div>
                    <div className="text-sm text-muted-foreground">
                      Get proactive suggestions and tips from your AI crew
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.ai}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, ai: checked },
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Privacy & Security Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Privacy & Security
                </CardTitle>
                <CardDescription>
                  Control your privacy settings and data sharing preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Location Sharing</div>
                    <div className="text-sm text-muted-foreground">
                      Allow AI agents to access your location for better recommendations
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.shareLocation}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, shareLocation: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Public Profile</div>
                    <div className="text-sm text-muted-foreground">
                      Make your profile visible to other CityPulse users
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.publicProfile}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, publicProfile: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium">Data Collection</div>
                    <div className="text-sm text-muted-foreground">
                      Allow anonymous usage data collection to improve services
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.dataCollection}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, dataCollection: checked },
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Preferences Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Preferences
                </CardTitle>
                <CardDescription>
                  Customize your app appearance and behavior
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Moon className="h-4 w-4 text-blue-500" />
                    ) : theme === 'light' ? (
                      <Sun className="h-4 w-4 text-yellow-500" />
                    ) : (
                      <Settings className="h-4 w-4 text-gray-500" />
                    )}
                    Theme
                    <span className="text-xs text-muted-foreground ml-1">
                      (Currently: {theme === 'system' ? 'Auto' : theme === 'dark' ? 'Dark' : 'Light'})
                    </span>
                  </label>
                  <Select 
                    value={theme || "system"} 
                    onValueChange={(value) => setTheme(value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="h-4 w-4" />
                          Light
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="h-4 w-4" />
                          Dark
                        </div>
                      </SelectItem>
                      <SelectItem value="system">
                        <div className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          System
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Language
                  </label>
                  <Select 
                    value={settings.preferences.language} 
                    onValueChange={(value) =>
                      setSettings({
                        ...settings,
                        preferences: { ...settings.preferences, language: value },
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">🇺🇸 English</SelectItem>
                      <SelectItem value="hi">🇮🇳 हिंदी (Hindi)</SelectItem>
                      <SelectItem value="mr">🇮🇳 मराठी (Marathi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Volume2 className="h-4 w-4" />
                    Units
                  </label>
                  <Select 
                    value={settings.preferences.units} 
                    onValueChange={(value) =>
                      setSettings({
                        ...settings,
                        preferences: { ...settings.preferences, units: value },
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select units" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metric">Metric (km, °C)</SelectItem>
                      <SelectItem value="imperial">Imperial (mi, °F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <Button 
                onClick={handleSave} 
                disabled={saving}
                size="lg"
                className="min-w-32"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Settings
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}