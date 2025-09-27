"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useTraffic } from "@/hooks/use-traffic"
import { config } from "@/lib/config"
import {
  Car,
  AlertTriangle,
  Construction,
  Clock,
  Navigation,
  TrendingDown,
  TrendingUp,
  Minus,
  RefreshCw,
  MapPin
} from "lucide-react"
import { cn } from "@/lib/utils"

export function TrafficDashboard() {
  const { data: trafficData, isLoading, error } = useTraffic({
    lat: config.maps.defaultLocation.lat,
    lng: config.maps.defaultLocation.lng,
    radius: 10000, // 10km radius
    enabled: true
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'text-red-600 bg-red-100 border-red-200'
      case 'HIGH':
        return 'text-orange-600 bg-orange-100 border-orange-200'
      case 'MODERATE':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200'
      default:
        return 'text-blue-600 bg-blue-100 border-blue-200'
    }
  }

  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'SEVERE':
        return 'text-red-600'
      case 'HEAVY':
        return 'text-orange-600'
      case 'MODERATE':
        return 'text-yellow-600'
      default:
        return 'text-green-600'
    }
  }

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'ACCIDENT':
        return <AlertTriangle className="h-4 w-4" />
      case 'CONSTRUCTION':
        return <Construction className="h-4 w-4" />
      case 'ROAD_CLOSURE':
        return <Navigation className="h-4 w-4" />
      default:
        return <Car className="h-4 w-4" />
    }
  }

  if (error) {
    return (
      <Card className="border-2 border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            <span>Traffic Data Error</span>
          </CardTitle>
          <CardDescription>Unable to load traffic information: {error}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Traffic Overview */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Car className="h-5 w-5 text-primary" />
                <span>Mumbai Traffic Overview</span>
              </CardTitle>
              <CardDescription>Real-time traffic conditions powered by TomTom</CardDescription>
            </div>
            {isLoading && (
              <RefreshCw className="h-4 w-4 animate-spin text-muted-foreground" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          {trafficData && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg border">
                <div className="text-2xl font-bold text-primary">
                  {trafficData.summary.totalIncidents}
                </div>
                <p className="text-sm text-muted-foreground">Total Incidents</p>
              </div>
              
              <div className="text-center p-3 rounded-lg border">
                <div className="text-2xl font-bold text-destructive">
                  {trafficData.summary.criticalIncidents}
                </div>
                <p className="text-sm text-muted-foreground">Critical Issues</p>
              </div>
              
              <div className="text-center p-3 rounded-lg border">
                <div className="text-2xl font-bold text-orange-600">
                  {trafficData.summary.averageDelay}m
                </div>
                <p className="text-sm text-muted-foreground">Avg Delay</p>
              </div>
              
              <div className="text-center p-3 rounded-lg border">
                <div className={cn("text-2xl font-bold", getCongestionColor(trafficData.summary.congestionLevel))}>
                  {trafficData.summary.congestionLevel}
                </div>
                <p className="text-sm text-muted-foreground">Traffic Level</p>
              </div>
            </div>
          )}
          
          {!trafficData && !isLoading && (
            <div className="text-center py-8 text-muted-foreground">
              <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No traffic data available</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Traffic Incidents */}
      {trafficData && trafficData.incidents.length > 0 && (
        <Card className="border-2 border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <span>Active Traffic Incidents</span>
            </CardTitle>
            <CardDescription>Current incidents affecting traffic flow</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trafficData.incidents.slice(0, 5).map((incident) => (
                <div key={incident.id} className="flex items-start justify-between p-3 rounded-lg border">
                  <div className="flex items-start space-x-3">
                    <div className={cn("p-2 rounded-lg", getSeverityColor(incident.severity))}>
                      {getIncidentIcon(incident.type)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-medium">{incident.description}</h4>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{incident.location.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{incident.delay}m delay</span>
                        </div>
                        {incident.distance > 0 && (
                          <div className="flex items-center space-x-1">
                            <Navigation className="h-3 w-3" />
                            <span>{(incident.distance / 1000).toFixed(1)}km away</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <Badge variant={incident.severity === 'CRITICAL' ? 'destructive' : 'secondary'} className="text-xs">
                    {incident.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Traffic Flow */}
      {trafficData && trafficData.flows.length > 0 && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span>Traffic Flow Analysis</span>
            </CardTitle>
            <CardDescription>Current speed and congestion on major routes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trafficData.flows.map((flow, index) => {
                const speedRatio = flow.currentSpeed / flow.freeFlowSpeed
                const congestionLevel = flow.congestionLevel
                
                return (
                  <div key={index} className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium">{flow.roadName}</h4>
                      <Badge variant="outline" className={cn("text-xs", getCongestionColor(congestionLevel))}>
                        {congestionLevel}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Car className="h-3 w-3 text-muted-foreground" />
                          <span>{flow.currentSpeed} km/h</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-muted-foreground">Normal:</span>
                          <span>{flow.freeFlowSpeed} km/h</span>
                        </div>
                        {flow.delay > 0 && (
                          <div className="flex items-center space-x-1 text-orange-600">
                            <Clock className="h-3 w-3" />
                            <span>+{flow.delay}m</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center">
                        {speedRatio > 0.8 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : speedRatio > 0.5 ? (
                          <Minus className="h-4 w-4 text-yellow-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                    </div>
                    
                    {/* Speed bar */}
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            speedRatio > 0.8 ? "bg-green-500" :
                            speedRatio > 0.5 ? "bg-yellow-500" : "bg-red-500"
                          )}
                          style={{ width: `${Math.max(speedRatio * 100, 10)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}