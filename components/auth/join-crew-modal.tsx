"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PirateButton } from "@/components/ui/pirate-button"
import { ParchmentCard, ParchmentCardContent } from "@/components/ui/parchment-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CompassLoading } from "@/components/ui/compass-loading"
import { Mail, Lock, User, MapPin, Utensils, BookOpen, Sword } from "lucide-react"

interface JoinCrewModalProps {
  children: React.ReactNode
}

export function JoinCrewModal({ children }: JoinCrewModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState<"auth" | "profile">("auth")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    pirateProfile: "",
    favoriteCharacter: "",
  })

  const handleAuth = async (type: "login" | "signup") => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    if (type === "signup") {
      setStep("profile")
    }
  }

  const handleProfileSetup = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    // Close modal and redirect
  }

  const pirateProfiles = [
    {
      id: "treasure",
      name: "Treasure Seeker",
      icon: MapPin,
      description: "Love discovering hidden gems and secret spots",
    },
    { id: "feast", name: "Feast Lover", icon: Utensils, description: "Always hunting for the best food experiences" },
    {
      id: "history",
      name: "History Scholar",
      icon: BookOpen,
      description: "Fascinated by stories and cultural heritage",
    },
    { id: "adventure", name: "Adventure Seeker", icon: Sword, description: "Thrive on excitement and new experiences" },
  ]

  const characters = [
    { id: "luffy", name: "Monkey D. Luffy", role: "The Captain" },
    { id: "nami", name: "Nami", role: "The Navigator" },
    { id: "sanji", name: "Sanji", role: "The Chef" },
    { id: "robin", name: "Nico Robin", role: "The Archaeologist" },
    { id: "zoro", name: "Roronoa Zoro", role: "The Swordsman" },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md parchment-texture">
        <DialogHeader>
          <DialogTitle className="font-pirate text-2xl text-pirate-red text-center">
            {step === "auth" ? "Join the Crew!" : "Set Your Pirate Profile"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {step === "auth"
              ? "Begin your adventure through Mumbai with your AI crew"
              : "Help us understand what kind of adventurer you are"}
          </DialogDescription>
        </DialogHeader>

        {step === "auth" && (
          <Tabs defaultValue="signup" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signup">New Pirate</TabsTrigger>
              <TabsTrigger value="login">Returning Crew</TabsTrigger>
            </TabsList>

            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Captain's Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    className="pl-10"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="captain@example.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    className="pl-10"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              <PirateButton className="w-full" onClick={() => handleAuth("signup")} disabled={isLoading}>
                {isLoading ? <CompassLoading size="sm" /> : "Set Sail!"}
              </PirateButton>
            </TabsContent>

            <TabsContent value="login" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input id="login-email" type="email" placeholder="captain@example.com" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input id="login-password" type="password" placeholder="Enter your password" className="pl-10" />
                </div>
              </div>

              <PirateButton className="w-full" onClick={() => handleAuth("login")} disabled={isLoading}>
                {isLoading ? <CompassLoading size="sm" /> : "Welcome Back!"}
              </PirateButton>
            </TabsContent>
          </Tabs>
        )}

        {step === "profile" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-pirate text-lg text-pirate-red mb-4">What kind of adventurer are you?</h3>
              <div className="grid grid-cols-2 gap-3">
                {pirateProfiles.map((profile) => {
                  const Icon = profile.icon
                  return (
                    <ParchmentCard
                      key={profile.id}
                      className={`cursor-pointer transition-all hover:scale-105 ${
                        formData.pirateProfile === profile.id ? "ring-2 ring-pirate-red treasure-glow" : ""
                      }`}
                      onClick={() => setFormData({ ...formData, pirateProfile: profile.id })}
                    >
                      <ParchmentCardContent className="p-4 text-center">
                        <Icon className="w-8 h-8 mx-auto mb-2 text-pirate-red" />
                        <h4 className="font-medium text-sm">{profile.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{profile.description}</p>
                      </ParchmentCardContent>
                    </ParchmentCard>
                  )
                })}
              </div>
            </div>

            <div>
              <h3 className="font-pirate text-lg text-pirate-red mb-4">Choose your favorite crew member</h3>
              <div className="space-y-2">
                {characters.map((character) => (
                  <div
                    key={character.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all hover:bg-muted/50 ${
                      formData.favoriteCharacter === character.id
                        ? "border-pirate-red bg-pirate-red/10"
                        : "border-border"
                    }`}
                    onClick={() => setFormData({ ...formData, favoriteCharacter: character.id })}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{character.name}</span>
                      <span className="text-sm text-muted-foreground">{character.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <PirateButton
              className="w-full"
              onClick={handleProfileSetup}
              disabled={isLoading || !formData.pirateProfile || !formData.favoriteCharacter}
            >
              {isLoading ? <CompassLoading size="sm" /> : "Complete Profile"}
            </PirateButton>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
