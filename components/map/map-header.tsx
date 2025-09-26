"use client"

import { useState } from "react"
import { PirateButton } from "@/components/ui/pirate-button"
import { Input } from "@/components/ui/input"
import { UserMenu } from "@/components/auth/user-menu"
import { JoinCrewModal } from "@/components/auth/join-crew-modal"
import { Search, Navigation, MessageCircle } from "lucide-react"
import { CompassLoading } from "@/components/ui/compass-loading"
import Link from "next/link"

interface MapHeaderProps {
  onLocationSelect: (location: any) => void
  onRouteGenerate: (route: any) => void
}

export function MapHeader({ onLocationSelect, onRouteGenerate }: MapHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  // Mock user - in real app this would come from useAuth
  const currentUser = {
    name: "Captain Morgan",
    email: "captain@citypulse.com",
    bounty: 15000,
    favoriteCharacter: "luffy",
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)
    // Simulate AI search
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSearching(false)

    // Mock search result
    const mockLocation = {
      id: 999,
      name: searchQuery,
      type: "search_result",
      coordinates: [19.076, 72.8777],
      description: `AI-generated result for "${searchQuery}"`,
      rating: 4.3,
    }
    onLocationSelect(mockLocation)
  }

  return (
    <header className="wood-texture p-4 shadow-lg relative z-30">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-treasure-gold rounded-full flex items-center justify-center">
              <Navigation className="w-6 h-6 text-charcoal" />
            </div>
            <div>
              <h1 className="font-pirate text-xl text-white">The Grand Line</h1>
              <p className="text-white/70 text-xs">Navigate Mumbai's Waters</p>
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <Link href="/chat">
              <PirateButton variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <MessageCircle className="w-4 h-4 mr-2" />
                Transponder Snail
              </PirateButton>
            </Link>

            {currentUser ? (
              <UserMenu user={currentUser} />
            ) : (
              <JoinCrewModal>
                <PirateButton variant="treasure" size="sm">
                  Join the Crew
                </PirateButton>
              </JoinCrewModal>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Set course for... (e.g., 'Find the best street food near Colaba')"
              className="pl-12 pr-24 h-12 text-base parchment-texture border-2 border-treasure-gold/30 focus:border-treasure-gold bg-white/90"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <PirateButton
              size="sm"
              variant="treasure"
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
            >
              {isSearching ? <CompassLoading size="sm" /> : "Navigate"}
            </PirateButton>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2 mt-3 justify-center">
            <PirateButton
              variant="ghost"
              size="sm"
              className="text-white/80 hover:bg-white/10 text-xs"
              onClick={() => setSearchQuery("Find the best biryani in Mumbai")}
            >
              🍛 Best Biryani
            </PirateButton>
            <PirateButton
              variant="ghost"
              size="sm"
              className="text-white/80 hover:bg-white/10 text-xs"
              onClick={() => setSearchQuery("Show me historic forts")}
            >
              🏰 Historic Forts
            </PirateButton>
            <PirateButton
              variant="ghost"
              size="sm"
              className="text-white/80 hover:bg-white/10 text-xs"
              onClick={() => setSearchQuery("Avoid traffic to Bandra")}
            >
              🚗 Avoid Traffic
            </PirateButton>
          </div>
        </div>
      </div>
    </header>
  )
}
