'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchPanelProps {
  onSearch: (query: string) => void
  onLocationRequest: () => void
  isSearching?: boolean
  isGettingLocation?: boolean
  userLocation?: { lat: number; lng: number } | null
  locationError?: string
  searchResults?: any[]
}

export default function SearchPanel({
  onSearch,
  onLocationRequest,
  isSearching = false,
  isGettingLocation = false,
  userLocation,
  locationError,
  searchResults = []
}: SearchPanelProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim())
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const quickSearches = [
    { label: '🍕 Restaurants', query: 'restaurants near me' },
    { label: '🏥 Hospitals', query: 'hospitals near me' },
    { label: '⛽ Gas Stations', query: 'gas stations near me' },
    { label: '🏪 ATM', query: 'atm near me' },
    { label: '🏫 Schools', query: 'schools near me' },
    { label: '🏨 Hotels', query: 'hotels near me' }
  ]

  return (
    <div className="w-full lg:w-80 flex flex-col gap-4">
      {/* AI Smart Search */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm lg:text-base flex items-center gap-2">
            🤖 AI Smart Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Find places near me..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 text-sm"
            />
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              size="sm"
            >
              {isSearching ? '🔄' : '🔍'}
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground hidden lg:block">
            Try: "coffee shops", "hospitals", "gas stations near me"
          </div>
          
          {/* Quick Search Buttons */}
          <div className="grid grid-cols-3 lg:grid-cols-2 gap-1">
            {quickSearches.map((item, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs h-8 justify-start"
                onClick={() => onSearch(item.query)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Location Services */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">📍 Location Services</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {!userLocation && !locationError && (
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-700 dark:text-blue-300 mb-2">
                📍 Enable location for better search results
              </p>
              <Button 
                size="sm" 
                variant="link" 
                className="h-auto p-0 text-xs"
                onClick={onLocationRequest}
                disabled={isGettingLocation}
              >
                {isGettingLocation ? 'Getting Location...' : 'Enable Location Services'}
              </Button>
            </div>
          )}
          
          {locationError && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-800">
              <p className="text-xs text-red-700 dark:text-red-300 mb-2">
                ❌ {locationError}
              </p>
              <Button 
                size="sm" 
                variant="link" 
                className="h-auto p-0 text-xs"
                onClick={onLocationRequest}
              >
                Try Again
              </Button>
            </div>
          )}
          
          {userLocation && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800">
              <p className="text-xs text-green-700 dark:text-green-300">
                ✅ Location detected: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">🎯 Search Results ({searchResults.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {searchResults.map((result, index) => (
                <div key={index} className="p-2 bg-gray-50 dark:bg-gray-900/50 rounded text-xs">
                  <div className="font-medium">{result.name || result.display_name}</div>
                  {result.distance && (
                    <div className="text-blue-600">
                      📍 {result.distance < 1000 
                        ? `${result.distance.toFixed(0)}m away`
                        : `${(result.distance/1000).toFixed(1)}km away`
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}