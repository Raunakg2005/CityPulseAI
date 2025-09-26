"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Database,
  RefreshCw,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Calendar,
  Users,
  MessageSquare,
  Activity,
  HardDrive,
} from "lucide-react"

export default function AdminDataPage() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async (dataType: string) => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <AdminNavigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 font-[var(--font-lucky)]">Data Management</h1>
          <p className="text-xl text-muted-foreground">Monitor and manage CityPulse data sources</p>
        </div>

        {/* Database Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">2.4M</div>
              <p className="text-xs text-muted-foreground">Across all collections</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">847GB</div>
              <p className="text-xs text-muted-foreground">68% of allocated space</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Daily Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">156K</div>
              <p className="text-xs text-muted-foreground">Real-time data points</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">API Calls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">89K</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="collections" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="collections">Collections</TabsTrigger>
            <TabsTrigger value="apis">API Sources</TabsTrigger>
            <TabsTrigger value="backups">Backups</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="collections" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: "users",
                  icon: Users,
                  records: "12,847",
                  size: "45MB",
                  lastUpdated: "2 minutes ago",
                  status: "healthy",
                },
                {
                  name: "locations",
                  icon: MapPin,
                  records: "2,847",
                  size: "128MB",
                  lastUpdated: "5 minutes ago",
                  status: "healthy",
                },
                {
                  name: "events",
                  icon: Calendar,
                  records: "15,234",
                  size: "89MB",
                  lastUpdated: "1 hour ago",
                  status: "warning",
                },
                {
                  name: "agent_conversations",
                  icon: MessageSquare,
                  records: "89,234",
                  size: "234MB",
                  lastUpdated: "30 seconds ago",
                  status: "healthy",
                },
                {
                  name: "traffic_data",
                  icon: Activity,
                  records: "1.2M",
                  size: "456MB",
                  lastUpdated: "Real-time",
                  status: "healthy",
                },
                {
                  name: "weather_data",
                  icon: Database,
                  records: "45,678",
                  size: "67MB",
                  lastUpdated: "15 minutes ago",
                  status: "error",
                },
              ].map((collection) => {
                const Icon = collection.icon
                return (
                  <Card key={collection.name} className="border-2 border-border/50">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon className="h-5 w-5 text-accent" />
                          <CardTitle className="text-lg">{collection.name}</CardTitle>
                        </div>
                        <Badge
                          variant={
                            collection.status === "healthy"
                              ? "secondary"
                              : collection.status === "warning"
                                ? "outline"
                                : "destructive"
                          }
                          className={
                            collection.status === "healthy"
                              ? "bg-green-500/20 text-green-700"
                              : collection.status === "warning"
                                ? "bg-yellow-500/20 text-yellow-700"
                                : "bg-red-500/20 text-red-700"
                          }
                        >
                          {collection.status === "healthy" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {collection.status === "warning" && <Clock className="h-3 w-3 mr-1" />}
                          {collection.status === "error" && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {collection.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Records:</span>
                          <span className="font-medium">{collection.records}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Size:</span>
                          <span className="font-medium">{collection.size}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Last Updated:</span>
                          <span className="font-medium">{collection.lastUpdated}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRefresh(collection.name)}
                          disabled={isRefreshing}
                        >
                          <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? "animate-spin" : ""}`} />
                          Refresh
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="apis" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: "TomTom Traffic API",
                  status: "online",
                  requests: "2,847",
                  limit: "10,000",
                  lastSync: "30 seconds ago",
                },
                {
                  name: "IMD Weather API",
                  status: "online",
                  requests: "156",
                  limit: "5,000",
                  lastSync: "15 minutes ago",
                },
                {
                  name: "BookMyShow Scraper",
                  status: "error",
                  requests: "0",
                  limit: "N/A",
                  lastSync: "2 hours ago",
                },
                {
                  name: "Meetup API",
                  status: "online",
                  requests: "89",
                  limit: "1,000",
                  lastSync: "1 hour ago",
                },
              ].map((api) => (
                <Card key={api.name} className="border-2 border-border/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{api.name}</CardTitle>
                      <Badge
                        variant={api.status === "online" ? "secondary" : "destructive"}
                        className={
                          api.status === "online" ? "bg-green-500/20 text-green-700" : "bg-red-500/20 text-red-700"
                        }
                      >
                        {api.status === "online" ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 mr-1" />
                        )}
                        {api.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Requests Today:</span>
                        <span className="font-medium">{api.requests}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Daily Limit:</span>
                        <span className="font-medium">{api.limit}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Last Sync:</span>
                        <span className="font-medium">{api.lastSync}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Test
                      </Button>
                      <Button variant="outline" size="sm">
                        <Activity className="h-4 w-4 mr-1" />
                        Logs
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="backups" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HardDrive className="h-5 w-5" />
                  <span>Database Backups</span>
                </CardTitle>
                <CardDescription>Automated and manual backup management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "Daily Backup",
                      date: "2024-03-26 02:00",
                      size: "1.2GB",
                      type: "Automated",
                      status: "Success",
                    },
                    {
                      name: "Weekly Backup",
                      date: "2024-03-24 02:00",
                      size: "1.1GB",
                      type: "Automated",
                      status: "Success",
                    },
                    {
                      name: "Manual Backup",
                      date: "2024-03-23 14:30",
                      size: "1.1GB",
                      type: "Manual",
                      status: "Success",
                    },
                    {
                      name: "Daily Backup",
                      date: "2024-03-25 02:00",
                      size: "1.2GB",
                      type: "Automated",
                      status: "Failed",
                    },
                  ].map((backup, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-2 h-2 rounded-full ${backup.status === "Success" ? "bg-green-500" : "bg-red-500"}`}
                        ></div>
                        <div>
                          <div className="font-medium">{backup.name}</div>
                          <div className="text-sm text-muted-foreground">{backup.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-sm text-muted-foreground">{backup.size}</div>
                        <Badge variant={backup.type === "Automated" ? "secondary" : "outline"}>{backup.type}</Badge>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex space-x-2 mt-6">
                  <Button className="treasure-glow">
                    <Upload className="mr-2 h-4 w-4" />
                    Create Backup
                  </Button>
                  <Button variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Schedule Backup
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle>Data Analytics Dashboard</CardTitle>
                <CardDescription>Insights into data usage and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg flex items-center justify-center border-2 border-dashed border-accent/30">
                  <div className="text-center">
                    <Database className="h-16 w-16 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
                    <p className="text-muted-foreground">
                      Data usage patterns, query performance, and optimization insights
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
