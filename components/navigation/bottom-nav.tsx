"use client"

import { usePathname, useRouter } from "next/navigation"
import { Home, Map, MessageCircle, Heart, User } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

const navItems = [
  { id: "home", label: "Home", icon: Home, path: "/" },
  { id: "map", label: "Grand Line", icon: Map, path: "/map" },
  { id: "chat", label: "Crew Chat", icon: MessageCircle, path: "/chat" },
  { id: "saved", label: "Treasures", icon: Heart, path: "/saved", requiresAuth: true },
  { id: "profile", label: "Profile", icon: User, path: "/profile", requiresAuth: true },
]

export function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAuth()

  const handleNavClick = (item: (typeof navItems)[0]) => {
    if (item.requiresAuth && !user) {
      // Show login modal or redirect to login
      return
    }
    router.push(item.path)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-parchment border-t-2 border-treasure-gold shadow-lg">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path
          const Icon = item.icon
          const isDisabled = item.requiresAuth && !user

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              disabled={isDisabled}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                isActive
                  ? "text-pirate-red bg-pirate-red/10"
                  : isDisabled
                    ? "text-gray-400"
                    : "text-ink hover:text-pirate-red hover:bg-pirate-red/5"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
