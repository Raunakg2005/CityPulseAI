'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Loader2, Mail, AlertCircle, CheckCircle, XCircle, Settings, Users, Send, TestTube } from 'lucide-react'

interface EmergencyAlertManagerProps {
  className?: string
}

export default function EmergencyAlertManager({ className }: EmergencyAlertManagerProps) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [serviceStatus, setServiceStatus] = useState<any>(null)
  
  // Test email form
  const [testEmail, setTestEmail] = useState('warlord9004@gmail.com')
  const [testName, setTestName] = useState('Admin User')

  // Welcome email form
  const [welcomeEmail, setWelcomeEmail] = useState('raunak.gupta@somaiya.edu')
  const [welcomeName, setWelcomeName] = useState('Raunak Gupta')
  const [welcomeCity, setWelcomeCity] = useState('Mumbai')

  // Custom alert form
  const [customAlert, setCustomAlert] = useState({
    title: 'Major Traffic Accident',
    description: 'Multi-vehicle collision blocking main highway lanes',
    location: 'Marine Drive, Mumbai, Maharashtra, India',
    severity: 'high' as 'low' | 'medium' | 'high' | 'critical',
    estimatedDelay: 30,
    affectedRadius: 1000
  })

  const sendTestEmail = async () => {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/alerts/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'test',
          data: {
            email: testEmail,
            name: testName
          }
        })
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: 'Network error occurred',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  const sendWelcomeEmail = async () => {
    setLoading(true)
    setResult(null)

    try {
      const newUser = {
        name: welcomeName,
        email: welcomeEmail,
        city: welcomeCity,
        country: 'India',
        joinDate: new Date().toISOString(),
        referralCode: 'MUMBAI2025'
      }

      const response = await fetch('/api/alerts/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'welcome',
          data: { user: newUser }
        })
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: 'Failed to send welcome email',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  const sendCustomAlert = async () => {
    setLoading(true)
    setResult(null)

    try {
      const alertData = {
        id: `custom-${Date.now()}`,
        title: customAlert.title,
        description: customAlert.description,
        location: {
          address: customAlert.location,
          lat: 18.9434,
          lng: 72.8249
        },
        severity: customAlert.severity,
        timestamp: new Date().toISOString(),
        estimatedDelay: customAlert.estimatedDelay,
        affectedRadius: customAlert.affectedRadius,
        emergencyServices: {
          police: customAlert.severity !== 'low',
          ambulance: customAlert.severity === 'high' || customAlert.severity === 'critical',
          fireService: customAlert.severity === 'critical'
        },
        trafficImpact: customAlert.severity === 'critical' 
          ? 'Severe traffic disruption - avoid area completely'
          : customAlert.severity === 'high'
          ? 'Major delays expected - seek alternative routes'  
          : customAlert.severity === 'medium'
          ? 'Moderate delays possible'
          : 'Minor traffic impact',
        alternativeRoutes: [
          'Take Western Express Highway',
          'Use Worli Sea Link route',
          'Consider local train services'
        ]
      }

      const response = await fetch('/api/alerts/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'accident',
          data: { alertData }
        })
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: 'Failed to send custom alert',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  const checkServiceStatus = async () => {
    setLoading(true)

    try {
      const response = await fetch('/api/alerts/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'status' })
      })

      const data = await response.json()
      setServiceStatus(data)
    } catch (error) {
      setServiceStatus({
        success: false,
        message: 'Failed to check service status',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  const severityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300', 
    high: 'bg-orange-100 text-orange-800 border-orange-300',
    critical: 'bg-red-100 text-red-800 border-red-300'
  }

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Test Email Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TestTube className="h-5 w-5" />
              Test Email Alert
            </CardTitle>
            <CardDescription>
              Send a test email to verify your alert system configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="testEmail">Recipient Email</Label>
                <Input
                  id="testEmail"
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="test@example.com"
                />
              </div>
              <div>
                <Label htmlFor="testName">Recipient Name</Label>
                <Input
                  id="testName"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="Test User"
                />
              </div>
            </div>
            <Button 
              onClick={sendTestEmail} 
              disabled={loading || !testEmail}
              className="w-full"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Mail className="h-4 w-4 mr-2" />
              )}
              Send Test Email
            </Button>
          </CardContent>
        </Card>

        {/* Welcome Email Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Welcome Email
            </CardTitle>
            <CardDescription>
              Send professional welcome email to new users
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="welcomeEmail">New User Email</Label>
                <Input
                  id="welcomeEmail"
                  type="email"
                  value={welcomeEmail}
                  onChange={(e) => setWelcomeEmail(e.target.value)}
                  placeholder="user@example.com"
                />
              </div>
              <div>
                <Label htmlFor="welcomeName">Full Name</Label>
                <Input
                  id="welcomeName"
                  value={welcomeName}
                  onChange={(e) => setWelcomeName(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="welcomeCity">City</Label>
                <Input
                  id="welcomeCity"
                  value={welcomeCity}
                  onChange={(e) => setWelcomeCity(e.target.value)}
                  placeholder="Mumbai"
                />
              </div>
            </div>
            <Button 
              onClick={sendWelcomeEmail} 
              disabled={loading || !welcomeEmail || !welcomeName}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Mail className="h-4 w-4 mr-2" />
              )}
              Send Welcome Email
            </Button>
          </CardContent>
        </Card>

        {/* Service Status Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Service Status
            </CardTitle>
            <CardDescription>
              Check email service configuration and connectivity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={checkServiceStatus} 
              disabled={loading}
              className="w-full mb-4"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Settings className="h-4 w-4 mr-2" />
              )}
              Check Service Status
            </Button>

            {serviceStatus && (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Configured:</span>
                  <Badge variant={serviceStatus.status?.configured ? "default" : "destructive"}>
                    {serviceStatus.status?.configured ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Connection:</span>
                  <Badge variant={serviceStatus.status?.connectionValid ? "default" : "destructive"}>
                    {serviceStatus.status?.connectionValid ? "Valid" : "Failed"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>SMTP Host:</span>
                  <span className="font-mono text-xs">{serviceStatus.status?.host}</span>
                </div>
                <div className="flex justify-between">
                  <span>Email User:</span>
                  <span className="font-mono text-xs">{serviceStatus.status?.user}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Custom Alert Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send Custom Alert
          </CardTitle>
          <CardDescription>
            Create and send a custom accident alert to all registered users
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="alertTitle">Alert Title</Label>
              <Input
                id="alertTitle"
                value={customAlert.title}
                onChange={(e) => setCustomAlert(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="alertSeverity">Severity</Label>
              <Select 
                value={customAlert.severity} 
                onValueChange={(value: 'low' | 'medium' | 'high' | 'critical') => 
                  setCustomAlert(prev => ({ ...prev, severity: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="alertDelay">Estimated Delay (minutes)</Label>
              <Input
                id="alertDelay"
                type="number"
                value={customAlert.estimatedDelay}
                onChange={(e) => setCustomAlert(prev => ({ ...prev, estimatedDelay: parseInt(e.target.value) || 0 }))}
              />
            </div>
            <div>
              <Label htmlFor="alertRadius">Affected Radius (meters)</Label>
              <Input
                id="alertRadius"
                type="number"
                value={customAlert.affectedRadius}
                onChange={(e) => setCustomAlert(prev => ({ ...prev, affectedRadius: parseInt(e.target.value) || 0 }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="alertLocation">Location</Label>
            <Input
              id="alertLocation"
              value={customAlert.location}
              onChange={(e) => setCustomAlert(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="alertDescription">Description</Label>
            <Textarea
              id="alertDescription"
              value={customAlert.description}
              onChange={(e) => setCustomAlert(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>

          <Button 
            onClick={sendCustomAlert} 
            disabled={loading || !customAlert.title || !customAlert.description}
            className="w-full"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <AlertCircle className="h-4 w-4 mr-2" />
            )}
            Send Emergency Alert to All Users
          </Button>
        </CardContent>
      </Card>

      {/* Result Display */}
      {result && (
        <Alert className={result.success ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}>
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
            ) : (
              <XCircle className="h-4 w-4 text-red-600 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <AlertTitle className={result.success ? 'text-green-800' : 'text-red-800'}>
                {result.success ? 'Success' : 'Failed'}
              </AlertTitle>
              <AlertDescription className={result.success ? 'text-green-700' : 'text-red-700'}>
                <div className="space-y-2">
                  <p>{result.message}</p>
                  
                  {result.results && (
                    <div className="text-sm">
                      <p><strong>Results:</strong></p>
                      <ul className="list-disc list-inside ml-2 space-y-1">
                        <li>✅ Successful: {result.results.successful}</li>
                        <li>❌ Failed: {result.results.failed}</li>
                        <li>📧 Total Recipients: {result.results.total}</li>
                      </ul>
                    </div>
                  )}
                  
                  {result.alert && (
                    <div className="mt-3 p-3 bg-white/50 rounded border text-xs">
                      <p><strong>Alert Details:</strong></p>
                      <p>ID: {result.alert.id}</p>
                      <p>Severity: <Badge className={severityColors[result.alert.severity as keyof typeof severityColors]}>{result.alert.severity}</Badge></p>
                      <p>Location: {result.alert.location.address}</p>
                    </div>
                  )}
                  
                  {result.error && (
                    <pre className="mt-2 p-2 bg-white/50 rounded text-xs overflow-x-auto">
                      {result.error}
                    </pre>
                  )}
                </div>
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Users className="h-5 w-5" />
            Emergency Alert System Info
          </CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700 text-sm space-y-2">
          <p><strong>Features:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Professional HTML email templates with mobile responsiveness</li>
            <li>Severity-based filtering (Low, Medium, High, Critical priority)</li>
            <li>Distance-based notification preferences (user configurable)</li>
            <li>Bulk email sending with rate limiting to prevent spam</li>
            <li>Emergency service dispatch status tracking</li>
            <li>Alternative route suggestions</li>
            <li>Real-time traffic impact assessment</li>
          </ul>
          <p className="mt-4"><strong>Current Mock Users:</strong> 3 registered recipients</p>
          <p><strong>Email Provider:</strong> Gmail SMTP (warlord9004@gmail.com)</p>
        </CardContent>
      </Card>
    </div>
  )
}