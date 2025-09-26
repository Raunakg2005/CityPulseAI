"use client"

import { useState } from "react"
import {
  ParchmentCard,
  ParchmentCardContent,
  ParchmentCardHeader,
  ParchmentCardTitle,
} from "@/components/ui/parchment-card"
import { Badge } from "@/components/ui/badge"
import { PirateButton } from "@/components/ui/pirate-button"
import { Clock, X, ChevronDown, ChevronUp } from "lucide-react"
import { useRealTimeData } from "@/hooks/use-real-time-data"

export function AlertPanel() {
  const { alerts, isLoading, connectionStatus } = useRealTimeData()
  const [isExpanded, setIsExpanded] = useState(false)
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])

  const visibleAlerts = alerts.filter((alert) => !dismissedAlerts.includes(alert.id))
  const recentAlerts = visibleAlerts.slice(0, isExpanded ? visibleAlerts.length : 2)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "traffic":
        return "🚗"
      case "accident":
        return "⚠️"
      case "construction":
        return "🚧"
      case "event":
        return "🎉"
      default:
        return "📢"
    }
  }

  const dismissAlert = (alertId: string) => {
    setDismissedAlerts((prev) => [...prev, alertId])
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffMinutes = Math.floor((now.getTime() - alertTime.getTime()) / (1000 * 60))

    if (diffMinutes < 1) return "Just now"
    if (diffMinutes < 60) return `${diffMinutes}m ago`
    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    return `${Math.floor(diffHours / 24)}d ago`
  }

  if (isLoading) {
    return (
      <div className="w-full">
        <ParchmentCard>
          <ParchmentCardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="animate-spin w-5 h-5 border-2 border-pirate-red border-t-transparent rounded-full"></div>
              <span className="text-sm">Loading alerts...</span>
            </div>
          </ParchmentCardContent>
        </ParchmentCard>
      </div>
    )
  }

  if (visibleAlerts.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      <ParchmentCard className="shadow-lg">
        <ParchmentCardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ParchmentCardTitle className="text-sm flex items-center gap-2">
                <span className="text-base">⚔️</span>
                Zoro's Safety Alerts
              </ParchmentCardTitle>
              <div
                className={`w-2 h-2 rounded-full ${connectionStatus === "connected" ? "bg-green-500" : "bg-red-500"}`}
              ></div>
            </div>
            {visibleAlerts.length > 2 && (
              <PirateButton variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </PirateButton>
            )}
          </div>
        </ParchmentCardHeader>

        <ParchmentCardContent className="space-y-2 max-h-48 md:max-h-64 overflow-y-auto">
          {recentAlerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-2 p-2 bg-muted/30 rounded-lg border">
              <div className="flex-shrink-0">
                <div
                  className={`w-6 h-6 ${alert.severity === "high" ? "bg-red-500" : alert.severity === "medium" ? "bg-yellow-500" : "bg-blue-500"} rounded-full flex items-center justify-center`}
                >
                  <span className="text-xs">
                    {alert.type === "traffic"
                      ? "🚗"
                      : alert.type === "accident"
                        ? "⚠️"
                        : alert.type === "construction"
                          ? "🚧"
                          : "📢"}
                  </span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <h4 className="font-medium text-xs leading-tight">{alert.title}</h4>
                  <PirateButton
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5 p-0 flex-shrink-0"
                    onClick={() => dismissAlert(alert.id)}
                  >
                    <X className="w-3 h-3" />
                  </PirateButton>
                </div>

                <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{alert.description}</p>

                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimeAgo(alert.timestamp)}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {alert.source}
                  </Badge>
                </div>
              </div>
            </div>
          ))}

          {visibleAlerts.length > 2 && !isExpanded && (
            <div className="text-center">
              <PirateButton variant="ghost" size="sm" onClick={() => setIsExpanded(true)} className="text-xs">
                Show {visibleAlerts.length - 2} more alerts
              </PirateButton>
            </div>
          )}
        </ParchmentCardContent>
      </ParchmentCard>
    </div>
  )
}
