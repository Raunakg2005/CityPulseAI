"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Crown, Navigation, ChefHat, BookOpen, Sword, Heart, Wrench, Music, Users, MessageCircle } from "lucide-react"

interface Agent {
  id: string
  name: string
  role: string
  description: string
  specialty: string
  status: "online" | "busy" | "offline"
  avatar: string
  icon: any
  color: string
  interactions: number
}

const agents: Agent[] = [
  {
    id: "luffy",
    name: "Luffy",
    role: "Captain",
    description: "Main orchestrator and adventure planner",
    specialty: "Leadership & Coordination",
    status: "online",
    avatar: "/placeholder.svg?key=luffy",
    icon: Crown,
    color: "text-red-500",
    interactions: 1247,
  },
  {
    id: "nami",
    name: "Nami",
    role: "Navigator",
    description: "Route planning and traffic optimization",
    specialty: "Navigation & Weather",
    status: "online",
    avatar: "/placeholder.svg?key=nami",
    icon: Navigation,
    color: "text-orange-500",
    interactions: 2834,
  },
  {
    id: "sanji",
    name: "Sanji",
    role: "Chef",
    description: "Food recommendations and dining experiences",
    specialty: "Restaurants & Cuisine",
    status: "online",
    avatar: "/placeholder.svg?key=sanji",
    icon: ChefHat,
    color: "text-yellow-500",
    interactions: 1923,
  },
  {
    id: "robin",
    name: "Robin",
    role: "Archaeologist",
    description: "Historical sites and cultural information",
    specialty: "History & Culture",
    status: "busy",
    avatar: "/placeholder.svg?key=robin",
    icon: BookOpen,
    color: "text-purple-500",
    interactions: 856,
  },
  {
    id: "zoro",
    name: "Zoro",
    role: "Swordsman",
    description: "Security and safety recommendations",
    specialty: "Safety & Security",
    status: "offline",
    avatar: "/placeholder.svg?key=zoro",
    icon: Sword,
    color: "text-green-500",
    interactions: 634,
  },
  {
    id: "chopper",
    name: "Chopper",
    role: "Doctor",
    description: "Health services and medical facilities",
    specialty: "Healthcare & Wellness",
    status: "online",
    avatar: "/placeholder.svg?key=chopper",
    icon: Heart,
    color: "text-pink-500",
    interactions: 445,
  },
  {
    id: "franky",
    name: "Franky",
    role: "Shipwright",
    description: "Transportation and infrastructure info",
    specialty: "Transport & Infrastructure",
    status: "busy",
    avatar: "/placeholder.svg?key=franky",
    icon: Wrench,
    color: "text-blue-500",
    interactions: 723,
  },
  {
    id: "brook",
    name: "Brook",
    role: "Musician",
    description: "Entertainment and events discovery",
    specialty: "Entertainment & Events",
    status: "online",
    avatar: "/placeholder.svg?key=brook",
    icon: Music,
    color: "text-indigo-500",
    interactions: 567,
  },
]

interface AgentSelectorProps {
  selectedAgent: Agent | null
  onAgentSelect: (agent: Agent) => void
  isCompact?: boolean
}

export function AgentSelector({ selectedAgent, onAgentSelect, isCompact = false }: AgentSelectorProps) {
  const [showAll, setShowAll] = useState(false)

  const displayedAgents = isCompact && !showAll ? agents.slice(0, 4) : agents
  const onlineAgents = agents.filter((agent) => agent.status === "online")

  if (isCompact) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center space-x-2">
            <Users className="h-5 w-5 text-accent" />
            <span>AI Crew</span>
          </h3>
          <Badge variant="secondary" className="bg-green-500/20 text-green-700">
            {onlineAgents.length} Online
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {displayedAgents.map((agent) => {
            const Icon = agent.icon
            return (
              <Card
                key={agent.id}
                className={`cursor-pointer transition-all hover:scale-105 border-2 ${
                  selectedAgent?.id === agent.id
                    ? "border-accent bg-accent/10"
                    : "border-border/50 hover:border-accent/50"
                }`}
                onClick={() => onAgentSelect(agent)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                        <AvatarFallback className={`${agent.color} bg-background`}>
                          <Icon className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
                          agent.status === "online"
                            ? "bg-green-500"
                            : agent.status === "busy"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{agent.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{agent.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {!showAll && agents.length > 4 && (
          <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={() => setShowAll(true)}>
            Show All Crew Members ({agents.length - 4} more)
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 font-[var(--font-lucky)]">Choose Your AI Crew Member</h2>
        <p className="text-muted-foreground">Select a Straw Hat Pirate to help you explore Mumbai</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {agents.map((agent) => {
          const Icon = agent.icon
          return (
            <Card
              key={agent.id}
              className={`cursor-pointer transition-all hover:scale-105 border-2 ${
                selectedAgent?.id === agent.id
                  ? "border-accent bg-accent/10 treasure-glow"
                  : "border-border/50 hover:border-accent/50"
              } ${agent.status === "offline" ? "opacity-60" : ""}`}
              onClick={() => agent.status !== "offline" && onAgentSelect(agent)}
            >
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="relative mx-auto w-fit">
                    <Avatar className="h-16 w-16 mx-auto">
                      <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                      <AvatarFallback className={`${agent.color} bg-background text-lg`}>
                        <Icon className="h-8 w-8" />
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                        agent.status === "online"
                          ? "bg-green-500"
                          : agent.status === "busy"
                            ? "bg-yellow-500"
                            : "bg-gray-500"
                      }`}
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{agent.name}</h3>
                    <p className="text-sm text-muted-foreground">{agent.role}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm">{agent.description}</p>
                    <Badge variant="outline" className="text-xs">
                      {agent.specialty}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <MessageCircle className="h-3 w-3" />
                      <span>{agent.interactions.toLocaleString()}</span>
                    </span>
                    <Badge
                      variant="secondary"
                      className={
                        agent.status === "online"
                          ? "bg-green-500/20 text-green-700"
                          : agent.status === "busy"
                            ? "bg-yellow-500/20 text-yellow-700"
                            : "bg-gray-500/20 text-gray-700"
                      }
                    >
                      {agent.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
