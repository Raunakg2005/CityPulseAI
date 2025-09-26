"use client"

import { useState, useEffect } from "react"
import { MapContainer } from "@/components/map/map-container"
import { MapHeader } from "@/components/map/map-header"
import { LocationSidebar } from "@/components/map/location-sidebar"
import { RoutePanel } from "@/components/map/route-panel"
import { FloatingCompass } from "@/components/map/floating-compass"
import { AlertPanel } from "@/components/real-time/alert-panel"
import { WeatherWidget } from "@/components/real-time/weather-widget"
import { TransportStatus } from "@/components/real-time/transport-status"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { PirateButton } from "@/components/ui/pirate-button"
import { Menu, X } from "lucide-react"

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<any>(null)
  const [activeRoute, setActiveRoute] = useState<any>(null)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([19.076, 72.8777]) // Mumbai coordinates
  const [showMobileWidgets, setShowMobileWidgets] = useState(false)

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [position.coords.latitude, position.coords.longitude]
          setUserLocation(coords)
          setMapCenter(coords)
          console.log("[v0] User location obtained:", coords)
        },
        (error) => {
          console.error("Error getting location:", error)
          setMapCenter([19.076, 72.8777])
        },
      )
    }
  }, [])

  return (
    <div className="h-screen flex flex-col bg-sea-foam/10 pb-16 md:pb-0">
      <MapHeader onLocationSelect={setSelectedLocation} onRouteGenerate={setActiveRoute} />

      <div className="flex-1 flex relative overflow-hidden">
        {/* Main map area */}
        <div className="flex-1 relative">
          <MapContainer
            center={mapCenter}
            userLocation={userLocation}
            selectedLocation={selectedLocation}
            activeRoute={activeRoute}
            onLocationClick={setSelectedLocation}
          />

          <div className="hidden md:block absolute top-4 left-4 space-y-4 z-10 max-w-sm">
            <AlertPanel />
            <WeatherWidget />
            <TransportStatus />
          </div>

          <div className="md:hidden absolute top-4 left-4 z-20">
            <PirateButton
              variant="outline"
              size="sm"
              onClick={() => setShowMobileWidgets(!showMobileWidgets)}
              className="bg-parchment/95 backdrop-blur-sm shadow-lg border-pirate-red/20"
            >
              {showMobileWidgets ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </PirateButton>
          </div>

          {showMobileWidgets && (
            <>
              <div className="md:hidden fixed inset-0 bg-black/30 z-15" onClick={() => setShowMobileWidgets(false)} />
              <div className="md:hidden absolute top-16 left-4 right-4 bottom-20 z-20 space-y-3 overflow-y-auto">
                <div className="bg-parchment/98 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-pirate-red/20">
                  <AlertPanel />
                </div>
                <div className="bg-parchment/98 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-pirate-red/20">
                  <WeatherWidget />
                </div>
                <div className="bg-parchment/98 backdrop-blur-sm rounded-lg p-3 shadow-xl border border-pirate-red/20">
                  <TransportStatus />
                </div>
              </div>
            </>
          )}

          <FloatingCompass
            onCenterMap={() => {
              if (userLocation) {
                setMapCenter(userLocation)
              }
            }}
          />

          {activeRoute && (
            <div className="absolute bottom-20 md:bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 md:w-96 z-10">
              <RoutePanel route={activeRoute} onClose={() => setActiveRoute(null)} />
            </div>
          )}
        </div>

        {selectedLocation && (
          <>
            <div className="md:hidden fixed inset-0 bg-black/50 z-25" onClick={() => setSelectedLocation(null)} />
            <div className="fixed md:relative inset-y-0 right-0 w-full max-w-sm md:max-w-none md:w-80 lg:w-96 flex-shrink-0 border-l border-border bg-parchment z-30 md:z-auto">
              <LocationSidebar
                location={selectedLocation}
                onClose={() => setSelectedLocation(null)}
                onNavigate={(route) => setActiveRoute(route)}
              />
            </div>
          </>
        )}
      </div>

      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  )
}
