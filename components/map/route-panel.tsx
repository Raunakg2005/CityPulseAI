"use client"

import {
  ParchmentCard,
  ParchmentCardContent,
  ParchmentCardHeader,
  ParchmentCardTitle,
} from "@/components/ui/parchment-card"
import { PirateButton } from "@/components/ui/pirate-button"
import { Badge } from "@/components/ui/badge"
import { X, Clock, MapPin, Navigation, AlertTriangle, Zap } from "lucide-react"

interface RoutePanelProps {
  route: any
  onClose: () => void
}

export function RoutePanel({ route, onClose }: RoutePanelProps) {
  return (
    <ParchmentCard className="w-full bg-background/95 backdrop-blur-sm shadow-2xl">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-pirate text-lg text-pirate-red">Route to {route.destination}</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{route.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{route.distance}</span>
              </div>
            </div>
          </div>
          <PirateButton variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </PirateButton>
        </div>

        {/* Route Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <ParchmentCard className="cursor-pointer hover:ring-2 hover:ring-pirate-red transition-all">
            <ParchmentCardContent className="p-3">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-pirate-red text-white">Fastest</Badge>
                <Zap className="w-4 h-4 text-treasure-gold" />
              </div>
              <p className="text-sm font-medium">15 mins</p>
              <p className="text-xs text-muted-foreground">Via Marine Drive</p>
            </ParchmentCardContent>
          </ParchmentCard>

          <ParchmentCard className="cursor-pointer hover:ring-2 hover:ring-ocean-blue transition-all">
            <ParchmentCardContent className="p-3">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-ocean-blue text-white">Scenic</Badge>
                <span className="text-sm">🌊</span>
              </div>
              <p className="text-sm font-medium">22 mins</p>
              <p className="text-xs text-muted-foreground">Coastal route</p>
            </ParchmentCardContent>
          </ParchmentCard>

          <ParchmentCard className="cursor-pointer hover:ring-2 hover:ring-wood-brown transition-all">
            <ParchmentCardContent className="p-3">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-wood-brown text-white">Public</Badge>
                <span className="text-sm">🚇</span>
              </div>
              <p className="text-sm font-medium">18 mins</p>
              <p className="text-xs text-muted-foreground">Metro + Walk</p>
            </ParchmentCardContent>
          </ParchmentCard>
        </div>

        {/* Live Alerts */}
        <div className="mb-4">
          <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Zoro's Safety Alert</p>
              <p className="text-xs text-yellow-700">
                Heavy traffic reported on Colaba Causeway. Consider alternate route.
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-step directions */}
        <ParchmentCard>
          <ParchmentCardHeader className="pb-3">
            <ParchmentCardTitle className="text-base flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              Nami's Navigation Instructions
            </ParchmentCardTitle>
          </ParchmentCardHeader>
          <ParchmentCardContent className="space-y-3 max-h-32 overflow-y-auto">
            {route.steps.map((step: string, index: number) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-ocean-blue text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-sm">{step}</p>
              </div>
            ))}
          </ParchmentCardContent>
        </ParchmentCard>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
          <PirateButton className="flex-1">
            <Navigation className="w-4 h-4 mr-2" />
            Start Navigation
          </PirateButton>
          <PirateButton variant="outline">Share Route</PirateButton>
        </div>
      </div>
    </ParchmentCard>
  )
}
