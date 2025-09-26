"use client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PirateButton } from "@/components/ui/pirate-button"
import { User, Settings, Bookmark, MapPin, LogOut, Crown } from "lucide-react"

interface UserMenuProps {
  user?: {
    name: string
    email: string
    avatar?: string
    bounty: number
    favoriteCharacter: string
  }
}

export function UserMenu({ user }: UserMenuProps) {
  if (!user) {
    return null
  }

  const getCharacterEmoji = (character: string) => {
    const emojis: Record<string, string> = {
      luffy: "👑",
      nami: "🧭",
      sanji: "👨‍🍳",
      robin: "📚",
      zoro: "⚔️",
    }
    return emojis[character] || "🏴‍☠️"
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <PirateButton variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 border-2 border-pirate-red">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback className="bg-pirate-red text-white font-pirate">
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </PirateButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 parchment-texture" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none flex items-center gap-2">
              {user.name}
              <span className="text-lg">{getCharacterEmoji(user.favoriteCharacter)}</span>
            </p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            <div className="flex items-center gap-1 mt-2">
              <Crown className="w-3 h-3 text-treasure-gold" />
              <span className="text-xs font-medium text-treasure-gold">
                Bounty: {user.bounty.toLocaleString()} Beli
              </span>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer">
          <User className="mr-2 h-4 w-4" />
          <span>Captain's Quarters</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <Bookmark className="mr-2 h-4 w-4" />
          <span>My Treasure Chest</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <MapPin className="mr-2 h-4 w-4" />
          <span>Voyage History</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <Settings className="mr-2 h-4 w-4" />
          <span>Ship Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Leave Crew</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
