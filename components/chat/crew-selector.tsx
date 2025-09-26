"use client"

import { ParchmentCard, ParchmentCardContent } from "@/components/ui/parchment-card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Utensils, BookOpen, Sword, Wrench, Crown } from "lucide-react"

interface CrewMember {
  id: string
  name: string
  role: string
  description: string
  specialty: string
  icon: any
  color: string
  status: "online" | "busy" | "offline"
}

interface CrewSelectorProps {
  selectedCrew: string[]
  onCrewSelect: (crewId: string) => void
}

export function CrewSelector({ selectedCrew, onCrewSelect }: CrewSelectorProps) {
  const crewMembers: CrewMember[] = [
    {
      id: "luffy",
      name: "Monkey D. Luffy",
      role: "The Captain",
      description: "Interprets your goals and assembles the right crew for any adventure",
      specialty: "Goal decomposition and crew coordination",
      icon: Crown,
      color: "bg-pirate-red",
      status: "online",
    },
    {
      id: "nami",
      name: "Nami",
      role: "The Navigator",
      description: "Charts efficient routes and finds the best paths through Mumbai",
      specialty: "Route planning and traffic optimization",
      icon: MapPin,
      color: "bg-ocean-blue",
      status: "online",
    },
    {
      id: "sanji",
      name: "Sanji",
      role: "The Chef",
      description: "Discovers amazing food experiences from street food to fine dining",
      specialty: "Restaurant recommendations and cuisine expertise",
      icon: Utensils,
      color: "bg-pirate-red",
      status: "online",
    },
    {
      id: "robin",
      name: "Nico Robin",
      role: "The Archaeologist",
      description: "Uncovers historical context and cultural stories of locations",
      specialty: "Historical knowledge and cultural insights",
      icon: BookOpen,
      color: "bg-wood-brown",
      status: "online",
    },
    {
      id: "zoro",
      name: "Roronoa Zoro",
      role: "The Swordsman",
      description: "Ensures safe journeys and monitors security alerts",
      specialty: "Safety monitoring and crowd alerts",
      icon: Sword,
      color: "bg-green-600",
      status: "busy",
    },
    {
      id: "franky",
      name: "Franky",
      role: "The Shipwright",
      description: "Masters Mumbai's public transportation systems",
      specialty: "Metro, bus, and train route optimization",
      icon: Wrench,
      color: "bg-blue-600",
      status: "online",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "busy":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="p-4 h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="font-pirate text-lg text-pirate-red mb-2">Your Crew</h2>
        <p className="text-sm text-muted-foreground">Select crew members to help with your adventure</p>
      </div>

      <div className="space-y-3">
        {crewMembers.map((member) => {
          const Icon = member.icon
          const isSelected = selectedCrew.includes(member.id)

          return (
            <ParchmentCard
              key={member.id}
              className={`cursor-pointer transition-all hover:scale-105 ${
                isSelected ? "ring-2 ring-pirate-red treasure-glow" : ""
              }`}
              onClick={() => onCrewSelect(member.id)}
            >
              <ParchmentCardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <div className={`w-12 h-12 ${member.color} rounded-full flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(member.status)} rounded-full border-2 border-white`}
                    ></div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-sm truncate">{member.name}</h3>
                      {isSelected && (
                        <Badge variant="secondary" className="text-xs">
                          Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-pirate-red font-medium mb-1">{member.role}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{member.description}</p>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        {member.specialty}
                      </Badge>
                    </div>
                  </div>
                </div>
              </ParchmentCardContent>
            </ParchmentCard>
          )
        })}
      </div>

      <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-sm text-blue-800 mb-1">Pro Tip</h4>
        <p className="text-xs text-blue-700">
          Select multiple crew members for complex requests. Luffy will coordinate their efforts automatically!
        </p>
      </div>
    </div>
  )
}
