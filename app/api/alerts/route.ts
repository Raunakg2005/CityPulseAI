import { NextResponse } from "next/server"

// Mock API endpoint for alerts
export async function GET() {
  // In a real app, this would fetch from your FastAPI backend
  const alerts = [
    {
      id: "1",
      type: "traffic",
      title: "Heavy Traffic on Marine Drive",
      description: "Slow moving traffic due to ongoing construction work",
      location: {
        lat: 18.9435,
        lng: 72.8234,
        address: "Marine Drive, Mumbai",
      },
      severity: "medium",
      timestamp: new Date().toISOString(),
      source: "Mumbai Traffic Police",
    },
    {
      id: "2",
      type: "event",
      title: "Festival Procession",
      description: "Road closure expected from 6 PM to 10 PM",
      location: {
        lat: 18.9067,
        lng: 72.8147,
        address: "Colaba Causeway, Mumbai",
      },
      severity: "high",
      timestamp: new Date().toISOString(),
      source: "BMC Alerts",
    },
    {
      id: "3",
      type: "construction",
      title: "Metro Construction Work",
      description: "Lane closure on Western Express Highway",
      location: {
        lat: 19.076,
        lng: 72.8777,
        address: "Western Express Highway, Mumbai",
      },
      severity: "low",
      timestamp: new Date().toISOString(),
      source: "MMRDA",
    },
  ]

  return NextResponse.json(alerts)
}
