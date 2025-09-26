import { NextResponse } from "next/server"

// Mock API endpoint for weather data
export async function GET() {
  // In a real app, this would fetch from OpenWeatherMap API
  const weather = {
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 75,
    windSpeed: 12,
    visibility: 8,
    alerts: ["High humidity expected", "UV index moderate"],
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(weather)
}
