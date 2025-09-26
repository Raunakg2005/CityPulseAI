"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PirateButton } from "@/components/ui/pirate-button"
import {
  ParchmentCard,
  ParchmentCardContent,
  ParchmentCardDescription,
  ParchmentCardHeader,
  ParchmentCardTitle,
} from "@/components/ui/parchment-card"
import { CompassLoading } from "@/components/ui/compass-loading"
import { JoinCrewModal } from "@/components/auth/join-crew-modal"
import { TopHeader } from "@/components/navigation/top-header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { Input } from "@/components/ui/input"
import { MapPin, MessageCircle, Bookmark, User, Search } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const { user } = useAuth()

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsLoading(true)
      // Simulate loading then navigate to map with search
      setTimeout(() => {
        router.push(`/map?search=${encodeURIComponent(searchQuery)}`)
        setIsLoading(false)
      }, 1500)
    }
  }

  const handleStartAdventure = () => {
    if (user) {
      router.push("/map")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sea-foam/20 to-parchment pb-20 md:pb-0">
      <TopHeader />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 text-center">
        <div className="animate-float mb-8">
          <div className="w-24 h-24 bg-pirate-red rounded-full flex items-center justify-center mx-auto mb-6 treasure-glow">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-12 h-12 text-white"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>

        <h2 className="font-pirate text-4xl md:text-6xl text-pirate-red mb-4">Set Course for Adventure!</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Navigate Mumbai like a true pirate with AI-powered city guidance. Your personal crew of AI navigators will
          chart the perfect course for any adventure.
        </p>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Set course for..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="pl-10 h-12 text-lg parchment-texture border-2 border-pirate-red/20 focus:border-pirate-red"
            />
            <PirateButton
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={handleSearch}
            >
              Navigate
            </PirateButton>
          </div>
        </div>

        {isLoading && (
          <div className="mb-8">
            <CompassLoading size="lg" />
            <p className="text-pirate-red font-medium mt-2">Assembling the crew...</p>
          </div>
        )}
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="font-pirate text-3xl text-center text-pirate-red mb-8">Your Straw Hat Crew</h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ParchmentCard className="text-center hover:scale-105 transition-transform">
            <ParchmentCardHeader>
              <div className="w-16 h-16 bg-ocean-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <ParchmentCardTitle className="text-xl">Nami</ParchmentCardTitle>
              <ParchmentCardDescription>The Navigator</ParchmentCardDescription>
            </ParchmentCardHeader>
            <ParchmentCardContent>
              <p className="text-sm">
                Charts the most efficient and exciting routes through Mumbai's bustling streets.
              </p>
            </ParchmentCardContent>
          </ParchmentCard>

          <ParchmentCard className="text-center hover:scale-105 transition-transform">
            <ParchmentCardHeader>
              <div className="w-16 h-16 bg-treasure-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-charcoal" />
              </div>
              <ParchmentCardTitle className="text-xl">Luffy</ParchmentCardTitle>
              <ParchmentCardDescription>The Captain</ParchmentCardDescription>
            </ParchmentCardHeader>
            <ParchmentCardContent>
              <p className="text-sm">
                Your adventure companion who understands your goals and assembles the right crew.
              </p>
            </ParchmentCardContent>
          </ParchmentCard>

          <ParchmentCard className="text-center hover:scale-105 transition-transform">
            <ParchmentCardHeader>
              <div className="w-16 h-16 bg-pirate-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Bookmark className="w-8 h-8 text-white" />
              </div>
              <ParchmentCardTitle className="text-xl">Sanji</ParchmentCardTitle>
              <ParchmentCardDescription>The Chef</ParchmentCardDescription>
            </ParchmentCardHeader>
            <ParchmentCardContent>
              <p className="text-sm">Discovers the ultimate culinary experiences from street food to fine dining.</p>
            </ParchmentCardContent>
          </ParchmentCard>

          <ParchmentCard className="text-center hover:scale-105 transition-transform">
            <ParchmentCardHeader>
              <div className="w-16 h-16 bg-wood-brown rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <ParchmentCardTitle className="text-xl">Robin</ParchmentCardTitle>
              <ParchmentCardDescription>The Archaeologist</ParchmentCardDescription>
            </ParchmentCardHeader>
            <ParchmentCardContent>
              <p className="text-sm">Uncovers the rich history and hidden stories behind every Mumbai landmark.</p>
            </ParchmentCardContent>
          </ParchmentCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="wood-texture py-16 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-pirate text-3xl text-white mb-4">Ready to Begin Your Voyage?</h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of adventurers who have discovered Mumbai's hidden treasures with the help of their AI crew.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <PirateButton variant="treasure" size="lg" onClick={handleStartAdventure}>
                Start Your Adventure
              </PirateButton>
            ) : (
              <JoinCrewModal>
                <PirateButton variant="treasure" size="lg">
                  Start Your Adventure
                </PirateButton>
              </JoinCrewModal>
            )}
            <PirateButton
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-charcoal"
              onClick={() => router.push("/map")}
            >
              Explore Map
            </PirateButton>
          </div>
        </div>
      </section>

      <BottomNav />
    </div>
  )
}
