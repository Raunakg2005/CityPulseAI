'use client'

import { useEffect, useRef } from 'react'

interface MapClickHandlerProps {
  mapRef: any
  isSelectingDestination: boolean
  onDestinationSelected: (lat: number, lng: number, locationName: string) => void
}

export default function MapClickHandler({
  mapRef,
  isSelectingDestination,
  onDestinationSelected
}: MapClickHandlerProps) {
  const clickHandlerRef = useRef<Function | null>(null)

  useEffect(() => {
    if (!mapRef.current) return

    // Remove existing click handler
    if (clickHandlerRef.current) {
      mapRef.current.off('click', clickHandlerRef.current)
    }

    // Add new click handler if destination selection is active
    if (isSelectingDestination) {
      const handleClick = async (e: any) => {
        const { lat, lng } = e.latlng
        console.log(`🎯 Destination selected: ${lat}, ${lng}`)
        
        try {
          // Get location name for the clicked point
          const reverseResponse = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`
          )
          const locationData = await reverseResponse.json()
          const locationName = locationData.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`
          
          onDestinationSelected(lat, lng, locationName)
          
        } catch (error) {
          console.error('Failed to get location name:', error)
          onDestinationSelected(lat, lng, `${lat.toFixed(4)}, ${lng.toFixed(4)}`)
        }
      }

      mapRef.current.on('click', handleClick)
      clickHandlerRef.current = handleClick
    }

    return () => {
      if (clickHandlerRef.current && mapRef.current) {
        mapRef.current.off('click', clickHandlerRef.current)
      }
    }
  }, [mapRef, isSelectingDestination, onDestinationSelected])

  return null // This component doesn't render anything
}