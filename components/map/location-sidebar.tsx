"use client"

import {
  ParchmentCard,
  ParchmentCardContent,
  ParchmentCardHeader,
  ParchmentCardTitle,
} from "@/components/ui/parchment-card"
import { PirateButton } from "@/components/ui/pirate-button"
import { Badge } from "@/components/ui/badge"
import { X, Star, MapPin, Clock, Navigation, Bookmark, Share2 } from "lucide-react"

interface LocationSidebarProps {
  location: any
  onClose: () => void
  onNavigate: (route: any) => void
}

export function LocationSidebar({ location, onClose, onNavigate }: LocationSidebarProps) {
  const handleNavigate = () => {
    // Generate mock route
    const mockRoute = {
      id: Date.now(),
      destination: location.name,
      duration: "15 mins",
      distance: "2.3 km",
      start: { x: 200, y: 300 },
      control: { x: 400, y: 200 },
      end: { x: 600, y: 400 },
      steps: [
        "Head northeast on Marine Drive",
        "Turn right onto Colaba Causeway",
        "Continue straight for 1.2 km",
        "Destination will be on your right",
      ],
    }
    onNavigate(mockRoute)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "restaurant":
        return "bg-pirate-red"
      case "landmark":
        return "bg-treasure-gold text-black"
      case "transport":
        return "bg-ocean-blue"
      case "attraction":
        return "bg-wood-brown"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="h-full bg-background border-l border-border overflow-y-auto">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={`${getTypeColor(location.type)} text-white`}>
                {location.type.charAt(0).toUpperCase() + location.type.slice(1)}
              </Badge>
              {location.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-treasure-gold text-treasure-gold" />
                  <span className="text-sm font-medium">{location.rating}</span>
                </div>
              )}
            </div>
            <h2 className="font-pirate text-2xl text-pirate-red">{location.name}</h2>
          </div>
          <PirateButton variant="ghost" size="sm" onClick={onClose} className="md:hidden">
            <X className="w-4 h-4" />
          </PirateButton>
        </div>

        {/* Location Image */}
        <div className="w-full h-48 bg-gradient-to-br from-sea-foam to-ocean-blue rounded-lg mb-6 flex items-center justify-center overflow-hidden">
          <img
            src={`/.jpg?height=200&width=300&query=${encodeURIComponent(location.name + " Mumbai landmark")}`}
            alt={location.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Description */}
        <ParchmentCard className="mb-6">
          <ParchmentCardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{location.description}</p>

            {location.historicalContext && (
              <div className="border-t pt-3">
                <h4 className="font-medium text-pirate-red mb-2 flex items-center gap-2">
                  📜 Robin's Historical Notes
                </h4>
                <p className="text-sm text-muted-foreground italic leading-relaxed">{location.historicalContext}</p>
              </div>
            )}

            {location.cuisine && (
              <div className="border-t pt-3 mt-3">
                <h4 className="font-medium text-pirate-red mb-2 flex items-center gap-2">
                  👨‍🍳 Sanji's Recommendation
                </h4>
                <Badge variant="outline">{location.cuisine}</Badge>
              </div>
            )}
          </ParchmentCardContent>
        </ParchmentCard>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span>2.3 km away</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>15 min walk</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <PirateButton className="w-full" onClick={handleNavigate}>
            <Navigation className="w-4 h-4 mr-2" />
            Chart Course Here
          </PirateButton>

          <div className="grid grid-cols-2 gap-3">
            <PirateButton variant="outline" size="sm">
              <Bookmark className="w-4 h-4 mr-2" />
              Save Treasure
            </PirateButton>
            <PirateButton variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </PirateButton>
          </div>
        </div>

        {/* Crew Insights */}
        <ParchmentCard className="mt-6">
          <ParchmentCardHeader className="pb-3">
            <ParchmentCardTitle className="text-lg">Crew Insights</ParchmentCardTitle>
          </ParchmentCardHeader>
          <ParchmentCardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-ocean-blue rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">🧭</span>
              </div>
              <div>
                <p className="text-sm font-medium">Nami's Navigation Tip</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Best approached from Marine Drive during sunset for scenic views.
                </p>
              </div>
            </div>

            {location.type === "restaurant" && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-pirate-red rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">👨‍🍳</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Sanji's Food Tip</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Try their signature dish - it's prepared with authentic local spices!
                  </p>
                </div>
              </div>
            )}
          </ParchmentCardContent>
        </ParchmentCard>
      </div>
    </div>
  )
}
