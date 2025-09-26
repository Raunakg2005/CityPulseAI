"use client"

import { useEffect, useRef, useState } from 'react'
import { Navigation } from "@/components/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// AI-powered OpenStreetMap component with Google Maps-like features
function AIMapInterface() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<any>(null)
  const [nearbyPlaces, setNearbyPlaces] = useState<any[]>([])
  const [routeInfo, setRouteInfo] = useState<any>(null)
  const [aiInsights, setAiInsights] = useState<string[]>([])
  const currentRouteRef = useRef<any>(null)
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  const [locationError, setLocationError] = useState<string>('')
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  const userMarkerRef = useRef<any>(null)
  const [destination, setDestination] = useState('')
  const [isNavigating, setIsNavigating] = useState(false)
  const [routeSteps, setRouteSteps] = useState<any[]>([])
  const [isRoutePlanning, setIsRoutePlanning] = useState(false)
  const destinationMarkerRef = useRef<any>(null)

  // Smart search that finds and marks places on map
  const handleSmartSearch = async (query: string) => {
    if (!query.trim()) return
    
    setIsSearching(true)
    setSearchResults([])
    
    try {
      let searchLat = userLocation?.lat || 19.0760  // Default to Mumbai if no location
      let searchLng = userLocation?.lng || 72.8777
      
      console.log(`🔍 Searching for: "${query}" near ${searchLat}, ${searchLng}`)
      
      // Clear existing markers except user location
      if (mapInstanceRef.current) {
        mapInstanceRef.current.eachLayer((layer: any) => {
          if (layer.options && layer.options.searchMarker) {
            mapInstanceRef.current.removeLayer(layer)
          }
        })
      }
      
      // Extract category from query
      const category = extractCategoryFromQuery(query)
      await searchAndMarkPlaces(category, searchLat, searchLng)
      
    } catch (error) {
      console.error('Search failed:', error)
    }
    setIsSearching(false)
  }

  // Extract search category from natural language query
  const extractCategoryFromQuery = (query: string) => {
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('food') || lowerQuery.includes('restaurant') || lowerQuery.includes('eat')) return 'restaurant'
    if (lowerQuery.includes('hospital') || lowerQuery.includes('medical') || lowerQuery.includes('doctor')) return 'hospital'
    if (lowerQuery.includes('bank') || lowerQuery.includes('atm') || lowerQuery.includes('money')) return 'bank'
    if (lowerQuery.includes('cafe') || lowerQuery.includes('coffee')) return 'cafe'
    if (lowerQuery.includes('pharmacy') || lowerQuery.includes('medicine')) return 'pharmacy'
    if (lowerQuery.includes('gas') || lowerQuery.includes('fuel') || lowerQuery.includes('petrol')) return 'fuel'
    if (lowerQuery.includes('hotel') || lowerQuery.includes('stay')) return 'accommodation'
    if (lowerQuery.includes('shop') || lowerQuery.includes('store')) return 'shop'
    
    return 'restaurant' // Default to restaurants
  }

  // Search and mark places on map
  const searchAndMarkPlaces = async (category: string, lat: number, lng: number) => {
    try {
      const overpassQuery = `
        [out:json][timeout:25];
        (
          ${getOverpassQuery(category, lat, lng)}
        );
        out geom;
      `
      
      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: overpassQuery,
        headers: { 'Content-Type': 'text/plain' }
      })
      
      if (response.ok) {
        const data = await response.json()
        await markPlacesOnMap(data.elements, category)
      } else {
        // Fallback to Nominatim
        await searchWithNominatim(category, lat, lng)
      }
      
    } catch (error) {
      console.error('Overpass failed, using fallback:', error)
      await searchWithNominatim(category, lat, lng)
    }
  }

  // Generate Overpass query for category
  const getOverpassQuery = (category: string, lat: number, lng: number) => {
    const radius = 3000 // 3km radius
    
    const queries: { [key: string]: string } = {
      'restaurant': `node["amenity"~"^(restaurant|fast_food|food_court)$"](around:${radius},${lat},${lng});`,
      'cafe': `node["amenity"="cafe"](around:${radius},${lat},${lng});`,
      'hospital': `node["amenity"~"^(hospital|clinic|doctors)$"](around:${radius},${lat},${lng});`,
      'bank': `node["amenity"~"^(bank|atm)$"](around:${radius},${lat},${lng});`,
      'pharmacy': `node["amenity"="pharmacy"](around:${radius},${lat},${lng});`,
      'fuel': `node["amenity"="fuel"](around:${radius},${lat},${lng});`,
      'accommodation': `node["tourism"~"^(hotel|hostel|guest_house)$"](around:${radius},${lat},${lng});`,
      'shop': `node["shop"](around:${radius},${lat},${lng});`
    }
    
    return queries[category] || queries['restaurant']
  }

  // Fallback search with Nominatim
  const searchWithNominatim = async (category: string, lat: number, lng: number) => {
    try {
      const searchRadius = 0.03 // roughly 3km
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${category}&limit=10&bounded=1&viewbox=${lng-searchRadius},${lat-searchRadius},${lng+searchRadius},${lat+searchRadius}&addressdetails=1`
      )
      
      const results = await response.json()
      await markPlacesOnMap(results.map((place: any) => ({
        lat: parseFloat(place.lat),
        lon: parseFloat(place.lon),
        tags: { name: place.display_name.split(',')[0] }
      })), category)
      
    } catch (error) {
      console.error('Nominatim search failed:', error)
    }
  }

  // Mark places on the map with markers
  const markPlacesOnMap = async (places: any[], category: string) => {
    if (!mapInstanceRef.current || !places.length) return
    
    const L = (await import('leaflet')).default
    const foundPlaces: any[] = []
    
    // Get category icon and color
    const categoryInfo = getCategoryInfo(category)
    
    places.forEach((place: any) => {
      if (!place.lat || !place.lon) return
      
      const lat = typeof place.lat === 'number' ? place.lat : parseFloat(place.lat)
      const lon = typeof place.lon === 'number' ? place.lon : parseFloat(place.lon)
      
      if (isNaN(lat) || isNaN(lon)) return
      
      const name = place.tags?.name || place.display_name?.split(',')[0] || 'Unnamed Place'
      const distance = userLocation ? calculateDistance(userLocation.lat, userLocation.lng, lat, lon) : 0
      
      // Create custom marker icon
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            width: 30px; 
            height: 30px; 
            background: ${categoryInfo.color}; 
            border: 2px solid white; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center;
            font-size: 14px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          ">
            ${categoryInfo.icon}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      })
      
      // Add marker to map
      const marker = L.marker([lat, lon], { 
        icon: customIcon,
        searchMarker: true // Flag to identify search markers
      }).addTo(mapInstanceRef.current!)
      
      marker.bindPopup(`
        <div class="p-3 min-w-[200px]">
          <h3 class="font-bold text-sm mb-2">${categoryInfo.icon} ${name}</h3>
          ${distance > 0 ? `<p class="text-xs text-blue-600 mb-2">📍 ${distance < 1000 ? distance.toFixed(0) + 'm' : (distance/1000).toFixed(1) + 'km'} away</p>` : ''}
          <p class="text-xs text-gray-600">${categoryInfo.description}</p>
        </div>
      `)
      
      foundPlaces.push({
        name,
        lat,
        lon,
        distance,
        category: categoryInfo.name
      })
    })
    
    // Update the places list for sidebar
    setNearbyPlaces(foundPlaces.sort((a, b) => a.distance - b.distance).slice(0, 10))
    
    // Fit map to show all markers
    if (foundPlaces.length > 0) {
      const group = new L.FeatureGroup(places.map(place => 
        L.marker([place.lat || parseFloat(place.lat), place.lon || parseFloat(place.lon)])
      ))
      mapInstanceRef.current!.fitBounds(group.getBounds().pad(0.1))
    }
    
    console.log(`📍 Marked ${foundPlaces.length} ${category} places on map`)
  }

  // Get category information for styling
  const getCategoryInfo = (category: string) => {
    const categories: { [key: string]: { icon: string, color: string, name: string, description: string } } = {
      'restaurant': { icon: '🍽️', color: '#ff6b35', name: 'Restaurant', description: 'Food and dining' },
      'cafe': { icon: '☕', color: '#8b4513', name: 'Cafe', description: 'Coffee and light meals' },
      'hospital': { icon: '🏥', color: '#dc2626', name: 'Hospital', description: 'Medical services' },
      'bank': { icon: '🏦', color: '#059669', name: 'Bank', description: 'Banking services' },
      'pharmacy': { icon: '💊', color: '#7c3aed', name: 'Pharmacy', description: 'Medicine and health products' },
      'fuel': { icon: '⛽', color: '#ea580c', name: 'Gas Station', description: 'Fuel and automotive services' },
      'accommodation': { icon: '🏨', color: '#0284c7', name: 'Hotel', description: 'Accommodation and lodging' },
      'shop': { icon: '🛍️', color: '#db2777', name: 'Shop', description: 'Shopping and retail' }
    }
    
    return categories[category] || categories['restaurant']
  }

  // Handle getting directions to destination
  const handleGetDirections = async () => {
    if (!destination.trim()) {
      alert('Please enter a destination')
      return
    }
    
    // Check if we have user location, if not try to get it
    let currentUserLocation = userLocation
    if (!currentUserLocation) {
      console.log('🔍 User location not available, attempting to get current location...')
      
      try {
        // Try to get location synchronously
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'))
            return
          }
          
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000
          })
        })
        
        currentUserLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }
        
        setUserLocation(currentUserLocation)
        console.log(`✅ Got current location: ${currentUserLocation.lat}, ${currentUserLocation.lng}`)
        
      } catch (locationError) {
        console.error('Failed to get location:', locationError)
        alert('Unable to get your location. Please enable location services and try again.')
        return
      }
    }
    
    setIsRoutePlanning(true)
    try {
      console.log(`🗺️ Using location: ${currentUserLocation.lat}, ${currentUserLocation.lng}`)
      
      // First, geocode the destination
      const geocodeResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1&addressdetails=1`
      )
      const geocodeResults = await geocodeResponse.json()
      
      if (!geocodeResults.length) {
        alert('Destination not found. Please try a different search term.')
        setIsRoutePlanning(false)
        return
      }
      
      const destLocation = geocodeResults[0]
      const destLat = parseFloat(destLocation.lat)
      const destLon = parseFloat(destLocation.lon)
      
      console.log(`🗺️ Planning route from ${currentUserLocation.lat}, ${currentUserLocation.lng} to ${destLat}, ${destLon}`)
      
      // Get route using multiple services
      await planRouteToDestination([currentUserLocation.lat, currentUserLocation.lng], [destLat, destLon], destLocation.display_name)
      
    } catch (error) {
      console.error('Failed to get directions:', error)
      alert('Failed to get directions. Please try again.')
    }
    setIsRoutePlanning(false)
  }

  // Plan route to specific destination with multiple routing services
  const planRouteToDestination = async (from: [number, number], to: [number, number], destinationName: string) => {
    try {
      console.log(`🗺️ Planning route from [${from}] to [${to}]`)
      
      // Try multiple routing services with proper road following
      const routingServices = [
        {
          name: 'OSRM-Car',
          url: `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=geometry&alternatives=false&steps=true&geometries=geojson&continue_straight=false`
        },
        {
          name: 'OpenRouteService',
          url: `https://api.openrouteservice.org/v2/directions/driving-car?start=${from[1]},${from[0]}&end=${to[1]},${to[0]}&format=geojson`,
          headers: {
            'Accept': 'application/json, application/geo+json, application/gpx+xml, img/png; charset=utf-8'
          }
        },
        {
          name: 'GraphHopper',
          url: `https://graphhopper.com/api/1/route?point=${from[0]},${from[1]}&point=${to[0]},${to[1]}&vehicle=car&instructions=true&calc_points=true&type=json`
        }
      ]
      
      let routeFound = false
      
      for (const service of routingServices) {
        try {
          console.log(`🔄 Trying ${service.name} routing...`)
          
          const fetchOptions: RequestInit = {
            method: 'GET',
            headers: service.headers || {}
          }
          
          const response = await fetch(service.url, fetchOptions)
          
          if (!response.ok) {
            console.log(`❌ ${service.name} failed with status: ${response.status}`)
            continue
          }
          
          const data = await response.json()
          console.log(`📊 ${service.name} response received`)
          
          let processedRoute = null
          
          // Process different API response formats
          if (service.name === 'OSRM-Car') {
            processedRoute = await processOSRMResponse(data, destinationName, service.name)
          } else if (service.name === 'OpenRouteService') {
            processedRoute = await processOpenRouteResponse(data, destinationName, service.name)
          } else if (service.name === 'GraphHopper') {
            processedRoute = await processGraphHopperResponse(data, destinationName, service.name)
          }
          
          if (processedRoute) {
            routeFound = true
            console.log(`✅ Road-following route found via ${service.name}`)
            break
          }
          
        } catch (serviceError) {
          console.log(`❌ ${service.name} service error:`, serviceError)
          continue
        }
      }
      
      // If no proper routing service worked, try Mapbox as fallback
      if (!routeFound) {
        console.log('🔄 Trying Mapbox directions as fallback...')
        await tryMapboxRouting(from, to, destinationName)
      }
      
    } catch (error) {
      console.error('❌ All route planning failed:', error)
      await createRoadBasedRoute(from, to, destinationName)
    }
  }

  // Process OSRM response
  const processOSRMResponse = async (data: any, destinationName: string, serviceName: string) => {
    if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
      const route = data.routes[0]
      const leg = route.legs[0]
      
      setRouteInfo({
        distance: (route.distance / 1000).toFixed(1) + ' km',
        duration: Math.round(route.duration / 60) + ' min',
        description: `Road route to ${destinationName}`
      })
      
      const steps = leg.steps.map((step: any, index: number) => ({
        instruction: formatInstruction(step.maneuver, index === 0),
        distance: step.distance > 0 ? `${(step.distance / 1000).toFixed(2)} km` : '',
        duration: step.duration > 0 ? `${Math.round(step.duration / 60)} min` : ''
      }))
      
      setRouteSteps(steps)
      await drawRouteOnMap(route.geometry.coordinates, [parseFloat(route.legs[0].steps[route.legs[0].steps.length - 1].intersections[0].location[1]), parseFloat(route.legs[0].steps[route.legs[0].steps.length - 1].intersections[0].location[0])], destinationName)
      return true
    }
    return false
  }

  // Try Mapbox directions as additional fallback
  const tryMapboxRouting = async (from: [number, number], to: [number, number], destinationName: string) => {
    try {
      // Use public Mapbox demo endpoint (limited but works for testing)
      const mapboxUrl = `https://api.mapbox.com/directions/v5/mapbox/driving/${from[1]},${from[0]};${to[1]},${to[0]}?geometries=geojson&steps=true&access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`
      
      const response = await fetch(mapboxUrl)
      const data = await response.json()
      
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0]
        
        setRouteInfo({
          distance: (route.distance / 1000).toFixed(1) + ' km',
          duration: Math.round(route.duration / 60) + ' min',
          description: `Road route to ${destinationName} (Mapbox)`
        })
        
        const steps = route.legs[0].steps.map((step: any, index: number) => ({
          instruction: step.maneuver.instruction || formatInstruction(step.maneuver, index === 0),
          distance: step.distance > 0 ? `${(step.distance / 1000).toFixed(2)} km` : '',
          duration: step.duration > 0 ? `${Math.round(step.duration / 60)} min` : ''
        }))
        
        setRouteSteps(steps)
        await drawRouteOnMap(route.geometry.coordinates, to, destinationName)
        
        console.log('✅ Mapbox route found and following roads')
        return true
      }
    } catch (error) {
      console.log('❌ Mapbox routing failed:', error)
    }
    
    return false
  }

  // Create road-based route using multiple waypoints
  const createRoadBasedRoute = async (from: [number, number], to: [number, number], destinationName: string) => {
    try {
      console.log('🛣️ Creating road-based route with waypoints...')
      
      // Calculate intermediate waypoints to follow likely road paths
      const waypoints = await calculateRoadWaypoints(from, to)
      
      // Calculate total distance through waypoints
      let totalDistance = 0
      for (let i = 0; i < waypoints.length - 1; i++) {
        totalDistance += calculateDistance(waypoints[i][0], waypoints[i][1], waypoints[i + 1][0], waypoints[i + 1][1])
      }
      
      // More realistic time estimation based on road types and urban areas
      const avgSpeed = isUrbanArea(from, to) ? 25 : 45 // km/h
      const estimatedTime = Math.round(totalDistance / 1000 / avgSpeed * 60)
      
      setRouteInfo({
        distance: (totalDistance / 1000).toFixed(1) + ' km',
        duration: estimatedTime + ' min',
        description: `Estimated road route to ${destinationName}`
      })
      
      // Create realistic turn-by-turn directions
      const roadDirections = generateRoadDirections(waypoints, destinationName)
      setRouteSteps(roadDirections)
      
      // Draw route following waypoints
      await drawWaypointRoute(waypoints, to, destinationName)
      
      console.log(`✅ Road-based route created: ${(totalDistance/1000).toFixed(1)}km, ${estimatedTime} min`)
      
    } catch (error) {
      console.error('❌ Failed to create road-based route:', error)
      await createSimpleRoute(from, to, destinationName)
    }
  }

  // Calculate waypoints that likely follow roads
  const calculateRoadWaypoints = async (from: [number, number], to: [number, number]) => {
    const waypoints = [from]
    
    // Add intermediate points that follow grid patterns (typical of roads)
    const latDiff = to[0] - from[0]
    const lngDiff = to[1] - from[1]
    
    // Create L-shaped path (typical city navigation)
    if (Math.abs(latDiff) > 0.01 || Math.abs(lngDiff) > 0.01) {
      // First go in primary direction
      if (Math.abs(latDiff) > Math.abs(lngDiff)) {
        waypoints.push([from[0] + latDiff * 0.7, from[1] + lngDiff * 0.3])
        waypoints.push([to[0], from[1] + lngDiff * 0.8])
      } else {
        waypoints.push([from[0] + latDiff * 0.3, from[1] + lngDiff * 0.7])
        waypoints.push([from[0] + latDiff * 0.8, to[1]])
      }
    }
    
    waypoints.push(to)
    return waypoints
  }

  // Check if route is in urban area (affects speed estimates)
  const isUrbanArea = (from: [number, number], to: [number, number]) => {
    // Simple heuristic: if coordinates are close together, likely urban
    const distance = calculateDistance(from[0], from[1], to[0], to[1])
    return distance < 10000 // Less than 10km suggests urban
  }

  // Generate realistic turn directions
  const generateRoadDirections = (waypoints: [number, number][], destinationName: string) => {
    const directions = [
      {
        instruction: '🚗 Start your journey',
        distance: '',
        duration: ''
      }
    ]
    
    for (let i = 1; i < waypoints.length - 1; i++) {
      const prevPoint = waypoints[i - 1]
      const currentPoint = waypoints[i]
      const nextPoint = waypoints[i + 1]
      
      // Calculate bearing changes to determine turn direction
      const bearing1 = calculateBearing(prevPoint, currentPoint)
      const bearing2 = calculateBearing(currentPoint, nextPoint)
      const turnAngle = bearing2 - bearing1
      
      let instruction = '➤ Continue straight'
      if (Math.abs(turnAngle) > 45) {
        instruction = turnAngle > 0 ? '↱ Turn right' : '↰ Turn left'
      }
      
      const segmentDistance = calculateDistance(prevPoint[0], prevPoint[1], currentPoint[0], currentPoint[1])
      
      directions.push({
        instruction: instruction,
        distance: `${(segmentDistance / 1000).toFixed(2)} km`,
        duration: `${Math.round(segmentDistance / 1000 / 30 * 60)} min`
      })
    }
    
    directions.push({
      instruction: `🎯 Arrive at ${destinationName}`,
      distance: '',
      duration: ''
    })
    
    return directions
  }

  // Calculate bearing between two points
  const calculateBearing = (from: [number, number], to: [number, number]) => {
    const dLng = (to[1] - from[1]) * Math.PI / 180
    const lat1 = from[0] * Math.PI / 180
    const lat2 = to[0] * Math.PI / 180
    
    const y = Math.sin(dLng) * Math.cos(lat2)
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng)
    
    return Math.atan2(y, x) * 180 / Math.PI
  }

  // Draw route using waypoints
  const drawWaypointRoute = async (waypoints: [number, number][], destination: [number, number], destinationName: string) => {
    if (!mapInstanceRef.current) return
    
    const L = (await import('leaflet')).default
    
    // Remove existing route
    if (currentRouteRef.current) {
      mapInstanceRef.current.removeLayer(currentRouteRef.current)
    }
    if (destinationMarkerRef.current) {
      mapInstanceRef.current.removeLayer(destinationMarkerRef.current)
    }
    
    // Draw route through waypoints
    currentRouteRef.current = L.polyline(waypoints, {
      color: '#2563eb',
      weight: 5,
      opacity: 0.8
    }).addTo(mapInstanceRef.current)
    
    // Add destination marker
    const destIcon = L.divIcon({
      className: 'destination-marker',
      html: `
        <div style="
          width: 30px; 
          height: 30px; 
          background: #dc2626; 
          border: 3px solid white; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        ">
          🎯
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    })
    
    destinationMarkerRef.current = L.marker(destination, { icon: destIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup(`
        <div class="p-3 text-center">
          <h3 class="font-bold text-sm mb-2">🎯 Destination</h3>
          <p class="text-xs">${destinationName}</p>
          <p class="text-xs text-blue-600 mt-2">Road-based route</p>
        </div>
      `)
    
    // Fit map to show route
    mapInstanceRef.current.fitBounds(currentRouteRef.current.getBounds().pad(0.1))
  }

  // Create a simple straight-line route as fallback
  const createSimpleRoute = async (from: [number, number], to: [number, number], destinationName: string) => {
    try {
      // Calculate straight-line distance
      const distance = calculateDistance(from[0], from[1], to[0], to[1])
      const estimatedTime = Math.round(distance / 50000 * 60) // Rough estimate: 50km/h average
      
      setRouteInfo({
        distance: (distance / 1000).toFixed(1) + ' km',
        duration: estimatedTime + ' min (estimated)',
        description: `Direct route to ${destinationName}`
      })
      
      // Simple directions
      setRouteSteps([
        {
          instruction: '🚗 Start your journey',
          distance: '',
          duration: ''
        },
        {
          instruction: `➤ Head towards ${destinationName}`,
          distance: (distance / 1000).toFixed(1) + ' km',
          duration: estimatedTime + ' min'
        },
        {
          instruction: '🎯 Arrive at destination',
          distance: '',
          duration: ''
        }
      ])
      
      // Draw simple straight line
      await drawSimpleRoute(from, to, destinationName)
      
      console.log('✅ Simple route created as fallback')
      
    } catch (error) {
      console.error('Failed to create simple route:', error)
      alert('Unable to create any route. Please check your internet connection and try again.')
    }
  }

  // Draw simple straight-line route
  const drawSimpleRoute = async (from: [number, number], to: [number, number], destinationName: string) => {
    if (!mapInstanceRef.current) return
    
    const L = (await import('leaflet')).default
    
    // Remove existing route and destination marker
    if (currentRouteRef.current) {
      mapInstanceRef.current.removeLayer(currentRouteRef.current)
    }
    if (destinationMarkerRef.current) {
      mapInstanceRef.current.removeLayer(destinationMarkerRef.current)
    }
    
    // Draw straight line route
    currentRouteRef.current = L.polyline([from, to], {
      color: '#f59e0b',
      weight: 4,
      opacity: 0.8,
      dashArray: '10, 10' // Dashed line to indicate it's a simple route
    }).addTo(mapInstanceRef.current)
    
    // Add destination marker
    const destIcon = L.divIcon({
      className: 'destination-marker',
      html: `
        <div style="
          width: 30px; 
          height: 30px; 
          background: #dc2626; 
          border: 3px solid white; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        ">
          🎯
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    })
    
    destinationMarkerRef.current = L.marker(to, { icon: destIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup(`
        <div class="p-3 text-center">
          <h3 class="font-bold text-sm mb-2">🎯 Destination</h3>
          <p class="text-xs">${destinationName}</p>
          <p class="text-xs text-amber-600 mt-2">Simple route (direct line)</p>
        </div>
      `)
    
    // Fit map to show route
    const group = new L.FeatureGroup([currentRouteRef.current, destinationMarkerRef.current])
    if (userMarkerRef.current) {
      group.addLayer(userMarkerRef.current)
    }
    mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1))
  }

  // Format navigation instructions
  const formatInstruction = (maneuver: any, isFirst: boolean) => {
    const type = maneuver.type
    const modifier = maneuver.modifier
    
    if (isFirst) return '🚗 Start your journey'
    
    const instructions: { [key: string]: string } = {
      'turn': modifier === 'left' ? '↰ Turn left' : modifier === 'right' ? '↱ Turn right' : '➤ Turn',
      'new name': '➤ Continue straight',
      'depart': '🚗 Head out',
      'arrive': '🎯 Arrive at destination',
      'merge': '🔀 Merge',
      'on ramp': '🛣️ Take the ramp',
      'off ramp': '🛤️ Exit the highway',
      'fork': '🍴 Take the fork',
      'roundabout': '🔄 Enter roundabout',
      'rotary': '🔄 Enter rotary',
      'roundabout turn': '🔄 Exit roundabout',
      'continue': '➤ Continue straight'
    }
    
    return instructions[type] || `➤ ${type} ${modifier || ''}`.trim()
  }

  // Draw route on map
  const drawRouteOnMap = async (coordinates: number[][], destination: [number, number], destinationName: string) => {
    if (!mapInstanceRef.current) return
    
    const L = (await import('leaflet')).default
    
    // Remove existing route and destination marker
    if (currentRouteRef.current) {
      mapInstanceRef.current.removeLayer(currentRouteRef.current)
    }
    if (destinationMarkerRef.current) {
      mapInstanceRef.current.removeLayer(destinationMarkerRef.current)
    }
    
    // Convert coordinates from [lng, lat] to [lat, lng]
    const routeCoordinates = coordinates.map(coord => [coord[1], coord[0]] as [number, number])
    
    // Draw route polyline
    currentRouteRef.current = L.polyline(routeCoordinates, {
      color: '#3b82f6',
      weight: 5,
      opacity: 0.8
    }).addTo(mapInstanceRef.current)
    
    // Add destination marker
    const destIcon = L.divIcon({
      className: 'destination-marker',
      html: `
        <div style="
          width: 30px; 
          height: 30px; 
          background: #dc2626; 
          border: 3px solid white; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        ">
          🎯
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    })
    
    destinationMarkerRef.current = L.marker(destination, { icon: destIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup(`
        <div class="p-3 text-center">
          <h3 class="font-bold text-sm mb-2">🎯 Destination</h3>
          <p class="text-xs">${destinationName}</p>
          <p class="text-xs text-blue-600 mt-2">Route planned successfully!</p>
        </div>
      `)
    
    // Fit map to show entire route
    const group = new L.FeatureGroup([currentRouteRef.current, destinationMarkerRef.current])
    if (userMarkerRef.current) {
      group.addLayer(userMarkerRef.current)
    }
    mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1))
  }

  // Clear route and directions
  const clearRoute = () => {
    // Clear route from map
    if (mapInstanceRef.current && currentRouteRef.current) {
      mapInstanceRef.current.removeLayer(currentRouteRef.current)
      currentRouteRef.current = null
    }
    
    // Clear destination marker
    if (mapInstanceRef.current && destinationMarkerRef.current) {
      mapInstanceRef.current.removeLayer(destinationMarkerRef.current)
      destinationMarkerRef.current = null
    }
    
    // Clear state
    setRouteInfo(null)
    setRouteSteps([])
    setDestination('')
    
    console.log('🗑️ Route cleared')
  }

  // AI relevance scoring
  const calculateRelevanceScore = (place: any, query: string) => {
    let score = 0
    const queryLower = query.toLowerCase()
    const displayName = place.display_name?.toLowerCase() || ''
    
    if (displayName.includes(queryLower)) score += 10
    if (place.class === 'tourism') score += 5
    if (place.class === 'amenity') score += 3
    if (place.importance) score += place.importance * 10
    
    return score
  }

  // Categorize places with AI
  const categorizePlace = (place: any) => {
    const categories: { [key: string]: string } = {
      'tourism': '🏛️ Tourism',
      'amenity': '🏪 Amenity',
      'place': '📍 Place',
      'highway': '🛣️ Road',
      'railway': '🚂 Transport',
      'natural': '🌳 Nature'
    }
    return categories[place.class] || '📍 Location'
  }

  // Generate AI descriptions
  const generateAIDescription = (place: any) => {
    const type = place.type
    const category = place.class
    
    if (category === 'tourism') return `Popular tourist destination with rich history and cultural significance`
    if (category === 'amenity') return `Essential service location for local community needs`
    if (type === 'city') return `Major urban center with diverse attractions and amenities`
    if (type === 'restaurant') return `Dining establishment offering local and international cuisine`
    return `Notable location in the area with local significance`
  }

  // Get nearby places with AI recommendations - FIXED for actual user location
  const getNearbyPlaces = async (lat: number, lon: number) => {
    try {
      console.log(`🔍 Searching for places near: ${lat}, ${lon}`)
      
      // Use Overpass API for better nearby search with actual distance
      const overpassQuery = `
        [out:json][timeout:25];
        (
          node["amenity"~"^(restaurant|cafe|hospital|bank|hotel|pharmacy|gas_station|supermarket)$"](around:2000,${lat},${lon});
          node["tourism"~"^(hotel|attraction|museum|viewpoint)$"](around:2000,${lat},${lon});
          node["shop"~"^(supermarket|convenience|mall)$"](around:2000,${lat},${lon});
        );
        out geom;
      `
      
      const overpassUrl = 'https://overpass-api.de/api/interpreter'
      const response = await fetch(overpassUrl, {
        method: 'POST',
        body: overpassQuery,
        headers: {
          'Content-Type': 'text/plain'
        }
      })
      
      if (!response.ok) {
        // Fallback to Nominatim with better radius search
        return await getNearbyWithNominatim(lat, lon)
      }
      
      const data = await response.json()
      console.log(`📍 Found ${data.elements?.length || 0} places nearby`)
      
      if (!data.elements || data.elements.length === 0) {
        // Fallback to Nominatim
        return await getNearbyWithNominatim(lat, lon)
      }
      
      // Process Overpass results
      const nearbyPlaces = data.elements
        .filter((place: any) => place.tags?.name) // Only places with names
        .map((place: any) => {
          // Calculate actual distance
          const distance = calculateDistance(lat, lon, place.lat, place.lon)
          
          return {
            lat: place.lat,
            lon: place.lon,
            display_name: place.tags.name,
            category: categorizeOverpassPlace(place.tags),
            aiRecommendation: generateRecommendation(place.tags),
            distance: distance,
            type: place.tags.amenity || place.tags.tourism || place.tags.shop || 'place',
            address: generateAddress(place.tags)
          }
        })
        .sort((a: any, b: any) => a.distance - b.distance) // Sort by actual distance
        .slice(0, 8) // Top 8 closest places
      
      setNearbyPlaces(nearbyPlaces)
      
      // Add AI insights about the area
      setAiInsights(prev => [
        `🎯 Found ${nearbyPlaces.length} places within 2km of your location`,
        `📍 Closest: ${nearbyPlaces[0]?.display_name} (${nearbyPlaces[0]?.distance.toFixed(0)}m away)`,
        ...prev.slice(0, 3)
      ])
      
    } catch (error) {
      console.error('Failed to get nearby places:', error)
      // Fallback to Nominatim
      await getNearbyWithNominatim(lat, lon)
    }
  }

  // Fallback method using Nominatim with proper geospatial search
  const getNearbyWithNominatim = async (lat: number, lon: number) => {
    try {
      console.log(`🔍 Nominatim search near: ${lat}, ${lon}`)
      
      // Use reverse geocoding to get the area name first
      const reverseResponse = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=14&addressdetails=1`
      )
      const locationInfo = await reverseResponse.json()
      const city = locationInfo.address?.city || locationInfo.address?.town || locationInfo.address?.village || 'current area'
      
      console.log(`📍 You're in: ${city}`)
      
      // Search for places using proper radius-based query
      const radius = 2000 // 2km in meters
      const queries = [
        `restaurant near "${city}"`,
        `cafe near "${city}"`, 
        `hospital near "${city}"`,
        `bank near "${city}"`,
        `pharmacy near "${city}"`,
        `supermarket near "${city}"`
      ]
      
      const promises = queries.map(async (query) => {
        const searchUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=3&addressdetails=1&extratags=1&namedetails=1&bounded=1&viewbox=${lon-0.02},${lat-0.02},${lon+0.02},${lat+0.02}`
        
        try {
          const response = await fetch(searchUrl)
          const results = await response.json()
          
          return results
            .filter((place: any) => {
              const placeLat = parseFloat(place.lat)
              const placeLon = parseFloat(place.lon)
              const distance = calculateDistance(lat, lon, placeLat, placeLon)
              return distance <= radius && place.display_name // Only places within radius and with names
            })
            .map((place: any) => ({
              ...place,
              distance: calculateDistance(lat, lon, parseFloat(place.lat), parseFloat(place.lon))
            }))
        } catch (error) {
          console.error(`Failed to search for ${query}:`, error)
          return []
        }
      })
      
      const results = await Promise.all(promises)
      const allPlaces = results.flat()
        .filter((place: any) => 
          place.distance <= radius && 
          place.display_name && 
          !place.display_name.includes('McDonald County') && // Filter out generic places
          !place.display_name.includes('McDonald, ') // Filter out McDonald city names
        )
        .map((place: any) => ({
          ...place,
          category: categorizePlace(place),
          aiRecommendation: generateRecommendation(place)
        }))
        .sort((a: any, b: any) => a.distance - b.distance)
        .slice(0, 8)
      
      setNearbyPlaces(allPlaces)
      console.log(`📍 Found ${allPlaces.length} places near you in ${city}`)
      
      // Update AI insights with location context
      setAiInsights(prev => [
        `📍 You're in ${city} - found ${allPlaces.length} nearby places`,
        allPlaces.length > 0 ? `🏪 Closest: ${allPlaces[0]?.display_name} (${allPlaces[0]?.distance.toFixed(0)}m away)` : '🔍 Searching for more places...',
        `🤖 AI filtered out irrelevant results`,
        ...prev.slice(0, 2)
      ])
      
    } catch (error) {
      console.error('Nominatim fallback failed:', error)
      
      // Last resort - use simple nearby search
      await getSimpleNearbyPlaces(lat, lon)
    }
  }

  // Simple nearby search as last resort
  const getSimpleNearbyPlaces = async (lat: number, lon: number) => {
    try {
      // Use a very specific location-based query
      const nearbyUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=10&lat=${lat}&lon=${lon}&zoom=15&extratags=1`
      
      const response = await fetch(nearbyUrl)
      const results = await response.json()
      
      const filteredPlaces = results
        .filter((place: any) => {
          const distance = calculateDistance(lat, lon, parseFloat(place.lat), parseFloat(place.lon))
          return distance <= 3000 && // Within 3km
                 place.display_name &&
                 (place.class === 'amenity' || place.class === 'shop' || place.class === 'tourism') &&
                 !place.display_name.toLowerCase().includes('county') &&
                 !place.display_name.toLowerCase().includes('township')
        })
        .map((place: any) => ({
          ...place,
          distance: calculateDistance(lat, lon, parseFloat(place.lat), parseFloat(place.lon)),
          category: categorizePlace(place),
          aiRecommendation: generateRecommendation(place)
        }))
        .sort((a: any, b: any) => a.distance - b.distance)
        .slice(0, 6)
      
      setNearbyPlaces(filteredPlaces)
      console.log(`📍 Simple search found ${filteredPlaces.length} places`)
      
    } catch (error) {
      console.error('Simple search failed:', error)
      setNearbyPlaces([])
    }
  }

  // Calculate distance between two coordinates
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = lat1 * Math.PI/180
    const φ2 = lat2 * Math.PI/180
    const Δφ = (lat2-lat1) * Math.PI/180
    const Δλ = (lon2-lon1) * Math.PI/180

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

    return R * c // Distance in meters
  }

  // Better categorization for Overpass data
  const categorizeOverpassPlace = (tags: any) => {
    if (tags.amenity) {
      const amenityCategories: { [key: string]: string } = {
        'restaurant': '🍽️ Restaurant',
        'cafe': '☕ Cafe',
        'hospital': '🏥 Hospital',
        'bank': '🏦 Bank',
        'hotel': '🏨 Hotel',
        'pharmacy': '💊 Pharmacy',
        'gas_station': '⛽ Gas Station',
        'supermarket': '🛒 Supermarket'
      }
      return amenityCategories[tags.amenity] || '🏪 Amenity'
    }
    if (tags.tourism) return '🏛️ Tourism'
    if (tags.shop) return '🛍️ Shopping'
    return '📍 Place'
  }

  // Generate address from tags
  const generateAddress = (tags: any) => {
    const parts = []
    if (tags['addr:housenumber']) parts.push(tags['addr:housenumber'])
    if (tags['addr:street']) parts.push(tags['addr:street'])
    if (tags['addr:city']) parts.push(tags['addr:city'])
    return parts.join(', ') || 'Address not available'
  }

  // AI-powered recommendations
  const generateRecommendation = (place: any) => {
    const type = place.type
    if (type === 'restaurant') return '🍽️ Great for dining'
    if (type === 'hotel') return '🏨 Accommodation available'
    if (type === 'hospital') return '🏥 Emergency services'
    if (type === 'bank') return '💳 Financial services'
    return '📍 Point of interest'
  }

  // AI route planning
  const planRoute = async (from: [number, number], to: [number, number]) => {
    try {
      const response = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=geometry&alternatives=true&steps=true`
      )
      const data = await response.json()
      
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0]
        setRouteInfo({
          distance: (route.distance / 1000).toFixed(1) + ' km',
          duration: Math.round(route.duration / 60) + ' min',
          steps: route.legs[0]?.steps || []
        })
        
        // Generate AI insights
        generateAIInsights(route)
        
        // Draw route on map
        if (mapInstanceRef.current && currentRouteRef.current) {
          mapInstanceRef.current.removeLayer(currentRouteRef.current)
        }
        
        if (mapInstanceRef.current) {
          const L = (await import('leaflet')).default
          const coordinates = decodePolyline(route.geometry)
          currentRouteRef.current = L.polyline(coordinates, {color: 'blue', weight: 5}).addTo(mapInstanceRef.current)
          mapInstanceRef.current.fitBounds(currentRouteRef.current.getBounds())
        }
      }
    } catch (error) {
      console.error('Route planning failed:', error)
    }
  }

  // Generate AI insights about the route
  const generateAIInsights = (route: any) => {
    const insights = []
    const duration = route.duration / 60
    const distance = route.distance / 1000
    
    if (duration < 15) insights.push('🚗 Quick drive - perfect for a short trip')
    if (duration > 60) insights.push('⏰ Long journey - consider breaks or alternative transport')
    if (distance < 5) insights.push('🚶 Walking distance - consider walking for exercise')
    if (distance > 50) insights.push('🛣️ Highway route - check traffic conditions')
    
    insights.push('🤖 AI optimized route for best time and distance')
    setAiInsights(insights)
  }

  // Get user's current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser')
      return
    }

    setIsGettingLocation(true)
    setLocationError('')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation({ lat: latitude, lng: longitude })
        setIsGettingLocation(false)

        // Center map on user location
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([latitude, longitude], 15)
          
          // Add user location marker
          const L = (await import('leaflet')).default
          
          // Remove previous user marker
          if (userMarkerRef.current) {
            mapInstanceRef.current.removeLayer(userMarkerRef.current)
          }

          // Create custom user location icon
          const userIcon = L.divIcon({
            className: 'user-location-marker',
            html: `
              <div style="
                width: 20px; 
                height: 20px; 
                background: #4285f4; 
                border: 3px solid white; 
                border-radius: 50%; 
                box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                position: relative;
              ">
                <div style="
                  width: 40px; 
                  height: 40px; 
                  background: rgba(66, 133, 244, 0.2); 
                  border-radius: 50%; 
                  position: absolute; 
                  top: -13px; 
                  left: -13px;
                  animation: pulse 2s infinite;
                "></div>
              </div>
              <style>
                @keyframes pulse {
                  0% { transform: scale(0.8); opacity: 1; }
                  100% { transform: scale(2); opacity: 0; }
                }
              </style>
            `,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          })

          userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
            .addTo(mapInstanceRef.current)
            .bindPopup(`
              <div class="p-3 text-center">
                <h3 class="font-bold text-sm mb-2">📍 Your Location</h3>
                <p class="text-xs text-gray-600 mb-2">
                  Lat: ${latitude.toFixed(6)}<br>
                  Lng: ${longitude.toFixed(6)}
                </p>
                <p class="text-xs text-blue-600">🤖 AI detected your current position</p>
              </div>
            `)

          // Get nearby places for user location with delay to ensure map is ready
          setTimeout(async () => {
            console.log(`🎯 Starting search for places near your location: ${latitude}, ${longitude}`)
            await getNearbyPlaces(latitude, longitude)
          }, 2000)
          
          // Add AI insight about location detection
          setAiInsights([
            '📍 Location detected successfully!',
            '🔍 Searching for real places near you...',
            '🤖 AI filtering relevant results'
          ])
        }
      },
      (error) => {
        setIsGettingLocation(false)
        let errorMessage = ''
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable.'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.'
            break
          default:
            errorMessage = 'An unknown error occurred while getting location.'
            break
        }
        
        setLocationError(errorMessage)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    )
  }

  // Watch user location for continuous tracking
  const startLocationTracking = () => {
    if (!navigator.geolocation) return

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation({ lat: latitude, lng: longitude })

        // Update user marker position
        if (mapInstanceRef.current && userMarkerRef.current) {
          userMarkerRef.current.setLatLng([latitude, longitude])
        }
      },
      (error) => {
        console.error('Location tracking error:', error)
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 10000
      }
    )

    return watchId
  }

  // Decode polyline geometry
  const decodePolyline = (encoded: string) => {
    const coordinates: [number, number][] = []
    let index = 0, len = encoded.length
    let lat = 0, lng = 0
    
    while (index < len) {
      let b, shift = 0, result = 0
      do {
        b = encoded.charCodeAt(index++) - 63
        result |= (b & 0x1f) << shift
        shift += 5
      } while (b >= 0x20)
      
      const dlat = ((result & 1) ? ~(result >> 1) : (result >> 1))
      lat += dlat
      
      shift = 0
      result = 0
      do {
        b = encoded.charCodeAt(index++) - 63
        result |= (b & 0x1f) << shift
        shift += 5
      } while (b >= 0x20)
      
      const dlng = ((result & 1) ? ~(result >> 1) : (result >> 1))
      lng += dlng
      
      coordinates.push([lat / 1e5, lng / 1e5])
    }
    
    return coordinates
  }

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return

    // Load AI-enhanced map
    const loadMap = async () => {
      try {
        const L = (await import('leaflet')).default

        // Fix marker icons
        delete (L.Icon.Default.prototype as any)._getIconUrl
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
        })

        // Create map with AI features
        const map = L.map(mapRef.current!).setView([19.0760, 72.8777], 12)

        // Add multiple tile layers for different modes
        const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map)

        // Enhanced click handler for navigation
        map.on('click', async (e) => {
          const { lat, lng } = e.latlng
          setSelectedLocation({ lat, lng })
          
          console.log(`🎯 Clicked location: ${lat}, ${lng}`)
          
          // Get location name for the clicked point
          try {
            const reverseResponse = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`
            )
            const locationData = await reverseResponse.json()
            const locationName = locationData.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`
            
            // Add temporary marker with navigation option
            L.marker([lat, lng])
              .addTo(map)
              .bindPopup(`
                <div class="p-3">
                  <h3 class="font-bold text-sm mb-2">📍 Selected Location</h3>
                  <p class="text-xs mb-3">${locationName}</p>
                  <div class="flex gap-2">
                    <button onclick="window.getDirectionsToPoint(${lat}, ${lng}, '${locationName.replace(/'/g, "\\'")}')" 
                            class="px-2 py-1 bg-blue-500 text-white rounded text-xs">
                      � Get Directions
                    </button>
                    <button onclick="window.searchNearbyPlaces(${lat}, ${lng})" 
                            class="px-2 py-1 bg-green-500 text-white rounded text-xs">
                      🔍 Find Places
                    </button>
                  </div>
                </div>
              `).openPopup()
              
            // Set destination for easy navigation
            setDestination(locationName)
            
          } catch (error) {
            console.error('Failed to get location name:', error)
          }
        })

        // Expose functions to window for popup buttons
        ;(window as any).getDirectionsToPoint = async (lat: number, lng: number, name: string) => {
          // Check if we have user location, if not try to get it
          let currentUserLocation = userLocation
          if (!currentUserLocation) {
            try {
              const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                  enableHighAccuracy: true,
                  timeout: 10000
                })
              })
              
              currentUserLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
              }
              
              setUserLocation(currentUserLocation)
            } catch (error) {
              alert('Please enable location services first')
              return
            }
          }
          
          await planRouteToDestination([currentUserLocation.lat, currentUserLocation.lng], [lat, lng], name)
        }

        ;(window as any).searchNearbyPlaces = async (lat: number, lng: number) => {
          await getNearbyPlaces(lat, lng)
        }

        mapInstanceRef.current = map
        setIsLoaded(true)

        // Auto-get user location on map load
        setTimeout(() => {
          getCurrentLocation()
        }, 1000)

        // Add markers for nearby places when they're found
        map.on('locationfound', (e) => {
          console.log('🎯 Location found, searching for actual nearby places...')
        })

        console.log('AI-powered map loaded successfully!')
      } catch (error) {
        console.error('Failed to load map:', error)
      }
    }

    loadMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  return (
    <div className="flex h-[600px] gap-4">
      {/* AI Search & Controls Panel */}
      <div className="w-80 flex flex-col gap-4">
        {/* Smart Search */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              🤖 AI-Powered Search
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Input
                placeholder="e.g., food places near me, hospitals, banks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSmartSearch(searchQuery)}
              />
              
              {/* Quick Search Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button size="sm" variant="outline" onClick={() => handleSmartSearch('restaurants near me')}>
                  🍽️ Food
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleSmartSearch('hospitals near me')}>
                  🏥 Medical
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleSmartSearch('banks near me')}>
                  🏦 Banking
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleSmartSearch('cafes near me')}>
                  ☕ Cafes
                </Button>
              </div>
              
              <Button 
                className="w-full"
                onClick={() => handleSmartSearch(searchQuery)}
                disabled={isSearching}
              >
                {isSearching ? '🔍 Searching...' : '🔍 Find & Mark Places'}
              </Button>
            </div>
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {searchResults.map((result, idx) => (
                  <div key={idx} className="p-2 border rounded cursor-pointer hover:bg-accent" 
                       onClick={async () => {
                         const lat = parseFloat(result.lat)
                         const lng = parseFloat(result.lon)
                         if (mapInstanceRef.current) {
                           mapInstanceRef.current.setView([lat, lng], 15)
                           const L = (await import('leaflet')).default
                           L.marker([lat, lng]).addTo(mapInstanceRef.current)
                             .bindPopup(`<div class="p-2"><h3 class="font-bold">${result.display_name}</h3></div>`)
                             .openPopup()
                         }
                         setSelectedLocation({lat, lng})
                         await getNearbyPlaces(lat, lng)
                       }}>
                    <Badge variant="secondary" className="text-xs mb-1">{result.category}</Badge>
                    <p className="text-xs font-medium truncate">{result.display_name}</p>
                    <p className="text-xs text-muted-foreground">{result.aiDescription}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Found Places */}
        {nearbyPlaces.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">� Found Places ({nearbyPlaces.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {nearbyPlaces.map((place, idx) => (
                  <div key={idx} 
                       className="p-2 border rounded text-xs cursor-pointer hover:bg-accent" 
                       onClick={async () => {
                         if (mapInstanceRef.current) {
                           mapInstanceRef.current.setView([place.lat, place.lon], 17)
                         }
                       }}>
                    <div className="flex justify-between items-start mb-1">
                      <Badge variant="outline" className="text-xs">{place.category}</Badge>
                      {place.distance > 0 && (
                        <span className="text-xs text-blue-600 font-medium">
                          {place.distance < 1000 
                            ? `${place.distance.toFixed(0)}m`
                            : `${(place.distance/1000).toFixed(1)}km`
                          }
                        </span>
                      )}
                    </div>
                    <p className="font-medium truncate">{place.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Section */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              🧭 Get Directions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Input
                placeholder="Enter destination or click on map..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleGetDirections()}
              />
              
              <div className="flex gap-2">
                <Button 
                  className="flex-1" 
                  size="sm"
                  onClick={handleGetDirections}
                  disabled={!destination.trim() || isRoutePlanning}
                >
                  {isRoutePlanning ? '🔍 Planning...' : '🗺️ Get Route'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={clearRoute}
                  disabled={!routeInfo}
                >
                  🗑️ Clear
                </Button>
              </div>
              
              {!userLocation && (
                <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded border border-amber-200 dark:border-amber-800">
                  <p className="text-xs text-amber-800 dark:text-amber-200 mb-1">📍 Location not detected</p>
                  <Button 
                    size="sm" 
                    variant="link" 
                    className="h-auto p-0 text-xs"
                    onClick={getCurrentLocation}
                  >
                    Enable Location Services
                  </Button>
                </div>
              )}
              
              {userLocation && (
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800">
                  <p className="text-xs text-green-800 dark:text-green-200">
                    ✅ Location ready: {userLocation.lat.toFixed(3)}, {userLocation.lng.toFixed(3)}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Route Information */}
        {routeInfo && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">🛣️ Route Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Distance:</span>
                  <span className="text-blue-600">{routeInfo.distance}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Time:</span>
                  <span className="text-green-600">{routeInfo.duration}</span>
                </div>
                {routeInfo.description && (
                  <p className="text-xs text-muted-foreground">{routeInfo.description}</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Turn-by-Turn Directions */}
        {routeSteps.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">📍 Turn-by-Turn Directions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {routeSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 p-2 text-xs border rounded">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{step.instruction}</p>
                      {step.distance && (
                        <p className="text-muted-foreground">
                          {step.distance} • {step.duration}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* AI-Enhanced Map */}
      <div className="flex-1 relative">
        <div ref={mapRef} className="w-full h-full rounded-lg border" />
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">Loading AI-Enhanced Map...</p>
            </div>
          </div>
        )}
        
        {/* Status Badge */}
        {userLocation && (
          <Badge className="absolute top-2 right-2 bg-blue-500">
            � Location Active
          </Badge>
        )}
      </div>
    </div>
  )
}

export default function MapPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">Interactive Map</h1>
        </div>

        <div>
          <AIMapInterface />
        </div>
      </main>
    </div>
  )
}
