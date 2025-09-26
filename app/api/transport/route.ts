import { NextResponse } from "next/server"

// Mock API endpoint for transport updates
export async function GET() {
  // In a real app, this would fetch from your FastAPI backend
  const transportUpdates = [
    {
      id: "1",
      type: "metro",
      line: "Blue Line",
      status: "delayed",
      delay: 5,
      timestamp: new Date().toISOString(),
    },
    {
      id: "2",
      type: "bus",
      line: "Route 123",
      status: "on_time",
      location: {
        lat: 19.076,
        lng: 72.8777,
      },
      timestamp: new Date().toISOString(),
    },
    {
      id: "3",
      type: "train",
      line: "Western Line",
      status: "on_time",
      timestamp: new Date().toISOString(),
    },
    {
      id: "4",
      type: "metro",
      line: "Red Line",
      status: "cancelled",
      timestamp: new Date().toISOString(),
    },
  ]

  return NextResponse.json(transportUpdates)
}
