"use client"

import { useRef, useState } from "react"
import { MapPin, Star, Utensils, Camera, Building } from "lucide-react"

interface MapContainerProps {
  center: [number, number]
  userLocation: [number, number] | null
  selectedLocation: any
  activeRoute: any
  onLocationClick: (location: any) => void
}

export function MapContainer({
  center,
  userLocation,
  selectedLocation,
  activeRoute,
  onLocationClick,
}: MapContainerProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [locations, setLocations] = useState([
    {
      id: 1,
      name: "Gateway of India",
      type: "landmark",
      coordinates: [18.922, 72.8347],
      description: "Iconic monument and Mumbai's most famous landmark",
      rating: 4.5,
      historicalContext: "Built in 1924 to commemorate the visit of King George V and Queen Mary",
    },
    {
      id: 2,
      name: "Leopold Cafe",
      type: "restaurant",
      coordinates: [18.9067, 72.8147],
      description: "Historic cafe famous for its continental cuisine",
      rating: 4.2,
      cuisine: "Continental",
    },
    {
      id: 3,
      name: "Marine Drive",
      type: "attraction",
      coordinates: [18.9435, 72.8234],
      description: "The Queen's Necklace - Mumbai's scenic waterfront",
      rating: 4.7,
      historicalContext: "Built in the 1920s on reclaimed land",
    },
    {
      id: 4,
      name: "Chhatrapati Shivaji Terminus",
      type: "transport",
      coordinates: [18.9398, 72.8355],
      description: "UNESCO World Heritage railway station",
      rating: 4.4,
      historicalContext: "Victorian Gothic architecture from 1887",
    },
  ])

  const getLocationIcon = (type: string) => {
    switch (type) {
      case "restaurant":
        return Utensils
      case "landmark":
        return Camera
      case "transport":
        return Building
      case "attraction":
        return Star
      default:
        return MapPin
    }
  }

  const getLocationColor = (type: string) => {
    switch (type) {
      case "restaurant":
        return "bg-pirate-red"
      case "landmark":
        return "bg-treasure-gold"
      case "transport":
        return "bg-ocean-blue"
      case "attraction":
        return "bg-wood-brown"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div
      ref={mapRef}
      className="w-full h-full relative bg-gradient-to-br from-blue-100 to-blue-200 overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
          linear-gradient(45deg, rgba(251, 191, 36, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)
        `,
      }}
    >
      {/* Parchment-style map overlay */}
      <div className="absolute inset-0 opacity-20 parchment-texture"></div>

      {/* Grid lines for nautical chart effect */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#8B4513" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* User location marker */}
      {userLocation && (
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
          style={{
            left: `${50 + (userLocation[1] - center[1]) * 1000}%`,
            top: `${50 + (center[0] - userLocation[0]) * 1000}%`,
          }}
        >
          <div className="relative">
            <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
            <div className="absolute inset-0 w-6 h-6 bg-blue-500 rounded-full animate-ping opacity-75"></div>
          </div>
        </div>
      )}

      {/* Location markers */}
      {locations.map((location) => {
        const Icon = getLocationIcon(location.type)
        const colorClass = getLocationColor(location.type)

        return (
          <div
            key={location.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
            style={{
              left: `${50 + (location.coordinates[1] - center[1]) * 1000}%`,
              top: `${50 + (center[0] - location.coordinates[0]) * 1000}%`,
            }}
            onClick={() => onLocationClick(location)}
          >
            {/* Treasure marker */}
            <div
              className={`w-10 h-10 ${colorClass} rounded-full flex items-center justify-center shadow-lg border-2 border-white group-hover:scale-110 transition-transform treasure-glow`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>

            {/* Jolly Roger flag for selected location */}
            {selectedLocation?.id === location.id && (
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <div className="w-6 h-4 bg-black rounded-sm flex items-center justify-center">
                  <div className="text-white text-xs">☠️</div>
                </div>
                <div className="w-0.5 h-4 bg-wood-brown mx-auto"></div>
              </div>
            )}

            {/* Location name tooltip */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">{location.name}</div>
            </div>
          </div>
        )
      })}

      {/* Active route visualization */}
      {activeRoute && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
          <path
            d={`M ${activeRoute.start.x} ${activeRoute.start.y} Q ${activeRoute.control.x} ${activeRoute.control.y} ${activeRoute.end.x} ${activeRoute.end.y}`}
            stroke="#D70000"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10,5"
            className="animate-pulse"
          />
          {/* Route direction arrows */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#D70000" />
            </marker>
          </defs>
          <path
            d={`M ${activeRoute.start.x} ${activeRoute.start.y} Q ${activeRoute.control.x} ${activeRoute.control.y} ${activeRoute.end.x} ${activeRoute.end.y}`}
            stroke="transparent"
            strokeWidth="3"
            fill="none"
            markerEnd="url(#arrowhead)"
          />
        </svg>
      )}

      {/* Compass rose in corner */}
      <div className="absolute top-4 right-4 w-16 h-16 opacity-30">
        <svg viewBox="0 0 100 100" className="w-full h-full text-wood-brown">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M50,10 L55,45 L50,50 L45,45 Z" fill="currentColor" />
          <path d="M90,50 L55,55 L50,50 L55,45 Z" fill="currentColor" />
          <path d="M50,90 L45,55 L50,50 L55,55 Z" fill="currentColor" />
          <path d="M10,50 L45,45 L50,50 L45,55 Z" fill="currentColor" />
          <text x="50" y="20" textAnchor="middle" className="text-xs font-bold">
            N
          </text>
        </svg>
      </div>
    </div>
  )
}
