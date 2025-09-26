"use client"

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in Leaflet with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface OpenStreetMapProps {
  center?: [number, number]
  zoom?: number
  className?: string
}

export default function OpenStreetMap({ 
  center = [19.0760, 72.8777], // Mumbai coordinates
  zoom = 12,
  className = "h-full w-full"
}: OpenStreetMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Create map
    const map = L.map(mapRef.current).setView(center, zoom)

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    // Add some Mumbai landmarks
    const landmarks = [
      { name: 'Gateway of India', coords: [18.9220, 72.8347] as [number, number] },
      { name: 'Marine Drive', coords: [18.9434, 72.8248] as [number, number] },
      { name: 'Juhu Beach', coords: [19.1075, 72.8263] as [number, number] },
      { name: 'CST Station', coords: [18.9398, 72.8355] as [number, number] },
      { name: 'Leopold Cafe', coords: [18.9212, 72.8311] as [number, number] }
    ]

    // Add markers for landmarks
    landmarks.forEach(landmark => {
      L.marker(landmark.coords)
        .addTo(map)
        .bindPopup(`<b>${landmark.name}</b><br/>Popular Mumbai location`)
    })

    mapInstanceRef.current = map

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [center, zoom])

  return (
    <div className={className}>
      <div ref={mapRef} className="h-full w-full rounded-lg" />
    </div>
  )
}