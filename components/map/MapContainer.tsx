'use client'

import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'

export interface MapHandle {
  addMarker: (lat: number, lng: number, options?: any) => any
  removeLayer: (layer: any) => void
  clearMarkers: (type?: string) => void
  setView: (lat: number, lng: number, zoom?: number) => void
  fitBounds: (bounds: any) => void
  on: (event: string, callback: Function) => void
  off: (event: string, callback?: Function) => void
}

interface MapContainerProps {
  onMapReady?: (map: any) => void
  onMapClick?: (lat: number, lng: number) => void
  className?: string
}

const MapContainer = forwardRef<MapHandle, MapContainerProps>(
  ({ onMapReady, onMapClick, className = "w-full h-full" }, ref) => {
    const mapRef = useRef<HTMLDivElement>(null)
    const mapInstanceRef = useRef<any>(null)
    const markersRef = useRef<Map<string, any>>(new Map())

    useImperativeHandle(ref, () => ({
      addMarker: (lat: number, lng: number, options: any = {}) => {
        if (!mapInstanceRef.current) return null

        const L = require('leaflet')
        const marker = L.marker([lat, lng], {
          icon: options.icon || L.divIcon({
            html: options.html || '📍',
            className: 'text-2xl',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
          })
        }).addTo(mapInstanceRef.current)

        // Store marker with type for easy removal
        const markerId = `${options.type || 'default'}_${Date.now()}`
        markersRef.current.set(markerId, { marker, type: options.type || 'default' })

        if (options.popup) {
          marker.bindPopup(options.popup)
        }

        return marker
      },

      removeLayer: (layer: any) => {
        if (mapInstanceRef.current && layer) {
          mapInstanceRef.current.removeLayer(layer)
        }
      },

      clearMarkers: (type?: string) => {
        markersRef.current.forEach((markerData, id) => {
          if (!type || markerData.type === type) {
            mapInstanceRef.current?.removeLayer(markerData.marker)
            markersRef.current.delete(id)
          }
        })
      },

      setView: (lat: number, lng: number, zoom: number = 13) => {
        mapInstanceRef.current?.setView([lat, lng], zoom)
      },

      fitBounds: (bounds: any) => {
        mapInstanceRef.current?.fitBounds(bounds)
      },

      on: (event: string, callback: Function) => {
        mapInstanceRef.current?.on(event, callback)
      },

      off: (event: string, callback?: Function) => {
        mapInstanceRef.current?.off(event, callback)
      }
    }))

    useEffect(() => {
      const initMap = async () => {
        if (mapRef.current && !mapInstanceRef.current) {
          const L = (await import('leaflet')).default

          // Fix marker icons
          delete (L.Icon.Default.prototype as any)._getIconUrl
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
          })

          // Create map only once
          const map = L.map(mapRef.current).setView([19.0760, 72.8777], 12)

          // Add OpenStreetMap tiles
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
          }).addTo(map)

          mapInstanceRef.current = map

          console.log('🗺️ Map initialized successfully')

          // Notify parent that map is ready
          if (onMapReady) {
            onMapReady(map)
          }
        }
      }

      initMap()

      return () => {
        if (mapInstanceRef.current) {
          console.log('🗺️ Cleaning up map')
          mapInstanceRef.current.remove()
          mapInstanceRef.current = null
        }
      }
    }, []) // Empty dependency array to prevent re-initialization

    // Handle click events separately to avoid map re-initialization
    useEffect(() => {
      if (mapInstanceRef.current && onMapClick) {
        const handleClick = (e: any) => {
          onMapClick(e.latlng.lat, e.latlng.lng)
        }
        
        mapInstanceRef.current.on('click', handleClick)
        
        return () => {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.off('click', handleClick)
          }
        }
      }
    }, [onMapClick])

    return <div ref={mapRef} className={className} />
  }
)

MapContainer.displayName = 'MapContainer'

export default MapContainer