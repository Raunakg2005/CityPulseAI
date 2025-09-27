import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get('lat')
  const lng = searchParams.get('lng')
  const radius = searchParams.get('radius') || '5000'

  if (!lat || !lng) {
    return NextResponse.json({ error: 'Latitude and longitude are required' }, { status: 400 })
  }

  try {
    const apiKey = process.env.TRAFFIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'Traffic API key not configured' }, { status: 500 })
    }

    // TomTom Traffic Incidents API
    const bbox = calculateBoundingBox(parseFloat(lat), parseFloat(lng), parseInt(radius))
    const tomtomUrl = `https://api.tomtom.com/traffic/services/5/incidentDetails?bbox=${bbox}&fields={incidents{type,geometry{type,coordinates},properties{incidentType,magnitudeOfDelay,events{description,code,iconCategory}}}}&language=en-GB&categoryFilter=0,1,2,3,4,5,6,7,8,9,10,11,14&timeValidityFilter=present&key=${apiKey}`

    const response = await fetch(tomtomUrl)
    
    if (!response.ok) {
      throw new Error(`TomTom API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    // Transform TomTom data to our format
    const incidents = (data.incidents || []).map((incident: any) => {
      const coords = incident.geometry?.coordinates?.[0]
      const properties = incident.properties || {}
      const events = properties.events || [{}]
      const mainEvent = events[0] || {}

      return {
        id: `tomtom_${incident.properties?.id || Math.random().toString()}`,
        type: mapTomTomIncidentType(properties.incidentType),
        description: mainEvent.description || 'Traffic incident',
        magnitudeOfDelay: properties.magnitudeOfDelay || 0,
        geometry: {
          coordinates: coords || [lng, lat]
        },
        startTime: new Date().toISOString(),
        location: {
          address: `Near ${parseFloat(lat).toFixed(4)}, ${parseFloat(lng).toFixed(4)}`
        }
      }
    })

    return NextResponse.json({
      incidents,
      source: 'tomtom',
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Traffic incidents API error:', error)
    
    // Return mock data for development
    const mockIncidents = [
      {
        id: 'mock_1',
        type: 'ACCIDENT',
        description: 'Vehicle breakdown on Western Express Highway',
        magnitudeOfDelay: 15,
        geometry: {
          coordinates: [parseFloat(lng) + 0.01, parseFloat(lat) + 0.01]
        },
        startTime: new Date().toISOString(),
        location: {
          address: 'Western Express Highway, Mumbai'
        }
      },
      {
        id: 'mock_2',
        type: 'CONSTRUCTION',
        description: 'Road construction work in progress',
        magnitudeOfDelay: 8,
        geometry: {
          coordinates: [parseFloat(lng) - 0.01, parseFloat(lat) - 0.01]
        },
        startTime: new Date().toISOString(),
        location: {
          address: 'Link Road, Bandra'
        }
      }
    ]

    return NextResponse.json({
      incidents: mockIncidents,
      source: 'mock',
      timestamp: new Date().toISOString()
    })
  }
}

function calculateBoundingBox(lat: number, lng: number, radiusMeters: number) {
  // Convert radius from meters to degrees (approximate)
  const radiusDegrees = radiusMeters / 111000 // roughly 111km per degree
  
  const minLat = lat - radiusDegrees
  const maxLat = lat + radiusDegrees
  const minLng = lng - radiusDegrees
  const maxLng = lng + radiusDegrees

  return `${minLng},${minLat},${maxLng},${maxLat}`
}

function mapTomTomIncidentType(incidentType: number): string {
  switch (incidentType) {
    case 0: return 'TRAFFIC_JAM'
    case 1: return 'ACCIDENT'
    case 2: return 'ACCIDENT'
    case 3: return 'ROAD_CLOSURE'
    case 4: return 'CONSTRUCTION'
    case 5: return 'CONSTRUCTION'
    case 6: return 'ROAD_CLOSURE'
    case 7: return 'TRAFFIC_JAM'
    case 8: return 'ACCIDENT'
    case 9: return 'CONSTRUCTION'
    case 10: return 'TRAFFIC_JAM'
    case 11: return 'CONSTRUCTION'
    case 14: return 'TRAFFIC_JAM'
    default: return 'TRAFFIC_JAM'
  }
}