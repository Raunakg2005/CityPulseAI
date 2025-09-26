"use client"

import { ParchmentCard, ParchmentCardContent } from "@/components/ui/parchment-card"
import { Badge } from "@/components/ui/badge"
import { Cloud, Sun, CloudRain, Wind, Eye, Droplets } from "lucide-react"
import { useRealTimeData } from "@/hooks/use-real-time-data"

export function WeatherWidget() {
  const { weather, isLoading } = useRealTimeData()

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase()
    if (lowerCondition.includes("rain")) return CloudRain
    if (lowerCondition.includes("cloud")) return Cloud
    if (lowerCondition.includes("sun") || lowerCondition.includes("clear")) return Sun
    return Cloud
  }

  const getWeatherEmoji = (condition: string) => {
    const lowerCondition = condition.toLowerCase()
    if (lowerCondition.includes("rain")) return "🌧️"
    if (lowerCondition.includes("cloud")) return "☁️"
    if (lowerCondition.includes("sun") || lowerCondition.includes("clear")) return "☀️"
    return "🌤️"
  }

  if (isLoading || !weather) {
    return (
      <div className="w-full max-w-sm">
        <ParchmentCard>
          <ParchmentCardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="animate-spin w-5 h-5 border-2 border-ocean-blue border-t-transparent rounded-full"></div>
              <span className="text-sm">Loading weather...</span>
            </div>
          </ParchmentCardContent>
        </ParchmentCard>
      </div>
    )
  }

  const WeatherIcon = getWeatherIcon(weather.condition)

  return (
    <div className="w-full">
      <ParchmentCard className="shadow-lg">
        <ParchmentCardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">{getWeatherEmoji(weather.condition)}</span>
              <h3 className="font-pirate text-sm text-ocean-blue">Weather Report</h3>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold">{weather.temperature}°C</div>
              <div className="text-xs text-muted-foreground">{weather.condition}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Droplets className="w-3 h-3 text-blue-500" />
              <span>{weather.humidity}% humidity</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-3 h-3 text-gray-500" />
              <span>{weather.windSpeed} km/h wind</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-3 h-3 text-green-500" />
              <span>{weather.visibility} km visibility</span>
            </div>
          </div>

          {weather.alerts && weather.alerts.length > 0 && (
            <div className="mt-3 pt-3 border-t">
              <h4 className="text-xs font-medium text-yellow-700 mb-2">Weather Alerts</h4>
              <div className="flex flex-wrap gap-1">
                {weather.alerts.map((alert, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {alert}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
            Updated: {new Date(weather.timestamp).toLocaleTimeString()}
          </div>
        </ParchmentCardContent>
      </ParchmentCard>
    </div>
  )
}
