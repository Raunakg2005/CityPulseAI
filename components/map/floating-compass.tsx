"use client"

import { PirateButton } from "@/components/ui/pirate-button"
import { Navigation } from "lucide-react"

interface FloatingCompassProps {
  onCenterMap: () => void
}

export function FloatingCompass({ onCenterMap }: FloatingCompassProps) {
  return (
    <div className="absolute bottom-6 right-6 z-10">
      <PirateButton
        variant="treasure"
        size="icon"
        className="w-14 h-14 rounded-full shadow-2xl treasure-glow animate-float"
        onClick={onCenterMap}
      >
        <Navigation className="w-6 h-6" />
      </PirateButton>
    </div>
  )
}
