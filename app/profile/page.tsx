"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Heart, MessageCircle, Settings, LogOut, Edit, Camera } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"
import { ParchmentCard } from "@/components/ui/parchment-card"
import { TopHeader } from "@/components/navigation/top-header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { useAuth } from "@/hooks/use-auth"

export default function ProfilePage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [stats, setStats] = useState({
    placesVisited: 0,
    treasuresSaved: 0,
    crewChats: 0,
    bountyPoints: 0,
  })

  useEffect(() => {
    if (!user) {
      router.push("/")
      return
    }
    fetchUserStats()
  }, [user])

  const fetchUserStats = async () => {
    try {
      // Mock stats - replace with actual API call
      setStats({
        placesVisited: 23,
        treasuresSaved: 12,
        crewChats: 45,
        bountyPoints: 1250,
      })
    } catch (error) {
      console.error("Error fetching user stats:", error)
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark pb-20">
      <TopHeader title="Pirate Profile" />

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <ParchmentCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="w-20 h-20 bg-pirate-red rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user.name?.charAt(0) || "P"}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-treasure-gold rounded-full flex items-center justify-center text-white">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="font-pirata text-2xl text-pirate-red">{user.name || "Pirate Adventurer"}</h2>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-treasure-gold font-semibold">
                  Bounty: {stats.bountyPoints.toLocaleString()} berries
                </span>
              </div>
            </div>
            <PirateButton variant="ghost" size="sm">
              <Edit className="w-4 h-4" />
            </PirateButton>
          </div>

          {/* Adventure Type */}
          <div className="bg-treasure-gold/10 p-3 rounded-lg">
            <h3 className="font-semibold text-ink mb-1">Adventure Type</h3>
            <p className="text-sm text-gray-600">{user.adventureType || "Explorer"}</p>
          </div>
        </ParchmentCard>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <ParchmentCard className="text-center">
            <MapPin className="w-8 h-8 text-pirate-red mx-auto mb-2" />
            <div className="text-2xl font-bold text-ink">{stats.placesVisited}</div>
            <div className="text-sm text-gray-600">Places Visited</div>
          </ParchmentCard>

          <ParchmentCard className="text-center">
            <Heart className="w-8 h-8 text-pirate-red mx-auto mb-2" />
            <div className="text-2xl font-bold text-ink">{stats.treasuresSaved}</div>
            <div className="text-sm text-gray-600">Treasures Saved</div>
          </ParchmentCard>

          <ParchmentCard className="text-center">
            <MessageCircle className="w-8 h-8 text-pirate-red mx-auto mb-2" />
            <div className="text-2xl font-bold text-ink">{stats.crewChats}</div>
            <div className="text-sm text-gray-600">Crew Chats</div>
          </ParchmentCard>

          <ParchmentCard className="text-center">
            <div className="w-8 h-8 bg-treasure-gold rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">
              B
            </div>
            <div className="text-2xl font-bold text-ink">{stats.bountyPoints}</div>
            <div className="text-sm text-gray-600">Bounty Points</div>
          </ParchmentCard>
        </div>

        {/* Quick Actions */}
        <ParchmentCard>
          <h3 className="font-pirata text-xl text-pirate-red mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <PirateButton variant="ghost" className="w-full justify-start" onClick={() => router.push("/saved")}>
              <Heart className="w-5 h-5 mr-3" />
              My Treasure Map
            </PirateButton>

            <PirateButton variant="ghost" className="w-full justify-start" onClick={() => router.push("/chat")}>
              <MessageCircle className="w-5 h-5 mr-3" />
              Chat with Crew
            </PirateButton>

            <PirateButton variant="ghost" className="w-full justify-start">
              <Settings className="w-5 h-5 mr-3" />
              Settings
            </PirateButton>
          </div>
        </ParchmentCard>

        {/* Achievements */}
        <ParchmentCard>
          <h3 className="font-pirata text-xl text-pirate-red mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 bg-treasure-gold/10 rounded">
              <div className="w-10 h-10 bg-treasure-gold rounded-full flex items-center justify-center text-white font-bold">
                🏆
              </div>
              <div>
                <div className="font-semibold text-ink">Explorer Badge</div>
                <div className="text-sm text-gray-600">Visited 20+ locations</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2 bg-treasure-gold/10 rounded">
              <div className="w-10 h-10 bg-treasure-gold rounded-full flex items-center justify-center text-white font-bold">
                💬
              </div>
              <div>
                <div className="font-semibold text-ink">Crew Favorite</div>
                <div className="text-sm text-gray-600">Had 50+ crew conversations</div>
              </div>
            </div>
          </div>
        </ParchmentCard>

        {/* Logout */}
        <ParchmentCard>
          <PirateButton
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Leave the Crew
          </PirateButton>
        </ParchmentCard>
      </div>

      <BottomNav />
    </div>
  )
}
