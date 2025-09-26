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
import { Train, Bus, BugPlay as Subway, Clock, ChevronDown, ChevronUp } from "lucide-react"
import { useRealTimeData } from "@/hooks/use-real-time-data"

export function TransportStatus() {
  const { transportUpdates, isLoading } = useRealTimeData()
  const [isExpanded, setIsExpanded] = useState(false)

  const getTransportIcon = (type: string) => {
    switch (type) {
      case "metro":
        return Subway
      case "bus":
        return Bus
      case "train":
        return Train
      default:
        return Bus
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on_time":
        return "bg-green-500"
      case "delayed":
        return "bg-yellow-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string, delay?: number) => {
    switch (status) {
      case "on_time":
        return "On Time"
      case "delayed":
        return delay ? `Delayed ${delay}m` : "Delayed"
      case "cancelled":
        return "Cancelled"
      default:
        return "Unknown"
    }
  }

  const recentUpdates = transportUpdates.slice(0, isExpanded ? transportUpdates.length : 3)

  if (isLoading) {
    return (
      <div className="w-full max-w-sm">
        <ParchmentCard>
          <ParchmentCardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="animate-spin w-5 h-5 border-2 border-wood-brown border-t-transparent rounded-full"></div>
              <span className="text-sm">Loading transport...</span>
            </div>
          </ParchmentCardContent>
        </ParchmentCard>
      </div>
    )
  }

  if (transportUpdates.length === 0) {
    return null
  }

  return (
    <div className="w-full max-w-sm">
      <ParchmentCard className="shadow-lg">
        <ParchmentCardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <ParchmentCardTitle className="text-sm flex items-center gap-2">
              <span className="text-base">🚇</span>
              Franky's Transport
            </ParchmentCardTitle>
            {transportUpdates.length > 3 && (
              <PirateButton variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </PirateButton>
            )}
          </div>
        </ParchmentCardHeader>

        <ParchmentCardContent className="space-y-2 max-h-48 overflow-y-auto">
          {recentUpdates.map((update) => {
            const TransportIcon = getTransportIcon(update.type)

            return (
              <div key={update.id} className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg border">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-wood-brown rounded-full flex items-center justify-center">
                    <TransportIcon className="w-3 h-3 text-white" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-xs truncate">{update.line}</h4>
                    <Badge className={`${getStatusColor(update.status)} text-white text-xs`}>
                      {getStatusText(update.status, update.delay)}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(update.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            )
          })}

          {transportUpdates.length > 3 && !isExpanded && (
            <div className="text-center">
              <PirateButton variant="ghost" size="sm" onClick={() => setIsExpanded(true)} className="text-xs">
                Show {transportUpdates.length - 3} more
              </PirateButton>
            </div>
          )}
        </ParchmentCardContent>
      </ParchmentCard>
    </div>
  )
}
