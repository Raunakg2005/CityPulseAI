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

    // TomTom Traffic Flow API
    const tomtomUrl = `https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${lat},${lng}&unit=KMPH&key=${apiKey}`

    const response = await fetch(tomtomUrl)
    
    if (!response.ok) {
      throw new Error(`TomTom API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    // Transform TomTom flow data to our format
    const flowSegmentData = data.flowSegmentData || {}
    
    const flows = [{
      roadName: flowSegmentData.roadName || `Road near ${parseFloat(lat).toFixed(4)}, ${parseFloat(lng).toFixed(4)}`,
      currentSpeed: flowSegmentData.currentSpeed || 0,
      freeFlowSpeed: flowSegmentData.freeFlowSpeed || 50,
      delay: Math.max(0, Math.round(((flowSegmentData.freeFlowSpeed || 50) - (flowSegmentData.currentSpeed || 0)) / (flowSegmentData.freeFlowSpeed || 50) * 30)), // estimated delay in minutes
      coordinates: {
        latitude: parseFloat(lat),
        longitude: parseFloat(lng)
      }
    }]

    return NextResponse.json({
      flows,
      source: 'tomtom',
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Traffic flow API error:', error)
    
    // Return mock flow data for development
    const mockFlows = [
      {
        roadName: 'Western Express Highway',
        currentSpeed: 25,
        freeFlowSpeed: 80,
        delay: 12,
        coordinates: {
          latitude: parseFloat(lat),
          longitude: parseFloat(lng)
        }
      },
      {
        roadName: 'Eastern Express Highway',
        currentSpeed: 45,
        freeFlowSpeed: 70,
        delay: 6,
        coordinates: {
          latitude: parseFloat(lat) + 0.01,
          longitude: parseFloat(lng) + 0.01
        }
      }
    ]

    return NextResponse.json({
      flows: mockFlows,
      source: 'mock',
      timestamp: new Date().toISOString()
    })
  }
}