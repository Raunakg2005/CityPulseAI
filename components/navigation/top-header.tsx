"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Bell, Menu, X } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"
import { UserMenu } from "@/components/auth/user-menu"
import { JoinCrewModal } from "@/components/auth/join-crew-modal"
import { useAuth } from "@/hooks/use-auth"

interface TopHeaderProps {
  title?: string
  showBack?: boolean
  transparent?: boolean
}

export function TopHeader({ title, showBack = false, transparent = false }: TopHeaderProps) {
  const router = useRouter()
  const { user } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  return (
    <>
      <div
        className={`sticky top-0 z-40 ${transparent ? "bg-transparent" : "bg-parchment/95 backdrop-blur-sm border-b-2 border-treasure-gold"}`}
      >
        <div className="flex items-center justify-between p-4">
          {/* Left Side */}
          <div className="flex items-center gap-3">
            {showBack && (
              <PirateButton variant="ghost" onClick={() => router.back()}>
                <X className="w-5 h-5" />
              </PirateButton>
            )}
            {title ? (
              <h1 className="font-pirata text-xl text-pirate-red">{title}</h1>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-pirate-red rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CP</span>
                </div>
                <span className="font-pirata text-xl text-pirate-red">CityPulse</span>
              </div>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {user && (
              <PirateButton variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </PirateButton>
            )}

            {user ? (
              <UserMenu />
            ) : (
              <div className="flex items-center gap-2">
                <PirateButton variant="ghost" size="sm" onClick={() => setShowAuthModal(true)}>
                  Join Crew
                </PirateButton>
                <PirateButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className="md:hidden"
                >
                  <Menu className="w-5 h-5" />
                </PirateButton>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && !user && (
          <div className="md:hidden bg-parchment border-t border-treasure-gold p-4">
            <div className="space-y-2">
              <PirateButton variant="ghost" className="w-full justify-start" onClick={() => router.push("/map")}>
                Explore the Grand Line
              </PirateButton>
              <PirateButton variant="ghost" className="w-full justify-start" onClick={() => router.push("/chat")}>
                Chat with Crew
              </PirateButton>
              <PirateButton className="w-full" onClick={() => setShowAuthModal(true)}>
                Join the Crew
              </PirateButton>
            </div>
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <JoinCrewModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
