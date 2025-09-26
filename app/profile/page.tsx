"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navigation } from "@/components/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Calendar,
  Star,
  Trophy,
  Camera,
  Edit,
  Save,
  X,
  Heart,
  MessageCircle,
  NavigationIcon,
} from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Captain Adventurer",
    email: "captain@citypulse.com",
    bio: "Exploring Mumbai one adventure at a time with my AI crew!",
    location: "Bandra West, Mumbai",
    joinDate: "March 2024",
  })

  const handleSave = () => {
    // TODO: Save to Flask backend
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <Card className="mb-8 border-2 border-accent/20">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative">
                  <Avatar className="h-32 w-32 border-4 border-accent/30">
                    <AvatarImage src="/pirate-captain-avatar.jpg" alt="Profile" />
                    <AvatarFallback className="text-2xl">CA</AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full treasure-glow"
                    variant="default"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex-1 text-center md:text-left">
                  {isEditing ? (
                    <div className="space-y-4">
                      <Input
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="text-2xl font-bold"
                      />
                      <Input
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      />
                      <Textarea
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        placeholder="Tell us about your adventures..."
                      />
                    </div>
                  ) : (
                    <div>
                      <h1 className="text-3xl font-bold mb-2 font-[var(--font-lucky)]">{profileData.name}</h1>
                      <p className="text-muted-foreground mb-2">{profileData.email}</p>
                      <p className="text-lg mb-4">{profileData.bio}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{profileData.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {profileData.joinDate}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary" className="bg-accent/20 text-accent">
                      <Trophy className="h-3 w-3 mr-1" />
                      Explorer
                    </Badge>
                    <Badge variant="secondary" className="bg-primary/20 text-primary">
                      <Star className="h-3 w-3 mr-1" />
                      Navigator
                    </Badge>
                    <Badge variant="secondary" className="bg-destructive/20 text-destructive">
                      <Heart className="h-3 w-3 mr-1" />
                      Foodie
                    </Badge>
                  </div>

                  <div className="flex space-x-2">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} className="treasure-glow">
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </Button>
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          <X className="mr-2 h-4 w-4" />
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} variant="outline">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Tabs */}
          <Tabs defaultValue="stats" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="stats">Statistics</TabsTrigger>
              <TabsTrigger value="adventures">Adventures</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-2 border-accent/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Adventures</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-accent">47</div>
                    <p className="text-xs text-muted-foreground">+12 this month</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Places Visited</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">156</div>
                    <p className="text-xs text-muted-foreground">Across Mumbai</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-destructive/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Distance Traveled</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive">2.4k</div>
                    <p className="text-xs text-muted-foreground">Kilometers</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-chart-4/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">AI Interactions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-chart-4">892</div>
                    <p className="text-xs text-muted-foreground">With crew members</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-border/50">
                <CardHeader>
                  <CardTitle>Adventure Timeline</CardTitle>
                  <CardDescription>Your recent exploration history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { date: "Today", activity: "Discovered 3 new cafes in Bandra", type: "discovery" },
                      { date: "Yesterday", activity: "Completed route to Marine Drive", type: "navigation" },
                      { date: "2 days ago", activity: "Attended jazz concert in Colaba", type: "event" },
                      { date: "3 days ago", activity: "Explored Crawford Market", type: "exploration" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/30">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.activity}</p>
                          <p className="text-xs text-muted-foreground">{item.date}</p>
                        </div>
                        <Badge variant="outline">{item.type}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="adventures" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Marine Drive Sunset",
                    description: "Perfect evening walk with stunning views",
                    date: "2 days ago",
                    rating: 5,
                  },
                  {
                    title: "Crawford Market Exploration",
                    description: "Amazing local shopping experience",
                    date: "1 week ago",
                    rating: 4,
                  },
                  {
                    title: "Colaba Jazz Night",
                    description: "Incredible live music venue discovery",
                    date: "2 weeks ago",
                    rating: 5,
                  },
                  {
                    title: "Bandra Food Trail",
                    description: "Discovered hidden culinary gems",
                    date: "3 weeks ago",
                    rating: 4,
                  },
                ].map((adventure, index) => (
                  <Card key={index} className="border-2 border-border/50 hover:border-accent/30 transition-colors">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{adventure.title}</CardTitle>
                          <CardDescription>{adventure.description}</CardDescription>
                        </div>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < adventure.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{adventure.date}</span>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-2 border-accent/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Favorite Places</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {["Marine Drive", "Bandra Bandstand", "Colaba Causeway", "Juhu Beach"].map((place, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{place}</span>
                        <Button variant="ghost" size="sm">
                          <NavigationIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Favorite Restaurants</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {["Trishna", "Britannia & Co", "Cafe Mocha", "Leopold Cafe"].map((restaurant, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{restaurant}</span>
                        <Button variant="ghost" size="sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-2 border-destructive/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Saved Routes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {["Home to Office", "Weekend Explorer", "Food Trail Route", "Scenic Drive"].map((route, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{route}</span>
                        <Button variant="ghost" size="sm">
                          <NavigationIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card className="border-2 border-border/50">
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences and privacy settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="notifications">Notifications</Label>
                      <div className="mt-2 space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Traffic alerts</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Weather updates</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Event recommendations</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="privacy">Privacy Settings</Label>
                      <div className="mt-2 space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Share location with AI crew</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Public profile</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button className="treasure-glow">Save Settings</Button>
                    <Button variant="outline">Reset to Default</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
