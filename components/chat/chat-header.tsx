"use client"

import { PirateButton } from "@/components/ui/pirate-button"
import { UserMenu } from "@/components/auth/user-menu"
import { JoinCrewModal } from "@/components/auth/join-crew-modal"
import { Trash2, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface ChatHeaderProps {
  onClearChat: () => void
}

export function ChatHeader({ onClearChat }: ChatHeaderProps) {
  // Mock user - in real app this would come from useAuth
  const currentUser = {
    name: "Captain Morgan",
    email: "captain@citypulse.com",
    bounty: 15000,
    favoriteCharacter: "luffy",
  }

  return (
    <header className="wood-texture p-4 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/map">
            <PirateButton variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Map
            </PirateButton>
          </Link>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-treasure-gold rounded-full flex items-center justify-center">
              <span className="text-xl">📞</span>
            </div>
            <div>
              <h1 className="font-pirate text-xl text-white">Transponder Snail</h1>
              <p className="text-white/70 text-xs">Talk to Your AI Crew</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <PirateButton variant="ghost" size="sm" className="text-white hover:bg-white/10" onClick={onClearChat}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Log
          </PirateButton>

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
    </header>
  )
}
