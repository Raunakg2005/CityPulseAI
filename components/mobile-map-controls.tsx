'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface MobileMapControlsProps {
  onLocationRequest: () => void
  isGettingLocation: boolean
  userLocation: { lat: number; lng: number } | null
  onToggleSearch: () => void
  isSearchVisible: boolean
}

export default function MobileMapControls({
  onLocationRequest,
  isGettingLocation,
  userLocation,
  onToggleSearch,
  isSearchVisible
}: MobileMapControlsProps) {
  return (
    <div className="lg:hidden">
      {/* Floating Action Buttons */}
      <div className="fixed bottom-4 left-4 z-30 flex flex-col gap-2">
        {/* My Location Button */}
        <Button
          onClick={onLocationRequest}
          disabled={isGettingLocation}
          size="sm"
          className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg p-0"
        >
          {isGettingLocation ? '🔄' : userLocation ? '🔵' : '📍'}
        </Button>
        
        {/* Search Toggle Button */}
        <Button
          onClick={onToggleSearch}
          size="sm"
          className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg p-0"
        >
          {isSearchVisible ? '×' : '🔍'}
        </Button>
      </div>

      {/* Bottom Sheet for Search - Mobile */}
      {isSearchVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-40 max-h-[70vh] bg-white dark:bg-gray-900 rounded-t-xl shadow-2xl border-t">
          <div className="p-4">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-4">🔍 Search Places</h3>
            {/* Search content will be passed as children */}
          </div>
        </div>
      )}
    </div>
  )
}