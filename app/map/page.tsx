'use client'

import { useState, useRef, useEffect } from 'react'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import MapContainer, { MapHandle } from '@/components/map/MapContainer'
import SearchPanel from '@/components/map/SearchPanel'
import RoutePanel from '@/components/map/RoutePanel'
import MapClickHandler from '@/components/map/MapClickHandler'
import AgentZoroSidebar from '@/components/agent-zoro-sidebar'

interface UserLocation {
  lat: number
  lng: number
}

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

export default function MapPage() {
  // Map state
  const mapRef = useRef<MapHandle>(null)
  const mapInstanceRef = useRef<any>(null)
  
  // Location state
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null)
  const [locationError, setLocationError] = useState<string>('')
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  
  // Search state
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  
  // Route state
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null)
  const [isLoadingRoute, setIsLoadingRoute] = useState(false)
  const [isSelectingDestination, setIsSelectingDestination] = useState(false)
  
  // Agent Zoro sidebar state
  const [isAgentSidebarVisible, setIsAgentSidebarVisible] = useState(false)

  // Auto-detect location on page load
  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser')
      console.error('❌ Geolocation not supported')
      return
    }

    setIsGettingLocation(true)
    setLocationError('')
    console.log('🔍 Requesting location permission...')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }
        setUserLocation(newLocation)
        setIsGettingLocation(false)
        
        console.log(`✅ Location detected: ${newLocation.lat}, ${newLocation.lng}`)
        console.log(`📍 Accuracy: ${position.coords.accuracy}m`)
        
        // Wait for map to be ready before adding marker
        setTimeout(() => {
          if (mapRef.current) {
            mapRef.current.setView(newLocation.lat, newLocation.lng, 15)
            
            // Clear any existing user markers first
            mapRef.current.clearMarkers('user')
            
            // Add user location marker with a distinctive icon
            mapRef.current.addMarker(newLocation.lat, newLocation.lng, {
              type: 'user',
              html: '�', // Blue circle for current location
              popup: `
                <div class="p-3">
                  <h3 class="font-bold text-blue-600">📍 Your Location</h3>
                  <p class="text-xs mt-1">Lat: ${newLocation.lat.toFixed(6)}</p>
                  <p class="text-xs">Lng: ${newLocation.lng.toFixed(6)}</p>
                  <p class="text-xs text-gray-600">Accuracy: ${position.coords.accuracy?.toFixed(0)}m</p>
                </div>
              `
            })
            
            console.log('🔵 User location marker added to map')
          } else {
            console.log('⚠️ Map not ready yet, will retry...')
            // Retry after map is ready
            setTimeout(() => {
              if (mapRef.current) {
                mapRef.current.setView(newLocation.lat, newLocation.lng, 15)
                mapRef.current.clearMarkers('user')
                mapRef.current.addMarker(newLocation.lat, newLocation.lng, {
                  type: 'user',
                  html: '🔵',
                  popup: `
                    <div class="p-3">
                      <h3 class="font-bold text-blue-600">📍 Your Location</h3>
                      <p class="text-xs mt-1">Lat: ${newLocation.lat.toFixed(6)}</p>
                      <p class="text-xs">Lng: ${newLocation.lng.toFixed(6)}</p>
                      <p class="text-xs text-gray-600">Accuracy: ${position.coords.accuracy?.toFixed(0)}m</p>
                    </div>
                  `
                })
                console.log('🔵 User location marker added (retry)')
              }
            }, 1000)
          }
        }, 500) // Small delay to ensure map is ready
      },
      (error) => {
        let errorMessage = 'Unknown location error'
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = '📍 Location access denied. Please enable location permissions in your browser settings and refresh the page.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = '📍 Location information is unavailable. Please check your device settings.'
            break
          case error.TIMEOUT:
            errorMessage = '📍 Location request timed out. Click the location button to try again.'
            break
        }
        
        setLocationError(errorMessage)
        setIsGettingLocation(false)
        console.error(`❌ Geolocation error [${error.code}]: ${errorMessage}`)
        console.error('Full error:', error)
        
        // Show user-friendly message
        console.log('💡 Tip: You can still search for places and get directions by allowing location access when prompted.')
      },
      {
        enableHighAccuracy: true,
        timeout: 15000, // Increased timeout
        maximumAge: 60000 // 1 minute cache
      }
    )
  }

  const handleSearch = async (query: string) => {
    if (!query.trim()) return
    
    setIsSearching(true)
    setSearchResults([])
    
    try {
      // Clear existing search markers
      if (mapRef.current) {
        mapRef.current.clearMarkers('search')
      }
      
      // Use user location or default to Mumbai
      const searchLat = userLocation?.lat || 19.0760
      const searchLng = userLocation?.lng || 72.8777
      
      console.log(`🔍 Searching for: "${query}" near ${searchLat}, ${searchLng}`)
      
      // Enhanced search with proper location bounds
      const searchRadius = 0.05 // ~5km radius in degrees
      const boundingBox = [
        searchLng - searchRadius, // left
        searchLat - searchRadius, // bottom  
        searchLng + searchRadius, // right
        searchLat + searchRadius  // top
      ].join(',')
      
      // Use bounded search with viewbox for better local results
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&viewbox=${boundingBox}&bounded=1&addressdetails=1&limit=20&countrycodes=IN`
      )
      const data = await response.json()
      
      if (data.length === 0) {
        // Fallback to wider search if no results found
        console.log('🔍 No local results, searching wider area...')
        const fallbackResponse = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ' near me')}&lat=${searchLat}&lon=${searchLng}&addressdetails=1&limit=15&countrycodes=IN`
        )
        const fallbackData = await fallbackResponse.json()
        
        const places = fallbackData
          .map((place: any) => ({
            name: place.display_name.split(',')[0],
            fullName: place.display_name,
            lat: parseFloat(place.lat),
            lon: parseFloat(place.lon),
            distance: calculateDistance(searchLat, searchLng, parseFloat(place.lat), parseFloat(place.lon)),
            type: 'search',
            category: place.class || 'place'
          }))
          .filter((place: any) => place.distance < 50000) // Filter to within 50km
          .sort((a: any, b: any) => a.distance - b.distance) // Sort by distance
        
        setSearchResults(places)
        
        if (places.length === 0) {
          console.log('❌ No nearby results found')
          return
        }
      } else {
        const places = data
          .map((place: any) => ({
            name: place.display_name.split(',')[0],
            fullName: place.display_name,
            lat: parseFloat(place.lat),
            lon: parseFloat(place.lon),
            distance: calculateDistance(searchLat, searchLng, parseFloat(place.lat), parseFloat(place.lon)),
            type: 'search',
            category: place.class || 'place'
          }))
          .sort((a: any, b: any) => a.distance - b.distance) // Sort by distance
        
        setSearchResults(places)
      }
      
      // Get the current search results for marker placement
      const currentPlaces = searchResults.length > 0 ? searchResults : data.length > 0 ? 
        data.map((place: any) => ({
          name: place.display_name.split(',')[0],
          fullName: place.display_name,
          lat: parseFloat(place.lat),
          lon: parseFloat(place.lon),
          distance: calculateDistance(searchLat, searchLng, parseFloat(place.lat), parseFloat(place.lon)),
          type: 'search',
          category: place.class || 'place'
        })) : []
      
      // Add markers for found places
      currentPlaces.forEach((place: any, index: number) => {
        if (mapRef.current) {
          const placeIcon = getPlaceIcon(query.toLowerCase())
          mapRef.current.addMarker(place.lat, place.lon, {
            type: 'search',
            html: placeIcon,
            popup: `
              <div class="p-3 min-w-[200px]">
                <h3 class="font-bold text-sm mb-2">${placeIcon} ${place.name}</h3>
                <p class="text-xs text-blue-600 mb-2">📍 ${place.distance < 1000 ? place.distance.toFixed(0) + 'm' : (place.distance/1000).toFixed(1) + 'km'} away</p>
                <div class="flex gap-2">
                  <button onclick="window.getDirectionsToPlace(${place.lat}, ${place.lon}, '${place.name.replace(/'/g, "\\'")}', ${place.distance})" 
                          class="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 flex-1">
                    🧭 Get Directions
                  </button>
                  <button onclick="window.centerOnPlace(${place.lat}, ${place.lon})" 
                          class="px-2 py-1 bg-gray-500 text-white rounded text-xs hover:bg-gray-600">
                    📍
                  </button>
                </div>
              </div>
            `
          })
        }
      })
      
      console.log(`✅ Found ${currentPlaces.length} places nearby`)
      
    } catch (error) {
      console.error('Search failed:', error)
    }
    
    setIsSearching(false)
  }

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = lat1 * Math.PI/180
    const φ2 = lat2 * Math.PI/180
    const Δφ = (lat2-lat1) * Math.PI/180
    const Δλ = (lon2-lon1) * Math.PI/180

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

    return R * c
  }

  const getPlaceIcon = (query: string): string => {
    const q = query.toLowerCase()
    if (q.includes('restaurant') || q.includes('food') || q.includes('pizza') || q.includes('cafe')) return '🍕'
    if (q.includes('hospital') || q.includes('medical') || q.includes('clinic')) return '🏥'
    if (q.includes('gas') || q.includes('fuel') || q.includes('petrol')) return '⛽'
    if (q.includes('atm') || q.includes('bank') || q.includes('money')) return '🏪'
    if (q.includes('school') || q.includes('college') || q.includes('education')) return '🏫'
    if (q.includes('hotel') || q.includes('lodge') || q.includes('accommodation')) return '🏨'
    if (q.includes('pharmacy') || q.includes('medicine')) return '💊'
    if (q.includes('shopping') || q.includes('mall') || q.includes('store')) return '🛍️'
    if (q.includes('police') || q.includes('station')) return '🚔'
    if (q.includes('coffee') || q.includes('cafe')) return '☕'
    return '📍'
  }

  const handleGetDirections = async (destination: string) => {
    // Try to get current location if not available
    if (!userLocation) {
      console.log('🔍 User location not available, attempting to get location...')
      setLocationError('')
      
      return new Promise<void>((resolve, reject) => {
        if (!navigator.geolocation) {
          const error = '📍 Geolocation is not supported by this browser'
          setLocationError(error)
          alert(error)
          reject(error)
          return
        }

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const newLocation = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
            setUserLocation(newLocation)
            console.log('✅ Location obtained for directions:', newLocation)
            
            // Now get directions with the new location
            try {
              setIsLoadingRoute(true)
              
              const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1`
              )
              const data = await response.json()
              
              if (data.length === 0) {
                setRouteInfo({ error: 'Destination not found. Please try a different search.' })
                setIsLoadingRoute(false)
                return
              }
              
              const destLat = parseFloat(data[0].lat)
              const destLon = parseFloat(data[0].lon)
              
              await planRoute([newLocation.lat, newLocation.lng], [destLat, destLon])
              setIsLoadingRoute(false)
              resolve()
            } catch (error) {
              console.error('Direction planning failed:', error)
              setRouteInfo({ error: 'Failed to plan route. Please try again.' })
              setIsLoadingRoute(false)
              reject(error)
            }
          },
          (error) => {
            let errorMessage = '📍 Please enable location services to get directions!'
            
            switch (error.code) {
              case error.PERMISSION_DENIED:
                errorMessage = '📍 Location access denied. Please enable location permissions in your browser settings and try again.'
                break
              case error.POSITION_UNAVAILABLE:
                errorMessage = '📍 Location information is unavailable. Please check your device settings.'
                break
              case error.TIMEOUT:
                errorMessage = '📍 Location request timed out. Please try again.'
                break
            }
            
            setLocationError(errorMessage)
            alert(errorMessage)
            console.error(`❌ Geolocation error [${error.code}]: ${errorMessage}`)
            reject(errorMessage)
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 30000
          }
        )
      })
    }

    // If we have user location, proceed normally
    setIsLoadingRoute(true)
    
    try {
      // Geocode destination
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1`
      )
      const data = await response.json()
      
      if (data.length === 0) {
        setRouteInfo({ error: 'Destination not found. Please try a different search.' })
        return
      }
      
      const destLat = parseFloat(data[0].lat)
      const destLon = parseFloat(data[0].lon)
      
      await planRoute([userLocation.lat, userLocation.lng], [destLat, destLon])
      
    } catch (error) {
      console.error('Direction planning failed:', error)
      setRouteInfo({ error: 'Failed to plan route. Please try again.' })
    }
    
    setIsLoadingRoute(false)
  }

  const planRoute = async (from: [number, number], to: [number, number]) => {
    try {
      console.log(`🗺️ Planning route from [${from[0]}, ${from[1]}] to [${to[0]}, ${to[1]}]`)
      
      const response = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&alternatives=true&steps=true&geometries=geojson`
      )
      
      if (!response.ok) {
        throw new Error(`OSRM API error: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.code !== 'Ok') {
        throw new Error(`Route planning failed: ${data.message || 'Unknown error'}`)
      }
      
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0]
        
        const distanceKm = (route.distance / 1000)
        const durationSec = route.duration
        const durationMin = Math.round(durationSec / 60)
        
        // Better time formatting
        let timeDisplay = ''
        if (durationMin > 60) {
          const hours = Math.floor(durationMin / 60)
          const minutes = durationMin % 60
          if (minutes > 0) {
            timeDisplay = `${hours}h ${minutes}min`
          } else {
            timeDisplay = `${hours}h`
          }
        } else {
          timeDisplay = `${durationMin}min`
        }
        
        // Enhanced arrival time calculation
        const arrivalTime = new Date(Date.now() + (durationSec * 1000))
        const now = new Date()
        const isToday = arrivalTime.toDateString() === now.toDateString()
        
        let arrivalDisplay = arrivalTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        if (!isToday) {
          arrivalDisplay = arrivalTime.toLocaleDateString([], {month: 'short', day: 'numeric'}) + ' ' + arrivalDisplay
        }
        
        // Process turn-by-turn directions
        const steps = route.legs?.[0]?.steps || []
        const instructions = steps.map((step: any, index: number) => {
          let instruction = step.maneuver?.instruction || `Continue for ${((step.distance || 0) / 1000).toFixed(1)}km`
          
          // Enhance instruction based on maneuver type
          if (step.maneuver) {
            const type = step.maneuver.type
            const modifier = step.maneuver.modifier
            
            switch (type) {
              case 'depart':
                instruction = `🚗 Start by heading ${modifier || 'straight'}`
                break
              case 'turn':
                if (modifier === 'left') instruction = `↰ Turn left`
                else if (modifier === 'right') instruction = `↱ Turn right`
                else instruction = `↻ Turn ${modifier || ''}`
                break
              case 'continue':
                instruction = `➡️ Continue straight`
                break
              case 'arrive':
                instruction = `🎯 Arrive at destination`
                break
              case 'roundabout':
                instruction = `🔄 Take roundabout exit`
                break
              default:
                if (step.name) {
                  instruction = `Continue on ${step.name}`
                }
            }
            
            // Add road name if available
            if (step.name && !instruction.includes(step.name)) {
              instruction += ` onto ${step.name}`
            }
          }
          
          return {
            instruction,
            distance: step.distance ? `${(step.distance / 1000).toFixed(1)}km` : '',
            duration: step.duration ? `${Math.round(step.duration / 60)}min` : ''
          }
        })
        
        // Calculate average speed for additional info
        const avgSpeedKmh = Math.round((distanceKm / (durationSec / 3600)))
        
        setRouteInfo({
          distance: `${distanceKm.toFixed(1)}km`,
          duration: timeDisplay,
          steps: instructions,
          source: 'OSRM',
          estimatedArrival: arrivalDisplay,
          avgSpeed: `${avgSpeedKmh}km/h`,
          trafficInfo: durationMin > 30 ? 'Consider traffic conditions' : 'Good travel time'
        })
        
        // Draw route on map with polyline
        if (mapRef.current && route.geometry && route.geometry.coordinates) {
          const coordinates = route.geometry.coordinates.map((coord: [number, number]) => [coord[1], coord[0]])
          
          // Clear existing route markers and lines
          mapRef.current.clearMarkers('route')
          mapRef.current.clearMarkers('routeLine')
          
          // Add route line (if map supports it)
          try {
            const L = require('leaflet')
            if (mapInstanceRef.current) {
              const polyline = L.polyline(coordinates, {
                color: '#3b82f6',
                weight: 4,
                opacity: 0.8
              }).addTo(mapInstanceRef.current)
              
              console.log('🛣️ Route polyline added to map')
            }
          } catch (error) {
            console.log('Could not draw route line:', error)
          }
          
          // Add enhanced start and end markers
          mapRef.current.addMarker(from[0], from[1], {
            type: 'route',
            html: '�',
            popup: `
              <div class="p-3">
                <h3 class="font-bold text-green-600">🚗 Start Point</h3>
                <p class="text-xs mt-1">Your location</p>
                <p class="text-xs text-gray-600">${from[0].toFixed(4)}, ${from[1].toFixed(4)}</p>
              </div>
            `
          })
          
          mapRef.current.addMarker(to[0], to[1], {
            type: 'route',
            html: '🔴',
            popup: `
              <div class="p-3">
                <h3 class="font-bold text-red-600">🎯 Destination</h3>
                <p class="text-xs mt-1">${distanceKm.toFixed(1)}km away</p>
                <p class="text-xs text-gray-600">ETA: ${arrivalDisplay}</p>
              </div>
            `
          })
          
          // Fit map to show full route
          try {
            if (mapInstanceRef.current) {
              const LeafletLib = require('leaflet')
              const bounds = LeafletLib.latLngBounds(coordinates)
              mapInstanceRef.current.fitBounds(bounds, { padding: [20, 20] })
            }
          } catch (error) {
            console.log('Could not fit bounds:', error)
          }
        }
        
        console.log(`✅ Route calculated: ${distanceKm.toFixed(1)}km in ${timeDisplay}`)
        
      } else {
        setRouteInfo({ error: 'No route found between these locations. Please try different points.' })
      }
    } catch (error) {
      console.error('Route planning failed:', error)
      let errorMessage = 'Route planning failed. '
      
      if (error instanceof Error) {
        if (error.message.includes('fetch')) {
          errorMessage += 'Network error - check your internet connection.'
        } else if (error.message.includes('OSRM')) {
          errorMessage += 'Routing service unavailable. Please try again later.'
        } else {
          errorMessage += error.message
        }
      } else {
        errorMessage += 'Please try again with different locations.'
      }
      
      setRouteInfo({ error: errorMessage })
    }
  }

  const handleDestinationSelected = (lat: number, lng: number, locationName: string) => {
    setIsSelectingDestination(false)
    
    // Clear existing destination markers
    if (mapRef.current) {
      mapRef.current.clearMarkers('destination')
    }
    
    // Add destination marker
    if (mapRef.current) {
      mapRef.current.addMarker(lat, lng, {
        type: 'destination',
        html: '🎯',
        popup: `
          <div class="p-3">
            <h3 class="font-bold text-sm mb-2">📍 Selected Location</h3>
            <p class="text-xs mb-3">${locationName}</p>
            <button onclick="window.getDirections && window.getDirections(${lat}, ${lng}, '${locationName}')" 
                    class="px-2 py-1 bg-blue-500 text-white rounded text-xs w-full">
              🧭 Get Directions
            </button>
          </div>
        `
      })
    }
    
    console.log(`🎯 Destination selected: ${locationName}`)
  }

  const handleMapReady = (map: any) => {
    mapInstanceRef.current = map
    
    // Expose enhanced functions to window for popup buttons
    ;(window as any).getDirectionsToPlace = async (lat: number, lng: number, name: string, distance: number) => {
      // Try to get current location if not available
      if (!userLocation) {
        console.log('🔍 User location not available for popup directions, attempting to get location...')
        
        if (!navigator.geolocation) {
          alert('📍 Geolocation is not supported by this browser')
          return
        }

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const newLocation = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
            setUserLocation(newLocation)
            console.log(`🧭 Getting directions to: ${name} from new location`)
            await planRoute([newLocation.lat, newLocation.lng], [lat, lng])
          },
          (error) => {
            let errorMessage = '📍 Please enable location services to get directions!'
            
            switch (error.code) {
              case error.PERMISSION_DENIED:
                errorMessage = '📍 Location access denied. Please enable location permissions in your browser settings.'
                break
              case error.POSITION_UNAVAILABLE:
                errorMessage = '📍 Location information is unavailable.'
                break
              case error.TIMEOUT:
                errorMessage = '📍 Location request timed out. Please try again.'
                break
            }
            
            alert(errorMessage)
            console.error(`❌ Geolocation error [${error.code}]: ${errorMessage}`)
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 30000
          }
        )
        return
      }
      
      console.log(`🧭 Getting directions to: ${name}`)
      await planRoute([userLocation.lat, userLocation.lng], [lat, lng])
    }
    
    ;(window as any).centerOnPlace = (lat: number, lng: number) => {
      if (mapRef.current) {
        mapRef.current.setView(lat, lng, 16)
        console.log(`📍 Centered map on: ${lat}, ${lng}`)
      }
    }
    
    // Legacy function for backward compatibility
    ;(window as any).getDirections = async (lat: number, lng: number, name: string) => {
      ;(window as any).getDirectionsToPlace(lat, lng, name, 0)
    }
    
    console.log('🗺️ Map is ready!')
    
    // If we already have user location, add the marker now
    if (userLocation && !isGettingLocation) {
      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.setView(userLocation.lat, userLocation.lng, 15)
          mapRef.current.clearMarkers('user')
          mapRef.current.addMarker(userLocation.lat, userLocation.lng, {
            type: 'user',
            html: '🔵',
            popup: `
              <div class="p-3">
                <h3 class="font-bold text-blue-600">📍 Your Location</h3>
                <p class="text-xs mt-1">Lat: ${userLocation.lat.toFixed(6)}</p>
                <p class="text-xs">Lng: ${userLocation.lng.toFixed(6)}</p>
                <p class="text-xs text-green-600 mt-2">✅ Location services enabled</p>
              </div>
            `
          })
          console.log('🔵 Added existing user location to map')
        }
      }, 100)
    }
  }

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      
      <main className="relative">{/* No margin adjustment needed since sidebar is fixed */}
        {/* Mobile Header */}
        <div className="px-4 py-3 border-b bg-white dark:bg-gray-900 lg:hidden">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold">🗺️ AI Map</h1>
              <p className="text-xs text-muted-foreground">Mumbai Navigation</p>
            </div>
            <button
              onClick={() => setIsAgentSidebarVisible(!isAgentSidebarVisible)}
              className={`px-3 py-2 text-white rounded-lg text-sm flex items-center gap-1 transition-colors ${
                isAgentSidebarVisible 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-orange-500 hover:bg-orange-600'
              }`}
            >
              🤖 {isAgentSidebarVisible ? 'Close' : 'Zoro'}
            </button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">🗺️ AI-Powered Map</h1>
                  <p className="text-muted-foreground">
                    Search for places, get directions, and explore your area with AI assistance
                  </p>
                </div>
                <button
                  onClick={() => setIsAgentSidebarVisible(!isAgentSidebarVisible)}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg shadow-lg transition-colors flex items-center gap-2"
                >
                  🤖 <span className="font-medium">Agent Zoro</span>
                  {isAgentSidebarVisible ? '→' : '←'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Mobile Search Panel - Collapsible */}
          {!isAgentSidebarVisible && (
            <div className="border-b bg-white dark:bg-gray-900">
              <div className="px-4 py-3">
                <SearchPanel
                  onSearch={handleSearch}
                  onLocationRequest={getCurrentLocation}
                  isSearching={isSearching}
                  isGettingLocation={isGettingLocation}
                  userLocation={userLocation}
                  locationError={locationError}
                  searchResults={searchResults}
                />
              </div>
            </div>
          )}

          {/* Mobile Quick Directions Input - Always visible at bottom */}
          {!isAgentSidebarVisible && (
            <div className="absolute bottom-4 left-4 right-4 z-30">
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border">
                <RoutePanel
                  onGetDirections={handleGetDirections}
                  onSelectDestination={setIsSelectingDestination}
                  routeInfo={routeInfo}
                  isLoadingRoute={isLoadingRoute}
                  isSelectingDestination={isSelectingDestination}
                />
              </div>
            </div>
          )}

          {/* Mobile Map - Full viewport height, always visible */}
          <div className="relative z-10">
            <div className="h-[calc(100vh-120px)]">
              <MapContainer
                ref={mapRef}
                onMapReady={handleMapReady}
                className="w-full h-full"
              />
              
              <MapClickHandler
                mapRef={mapInstanceRef}
                isSelectingDestination={isSelectingDestination}
                onDestinationSelected={handleDestinationSelected}
              />
            </div>
            

          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className={`container mx-auto px-4 transition-all duration-300 ${
            isAgentSidebarVisible ? 'pr-84' : ''
          }`}>
            <div className="flex h-[600px] gap-4">
              {/* Left Panel */}
              <div className="flex flex-col gap-4 w-80 flex-shrink-0">
                <SearchPanel
                  onSearch={handleSearch}
                  onLocationRequest={getCurrentLocation}
                  isSearching={isSearching}
                  isGettingLocation={isGettingLocation}
                  userLocation={userLocation}
                  locationError={locationError}
                  searchResults={searchResults}
                />
                
                <RoutePanel
                  onGetDirections={handleGetDirections}
                  onSelectDestination={setIsSelectingDestination}
                  routeInfo={routeInfo}
                  isLoadingRoute={isLoadingRoute}
                  isSelectingDestination={isSelectingDestination}
                />
              </div>

              {/* Map */}
              <div className="flex-1 min-w-0">
                <MapContainer
                  ref={mapRef}
                  onMapReady={handleMapReady}
                  className="w-full h-full rounded-lg border"
                />
                
                <MapClickHandler
                  mapRef={mapInstanceRef}
                  isSelectingDestination={isSelectingDestination}
                  onDestinationSelected={handleDestinationSelected}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Agent Zoro Sidebar */}
      <AgentZoroSidebar
        isVisible={isAgentSidebarVisible}
        onToggle={() => setIsAgentSidebarVisible(!isAgentSidebarVisible)}
      />
    </div>
  )
}
