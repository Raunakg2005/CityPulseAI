"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AdminNavigation } from "@/components/admin-navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  FileText,
  Search,
  Download,
  RefreshCw,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  Database,
  Globe,
  MessageSquare,
} from "lucide-react"

// Mock log data
const mockLogs = [
  {
    id: 1,
    timestamp: "2024-03-26 14:32:15",
    level: "error",
    category: "api",
    message: "Events API connection timeout",
    details: "Failed to connect to BookMyShow API after 30 seconds",
    source: "events-service",
    userId: null,
  },
  {
    id: 2,
    timestamp: "2024-03-26 14:31:45",
    level: "info",
    category: "chat",
    message: "User interaction completed",
    details: "User asked about restaurants in Bandra, Sanji agent responded successfully",
    source: "chat-service",
    userId: "user_12847",
  },
  {
    id: 3,
    timestamp: "2024-03-26 14:31:20",
    level: "warning",
    category: "database",
    message: "High query response time detected",
    details: "Query took 2.3 seconds to complete, threshold is 2.0 seconds",
    source: "mongodb",
    userId: null,
  },
  {
    id: 4,
    timestamp: "2024-03-26 14:30:55",
    level: "info",
    category: "auth",
    message: "User login successful",
    details: "User authenticated via email/password",
    source: "auth-service",
    userId: "user_12847",
  },
  {
    id: 5,
    timestamp: "2024-03-26 14:30:30",
    level: "error",
    category: "maps",
    message: "Google Maps API quota exceeded",
    details: "Daily quota of 25,000 requests exceeded at 14:30",
    source: "maps-service",
    userId: null,
  },
  {
    id: 6,
    timestamp: "2024-03-26 14:29:15",
    level: "info",
    category: "system",
    message: "Database backup completed",
    details: "Automated daily backup completed successfully, size: 1.2GB",
    source: "backup-service",
    userId: null,
  },
]

export default function AdminLogsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = levelFilter === "all" || log.level === levelFilter
    const matchesCategory = categoryFilter === "all" || log.category === categoryFilter

    return matchesSearch && matchesLevel && matchesCategory
  })

  const getLogIcon = (level: string) => {
    switch (level) {
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getLogBadge = (level: string) => {
    switch (level) {
      case "error":
        return <Badge variant="destructive">Error</Badge>
      case "warning":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-700">
            Warning
          </Badge>
        )
      case "info":
        return <Badge variant="secondary">Info</Badge>
      case "success":
        return (
          <Badge variant="secondary" className="bg-green-500/20 text-green-700">
            Success
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "api":
        return <Globe className="h-4 w-4" />
      case "database":
        return <Database className="h-4 w-4" />
      case "chat":
        return <MessageSquare className="h-4 w-4" />
      case "system":
        return <Zap className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <AdminNavigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 font-[var(--font-lucky)]">System Logs</h1>
              <p className="text-xl text-muted-foreground">Monitor system activity and troubleshoot issues</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button className="treasure-glow">
                <Download className="h-4 w-4 mr-2" />
                Export Logs
              </Button>
            </div>
          </div>
        </div>

        {/* Log Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-red-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Errors (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">23</div>
              <p className="text-xs text-muted-foreground">-15% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Warnings (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">156</div>
              <p className="text-xs text-muted-foreground">+8% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Info Logs (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">12.5K</div>
              <p className="text-xs text-muted-foreground">+12% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">45.2K</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="recent" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recent">Recent Logs</TabsTrigger>
            <TabsTrigger value="errors">Errors</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5" />
                      <span>System Logs</span>
                    </CardTitle>
                    <CardDescription>Real-time system activity and events</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search logs..."
                        className="pl-10 w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Select value={levelFilter} onValueChange={setLevelFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="error">Errors</SelectItem>
                        <SelectItem value="warning">Warnings</SelectItem>
                        <SelectItem value="info">Info</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="api">API</SelectItem>
                        <SelectItem value="database">Database</SelectItem>
                        <SelectItem value="chat">Chat</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {filteredLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex items-start space-x-4 p-4 rounded-lg border border-border/50 hover:bg-accent/5 transition-colors"
                      >
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          {getLogIcon(log.level)}
                          {getCategoryIcon(log.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">{log.message}</span>
                              {getLogBadge(log.level)}
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{log.timestamp}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{log.details}</p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>Source: {log.source}</span>
                            {log.userId && <span>User: {log.userId}</span>}
                            <Badge variant="outline" className="text-xs">
                              {log.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="errors" className="space-y-6">
            <Card className="border-2 border-red-500/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-700">
                  <XCircle className="h-5 w-5" />
                  <span>Error Logs</span>
                </CardTitle>
                <CardDescription>Critical errors and failures</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {filteredLogs
                      .filter((log) => log.level === "error")
                      .map((log) => (
                        <div
                          key={log.id}
                          className="flex items-start space-x-4 p-4 rounded-lg border border-red-500/20 bg-red-500/5"
                        >
                          <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-sm">{log.message}</span>
                              <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{log.details}</p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>Source: {log.source}</span>
                              <Badge variant="outline" className="text-xs">
                                {log.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>Performance Logs</span>
                </CardTitle>
                <CardDescription>System performance metrics and slow queries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg flex items-center justify-center border-2 border-dashed border-accent/30">
                  <div className="text-center">
                    <Zap className="h-16 w-16 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Performance Dashboard</h3>
                    <p className="text-muted-foreground">Response times, query performance, and system metrics</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Security Logs</span>
                </CardTitle>
                <CardDescription>Authentication, authorization, and security events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-red-500/10 to-yellow-500/10 rounded-lg flex items-center justify-center border-2 border-dashed border-red-500/30">
                  <div className="text-center">
                    <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Security Monitor</h3>
                    <p className="text-muted-foreground">
                      Failed login attempts, suspicious activity, and security alerts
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
