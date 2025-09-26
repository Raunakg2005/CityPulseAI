"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Anchor, Map, MessageCircle, User, Settings, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const pathname = usePathname()

  useEffect(() => {
    // Get current user from localStorage (using existing auth system format)
    const userId = localStorage.getItem('currentUserId')
    const userStr = localStorage.getItem('currentUser')
    
    if (userId && userStr) {
      try {
        const user = JSON.parse(userStr)
        setCurrentUser({
          _id: userId,
          email: user.email || 'user@example.com',
          name: user.name || user.email || 'User'
        })
      } catch (e) {
        // Fallback if parsing fails
        setCurrentUser({
          _id: userId,
          email: 'user@example.com',
          name: 'User'
        })
      }
    }
  }, [])

  const navigation = [
    { name: "Dashboard", href: currentUser ? `/dashboard/${currentUser._id}` : "/dashboard", icon: Map },
    { name: "Map", href: "/map", icon: Map },
    { name: "Chat", href: "/chat", icon: MessageCircle },
    { name: "Profile", href: currentUser ? `/profile/${currentUser._id}` : "/profile", icon: User },
    { name: "Settings", href: currentUser ? `/dashboard/${currentUser._id}/settings` : "/settings", icon: Settings },
  ]

  const handleLogout = () => {
    // Clear all auth-related localStorage items
    localStorage.removeItem('currentUserId')
    localStorage.removeItem('currentUser')
    localStorage.removeItem('token')
    
    // Reload the page to reset app state
    window.location.href = '/auth/signin'
  }

  return (
    <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href={currentUser ? `/dashboard/${currentUser._id}` : "/dashboard"} className="flex items-center space-x-2">
            <Anchor className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              CityPulse
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors",
                    pathname === item.href
                      ? "bg-accent/20 text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/10",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/pirate-avatar.png" alt="User" />
                    <AvatarFallback>{currentUser?.name?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {currentUser ? currentUser.name : 'Please sign in'}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser ? currentUser.email : 'Not authenticated'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {currentUser ? (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href={`/profile/${currentUser._id}`}>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/settings`}>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem asChild>
                    <Link href="/auth/signin">
                      <User className="mr-2 h-4 w-4" />
                      <span>Sign In</span>
                    </Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border/40 pt-4">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors",
                      pathname === item.href
                        ? "bg-accent/20 text-accent"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/10",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
