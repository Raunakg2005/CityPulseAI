"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { AdminNavigation } from "@/components/admin-navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Settings,
  Save,
  RefreshCw,
  Shield,
  Database,
  Bell,
  MessageSquare,
  Key,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    siteName: "CityPulse AI Agent",
    siteDescription: "Your AI-powered Mumbai city guide",
    maintenanceMode: false,
    debugMode: false,

    // AI Agent Settings
    defaultAgent: "luffy",
    maxResponseLength: 1000,
    responseTimeout: 30,
    enableMultiAgent: true,
    agentPersonality: "enthusiastic",

    // API Settings
    googleMapsApiKey: "",
    weatherApiKey: "",
    trafficApiKey: "",
    eventsApiKey: "",

    // Security Settings
    enableRateLimit: true,
    maxRequestsPerMinute: 60,
    enableCors: true,
    allowedOrigins: "https://citypulse.app",

    // Notification Settings
    emailNotifications: true,
    slackNotifications: false,
    webhookUrl: "",
    alertThreshold: 100,

    // Database Settings
    backupFrequency: "daily",
    retentionPeriod: 90,
    enableAutoCleanup: true,
  })

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <AdminNavigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 font-[var(--font-lucky)]">System Settings</h1>
              <p className="text-xl text-muted-foreground">Configure CityPulse system parameters</p>
            </div>
            <Button onClick={handleSave} disabled={isLoading} className="treasure-glow">
              {isLoading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
              Save Changes
            </Button>
          </div>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="agents">AI Agents</TabsTrigger>
            <TabsTrigger value="apis">APIs</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Alerts</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>General Configuration</span>
                </CardTitle>
                <CardDescription>Basic system settings and configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={settings.siteName}
                      onChange={(e) => handleSettingChange("siteName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Input
                      id="siteDescription"
                      value={settings.siteDescription}
                      onChange={(e) => handleSettingChange("siteDescription", e.target.value)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-muted-foreground">Enable to show maintenance page to users</p>
                    </div>
                    <Switch
                      checked={settings.maintenanceMode}
                      onCheckedChange={(checked) => handleSettingChange("maintenanceMode", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Debug Mode</Label>
                      <p className="text-sm text-muted-foreground">Enable detailed logging and error reporting</p>
                    </div>
                    <Switch
                      checked={settings.debugMode}
                      onCheckedChange={(checked) => handleSettingChange("debugMode", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="agents" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>AI Agent Configuration</span>
                </CardTitle>
                <CardDescription>Configure AI agent behavior and responses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultAgent">Default Agent</Label>
                    <Select
                      value={settings.defaultAgent}
                      onValueChange={(value) => handleSettingChange("defaultAgent", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="luffy">Luffy (Captain)</SelectItem>
                        <SelectItem value="nami">Nami (Navigator)</SelectItem>
                        <SelectItem value="sanji">Sanji (Chef)</SelectItem>
                        <SelectItem value="robin">Robin (Archaeologist)</SelectItem>
                        <SelectItem value="usopp">Usopp (Sniper)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="agentPersonality">Agent Personality</Label>
                    <Select
                      value={settings.agentPersonality}
                      onValueChange={(value) => handleSettingChange("agentPersonality", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxResponseLength">Max Response Length</Label>
                    <Input
                      id="maxResponseLength"
                      type="number"
                      value={settings.maxResponseLength}
                      onChange={(e) => handleSettingChange("maxResponseLength", Number.parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="responseTimeout">Response Timeout (seconds)</Label>
                    <Input
                      id="responseTimeout"
                      type="number"
                      value={settings.responseTimeout}
                      onChange={(e) => handleSettingChange("responseTimeout", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Multi-Agent Coordination</Label>
                    <p className="text-sm text-muted-foreground">Allow agents to work together on complex queries</p>
                  </div>
                  <Switch
                    checked={settings.enableMultiAgent}
                    onCheckedChange={(checked) => handleSettingChange("enableMultiAgent", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="apis" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Key className="h-5 w-5" />
                  <span>API Configuration</span>
                </CardTitle>
                <CardDescription>Configure external API keys and endpoints</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="googleMapsApiKey">Google Maps API Key</Label>
                    <Input
                      id="googleMapsApiKey"
                      type="password"
                      placeholder="Enter Google Maps API key"
                      value={settings.googleMapsApiKey}
                      onChange={(e) => handleSettingChange("googleMapsApiKey", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weatherApiKey">Weather API Key</Label>
                    <Input
                      id="weatherApiKey"
                      type="password"
                      placeholder="Enter Weather API key"
                      value={settings.weatherApiKey}
                      onChange={(e) => handleSettingChange("weatherApiKey", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="trafficApiKey">Traffic API Key</Label>
                    <Input
                      id="trafficApiKey"
                      type="password"
                      placeholder="Enter Traffic API key"
                      value={settings.trafficApiKey}
                      onChange={(e) => handleSettingChange("trafficApiKey", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eventsApiKey">Events API Key</Label>
                    <Input
                      id="eventsApiKey"
                      type="password"
                      placeholder="Enter Events API key"
                      value={settings.eventsApiKey}
                      onChange={(e) => handleSettingChange("eventsApiKey", e.target.value)}
                    />
                  </div>
                </div>

                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-700">API Key Security</h4>
                      <p className="text-sm text-yellow-600 mt-1">
                        API keys are encrypted and stored securely. Never share these keys publicly.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Security Settings</span>
                </CardTitle>
                <CardDescription>Configure security and access control</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Rate Limiting</Label>
                    <p className="text-sm text-muted-foreground">Limit the number of requests per user</p>
                  </div>
                  <Switch
                    checked={settings.enableRateLimit}
                    onCheckedChange={(checked) => handleSettingChange("enableRateLimit", checked)}
                  />
                </div>

                {settings.enableRateLimit && (
                  <div className="space-y-2">
                    <Label htmlFor="maxRequestsPerMinute">Max Requests Per Minute</Label>
                    <Input
                      id="maxRequestsPerMinute"
                      type="number"
                      value={settings.maxRequestsPerMinute}
                      onChange={(e) => handleSettingChange("maxRequestsPerMinute", Number.parseInt(e.target.value))}
                    />
                  </div>
                )}

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable CORS</Label>
                    <p className="text-sm text-muted-foreground">Allow cross-origin requests</p>
                  </div>
                  <Switch
                    checked={settings.enableCors}
                    onCheckedChange={(checked) => handleSettingChange("enableCors", checked)}
                  />
                </div>

                {settings.enableCors && (
                  <div className="space-y-2">
                    <Label htmlFor="allowedOrigins">Allowed Origins</Label>
                    <Textarea
                      id="allowedOrigins"
                      placeholder="https://example.com, https://app.example.com"
                      value={settings.allowedOrigins}
                      onChange={(e) => handleSettingChange("allowedOrigins", e.target.value)}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Notification Settings</span>
                </CardTitle>
                <CardDescription>Configure alerts and notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send alerts via email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Slack Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send alerts to Slack channel</p>
                  </div>
                  <Switch
                    checked={settings.slackNotifications}
                    onCheckedChange={(checked) => handleSettingChange("slackNotifications", checked)}
                  />
                </div>

                {settings.slackNotifications && (
                  <div className="space-y-2">
                    <Label htmlFor="webhookUrl">Slack Webhook URL</Label>
                    <Input
                      id="webhookUrl"
                      type="url"
                      placeholder="https://hooks.slack.com/services/..."
                      value={settings.webhookUrl}
                      onChange={(e) => handleSettingChange("webhookUrl", e.target.value)}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="alertThreshold">Alert Threshold (errors per hour)</Label>
                  <Input
                    id="alertThreshold"
                    type="number"
                    value={settings.alertThreshold}
                    onChange={(e) => handleSettingChange("alertThreshold", Number.parseInt(e.target.value))}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="database" className="space-y-6">
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5" />
                  <span>Database Settings</span>
                </CardTitle>
                <CardDescription>Configure database backup and maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="backupFrequency">Backup Frequency</Label>
                  <Select
                    value={settings.backupFrequency}
                    onValueChange={(value) => handleSettingChange("backupFrequency", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="retentionPeriod">Retention Period (days)</Label>
                  <Input
                    id="retentionPeriod"
                    type="number"
                    value={settings.retentionPeriod}
                    onChange={(e) => handleSettingChange("retentionPeriod", Number.parseInt(e.target.value))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Auto Cleanup</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically remove old data based on retention period
                    </p>
                  </div>
                  <Switch
                    checked={settings.enableAutoCleanup}
                    onCheckedChange={(checked) => handleSettingChange("enableAutoCleanup", checked)}
                  />
                </div>

                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-700">Database Health</h4>
                      <p className="text-sm text-green-600 mt-1">
                        All database connections are healthy. Last backup: 2 hours ago.
                      </p>
                    </div>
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
