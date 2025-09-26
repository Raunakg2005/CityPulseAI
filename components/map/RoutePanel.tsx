'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface RouteInfo {
  distance?: string
  duration?: string
  estimatedArrival?: string
  source?: string
  avgSpeed?: string
  trafficInfo?: string
  steps?: Array<{
    instruction: string
    distance?: string
    duration?: string
  }>
  error?: string
}

interface RoutePanelProps {
  onGetDirections: (destination: string) => void
  onSelectDestination: (isSelecting: boolean) => void
  routeInfo?: RouteInfo | null
  isLoadingRoute?: boolean
  isSelectingDestination?: boolean
}

export default function RoutePanel({
  onGetDirections,
  onSelectDestination,
  routeInfo,
  isLoadingRoute = false,
  isSelectingDestination = false
}: RoutePanelProps) {
  const [destination, setDestination] = useState('')

  const handleGetDirections = () => {
    if (destination.trim()) {
      onGetDirections(destination.trim())
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleGetDirections()
    }
  }

  const hasRouteInfo = routeInfo && !routeInfo.error

  return (
    <div className="space-y-4">
      {/* Compact Input Section - Always visible */}
      <Card className={hasRouteInfo ? "border-blue-200 bg-blue-50/50 dark:bg-blue-950/20" : ""}>
        <CardHeader className={`pb-2 ${hasRouteInfo ? "bg-gradient-to-r from-blue-500/10 to-green-500/10" : ""}`}>
          <CardTitle className="text-sm lg:text-base flex items-center gap-2">
            🧭 Get Directions
            {hasRouteInfo && (
              <Badge variant="secondary" className="ml-auto">
                Route Active
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Enter destination..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button
                size="sm"
                variant={isSelectingDestination ? "default" : "outline"}
                onClick={() => onSelectDestination(!isSelectingDestination)}
                className="px-3 flex-shrink-0"
              >
                {isSelectingDestination ? '📍 Map' : '🗺️ Pick'}
              </Button>
            </div>
            
            {isSelectingDestination && (
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  📌 Click anywhere on the map to select your destination
                </p>
              </div>
            )}
            
            <Button 
              className="w-full" 
              onClick={handleGetDirections}
              disabled={!destination.trim() || isLoadingRoute}
            >
              {isLoadingRoute ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Planning Route...
                </>
              ) : (
                '🚗 Get Directions'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Route Information */}
      {routeInfo && !routeInfo.error && (
        <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/50 to-green-50/50 dark:from-blue-950/50 dark:to-green-950/50">
          <CardHeader className="pb-3 bg-gradient-to-r from-blue-500 via-blue-600 to-green-500 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20 backdrop-blur-sm"></div>
            
            <CardTitle className="relative text-lg lg:text-xl">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                {/* Left side - Route title */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl">🛣️</span>
                  </div>
                  <div>
                    <div className="font-bold text-white">Best Route Found</div>
                    {routeInfo.source && (
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs">
                          Powered by {routeInfo.source}
                        </Badge>
                        {routeInfo.trafficInfo && (
                          <Badge variant="secondary" className="bg-green-500/20 text-white border-green-300/30 text-xs">
                            {routeInfo.trafficInfo}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-4 space-y-4">
            {/* Compact Stats Section */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="bg-white dark:bg-gray-800 rounded-md p-1.5 text-center shadow-sm border">
                <div className="text-sm font-bold text-blue-600 dark:text-blue-400 leading-tight">
                  {routeInfo.distance}
                </div>
                <div className="text-[9px] text-gray-600 dark:text-gray-400 mt-0.5 leading-tight">
                  📏 Distance
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-md p-1.5 text-center shadow-sm border">
                <div className="text-sm font-bold text-green-600 dark:text-green-400 leading-tight">
                  {routeInfo.duration}
                </div>
                <div className="text-[9px] text-gray-600 dark:text-gray-400 mt-0.5 leading-tight">
                  ⏱️ Travel Time
                </div>
              </div>
              {routeInfo.avgSpeed && (
                <div className="bg-white dark:bg-gray-800 rounded-md p-1.5 text-center shadow-sm border">
                  <div className="text-sm font-bold text-purple-600 dark:text-purple-400 leading-tight">
                    {routeInfo.avgSpeed}
                  </div>
                  <div className="text-[9px] text-gray-600 dark:text-gray-400 mt-0.5 leading-tight">
                    🚗 Avg Speed
                  </div>
                </div>
              )}
              {routeInfo.estimatedArrival && (
                <div className="bg-white dark:bg-gray-800 rounded-md p-1.5 text-center shadow-sm border">
                  <div className="text-xs font-bold text-orange-600 dark:text-orange-400 font-mono leading-tight">
                    {routeInfo.estimatedArrival}
                  </div>
                  <div className="text-[9px] text-gray-600 dark:text-gray-400 mt-0.5 leading-tight">
                    🕐 ETA
                  </div>
                </div>
              )}
            </div>
            
            <Separator />
            
            {/* Turn-by-turn Directions - Completely redesigned */}
            {routeInfo.steps && routeInfo.steps.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-1">
                    <span>📋</span>
                    Directions
                  </h3>
                  <Badge variant="outline" className="text-[10px] px-1 py-0">
                    {routeInfo.steps.length} steps
                  </Badge>
                </div>
                
                {/* Compact Scrollable Directions */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border">
                  <ScrollArea className="h-48 md:h-60 lg:h-72 overflow-y-auto">
                    <div className="p-2 space-y-2">
                      {routeInfo.steps.map((step: any, index: number) => (
                        <div key={index} className="relative">
                          <div className="flex items-start gap-2 p-2 rounded-md bg-white dark:bg-gray-800 border shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-200 dark:hover:border-blue-700">
                            {/* Compact Step Number */}
                            <div className="flex-shrink-0 relative">
                              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                                {index + 1}
                              </div>
                              {/* Compact Timeline connector */}
                              {routeInfo.steps && index < routeInfo.steps.length - 1 && (
                                <div className="absolute top-7 left-1/2 w-px h-4 bg-blue-300 transform -translate-x-1/2"></div>
                              )}
                            </div>
                            
                            {/* Compact Step Content */}
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="font-medium text-gray-900 dark:text-gray-100 leading-snug text-xs">
                                {step.instruction}
                              </div>
                              
                              {(step.distance || step.duration) && (
                                <div className="flex flex-wrap gap-1">
                                  {step.distance && (
                                    <span className="inline-flex items-center gap-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full text-[10px] font-medium">
                                      <span>📐</span>
                                      {step.distance}
                                    </span>
                                  )}
                                  {step.duration && (
                                    <span className="inline-flex items-center gap-0.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full text-[10px] font-medium">
                                      <span>⏱️</span>
                                      {step.duration}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* Compact destination marker */}
                      <div className="flex items-center justify-center pt-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-sm">🎯</span>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </div>
                
                {/* Compact Route Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-md p-2 border border-blue-200 dark:border-blue-700">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white">
                        <span className="text-xs">🏁</span>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                          {routeInfo.steps?.length || 0} steps total
                        </div>
                        <div className="text-[10px] text-gray-600 dark:text-gray-400">
                          {routeInfo.distance} • {routeInfo.duration}
                        </div>
                      </div>
                    </div>
                    {routeInfo.estimatedArrival && (
                      <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded border text-center">
                        <div className="text-[9px] text-gray-600 dark:text-gray-400">ETA</div>
                        <div className="text-[10px] font-bold text-green-600 dark:text-green-400 font-mono">
                          {routeInfo.estimatedArrival}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
      
      {/* Route Error */}
      {routeInfo && routeInfo.error && (
        <Card className="border-red-200 dark:border-red-800">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <span>⚠️</span>
              <span className="text-sm">{routeInfo.error}</span>
            </div>
          </CardContent>
        </Card>
      )}
      

    </div>
  )
}