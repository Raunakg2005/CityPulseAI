"use client"

import { useState, useEffect } from "react"

export interface TrafficIncident {
  id: string
  type: "ACCIDENT" | "CONSTRUCTION" | "ROAD_CLOSURE" | "TRAFFIC_JAM"
  description: string
  severity: "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  location: {
    lat: number
    lng: number
    address: string
  }
  delay: number // in minutes
  distance: number // in meters from user
  startTime: string
  endTime?: string
}

export interface TrafficFlow {
  roadName: string
  currentSpeed: number
  freeFlowSpeed: number
  congestionLevel: "LIGHT" | "MODERATE" | "HEAVY" | "SEVERE"
  delay: number
  location: {
    lat: number
    lng: number
  }
}

export interface TrafficData {
  incidents: TrafficIncident[]
  flows: TrafficFlow[]
  summary: {
    totalIncidents: number
    criticalIncidents: number
    averageDelay: number
    congestionLevel: "LIGHT" | "MODERATE" | "HEAVY" | "SEVERE"
  }
}

interface UseTrafficOptions {
  lat: number
  lng: number
  radius?: number // in meters, default 5000
  enabled?: boolean
}

export function useTraffic({ lat, lng, radius = 5000, enabled = true }: UseTrafficOptions) {
  const [data, setData] = useState<TrafficData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || !lat || !lng) return

    const fetchTrafficData = async () => {
      setIsLoading(true)
      setError(null)

      try {
        // TomTom Traffic Incidents API
        const incidentsResponse = await fetch(
          `/api/traffic/incidents?lat=${lat}&lng=${lng}&radius=${radius}`
        )

        if (!incidentsResponse.ok) {
          throw new Error(`Traffic API error: ${incidentsResponse.status}`)
        }

        const incidentsData = await incidentsResponse.json()

        // TomTom Traffic Flow API
        const flowResponse = await fetch(
          `/api/traffic/flow?lat=${lat}&lng=${lng}&radius=${radius}`
        )

        const flowData = flowResponse.ok ? await flowResponse.json() : { flows: [] }

        // Process and format the data
        const incidents: TrafficIncident[] = (incidentsData.incidents || []).map((incident: any) => ({
          id: incident.id || Math.random().toString(),
          type: mapIncidentType(incident.type),
          description: incident.description || 'Traffic incident',
          severity: mapSeverity(incident.magnitudeOfDelay),
          location: {
            lat: incident.geometry?.coordinates?.[1] || lat,
            lng: incident.geometry?.coordinates?.[0] || lng,
            address: incident.location?.address || 'Unknown location'
          },
          delay: incident.delay || 0,
          distance: calculateDistance(lat, lng, incident.geometry?.coordinates?.[1], incident.geometry?.coordinates?.[0]),
          startTime: incident.startTime || new Date().toISOString(),
          endTime: incident.endTime
        }))

        const flows: TrafficFlow[] = (flowData.flows || []).map((flow: any) => ({
          roadName: flow.roadName || 'Unknown road',
          currentSpeed: flow.currentSpeed || 0,
          freeFlowSpeed: flow.freeFlowSpeed || 50,
          congestionLevel: mapCongestionLevel(flow.currentSpeed, flow.freeFlowSpeed),
          delay: flow.delay || 0,
          location: {
            lat: flow.coordinates?.latitude || lat,
            lng: flow.coordinates?.longitude || lng
          }
        }))

        const criticalIncidents = incidents.filter(i => i.severity === 'CRITICAL').length
        const averageDelay = incidents.length > 0 
          ? incidents.reduce((sum, i) => sum + i.delay, 0) / incidents.length 
          : 0

        const overallCongestion = flows.length > 0
          ? getOverallCongestion(flows.map(f => f.congestionLevel))
          : 'LIGHT'

        setData({
          incidents,
          flows,
          summary: {
            totalIncidents: incidents.length,
            criticalIncidents,
            averageDelay: Math.round(averageDelay),
            congestionLevel: overallCongestion
          }
        })

      } catch (err) {
        console.error('Traffic data fetch error:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch traffic data')
      } finally {
        setIsLoading(false)
      }
    }

    fetchTrafficData()

    // Refresh every 2 minutes
    const interval = setInterval(fetchTrafficData, 2 * 60 * 1000)
    return () => clearInterval(interval)
  }, [lat, lng, radius, enabled])

  return { data, isLoading, error }
}

// Helper functions
function mapIncidentType(type: string): TrafficIncident['type'] {
  switch (type?.toLowerCase()) {
    case 'accident':
    case 'incident':
      return 'ACCIDENT'
    case 'construction':
    case 'roadwork':
      return 'CONSTRUCTION'
    case 'closure':
    case 'roadclosure':
      return 'ROAD_CLOSURE'
    default:
      return 'TRAFFIC_JAM'
  }
}

function mapSeverity(delay: number): TrafficIncident['severity'] {
  if (delay > 30) return 'CRITICAL'
  if (delay > 15) return 'HIGH'
  if (delay > 5) return 'MODERATE'
  return 'LOW'
}

function mapCongestionLevel(currentSpeed: number, freeFlowSpeed: number): TrafficFlow['congestionLevel'] {
  const ratio = currentSpeed / freeFlowSpeed
  if (ratio > 0.8) return 'LIGHT'
  if (ratio > 0.6) return 'MODERATE'
  if (ratio > 0.4) return 'HEAVY'
  return 'SEVERE'
}

function getOverallCongestion(levels: TrafficFlow['congestionLevel'][]): TrafficFlow['congestionLevel'] {
  const severeCounts = levels.filter(l => l === 'SEVERE').length
  const heavyCounts = levels.filter(l => l === 'HEAVY').length
  
  if (severeCounts > levels.length * 0.3) return 'SEVERE'
  if (heavyCounts > levels.length * 0.4) return 'HEAVY'
  if (levels.filter(l => l === 'MODERATE').length > levels.length * 0.5) return 'MODERATE'
  return 'LIGHT'
}

function calculateDistance(lat1: number, lng1: number, lat2?: number, lng2?: number): number {
  if (!lat2 || !lng2) return 0
  
  const R = 6371e3 // Earth's radius in meters
  const φ1 = lat1 * Math.PI/180
  const φ2 = lat2 * Math.PI/180
  const Δφ = (lat2-lat1) * Math.PI/180
  const Δλ = (lng2-lng1) * Math.PI/180

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
          Math.cos(φ1) * Math.cos(φ2) *
          Math.sin(Δλ/2) * Math.sin(Δλ/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

  return R * c
}