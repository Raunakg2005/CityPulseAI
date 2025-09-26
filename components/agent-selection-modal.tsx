"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sparkles, Users, ArrowRight } from "lucide-react"

interface Agent {
  id: string
  name: string
  role: string
  avatar: string
  color: string
  description: string
  specialties: string[]
  personality: string
}

interface AgentSelectionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAgentSelect: (agent: Agent) => void
  agents: Agent[]
}

export function AgentSelectionModal({ open, onOpenChange, onAgentSelect, agents }: AgentSelectionModalProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null)

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent)
    onAgentSelect(agent)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <div>
              <DialogTitle className="text-2xl">Choose Your Crew Member</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Select a Straw Hat Pirate to guide your Mumbai adventure
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="px-6 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agents.map((agent) => (
              <Card
                key={agent.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:shadow-accent/20 ${
                  hoveredAgent === agent.id ? "ring-2 ring-accent/50" : ""
                }`}
                onMouseEnter={() => setHoveredAgent(agent.id)}
                onMouseLeave={() => setHoveredAgent(null)}
                onClick={() => handleAgentSelect(agent)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                      <AvatarFallback className={`${agent.color} bg-background`}>{agent.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <p className={`text-sm font-medium ${agent.color}`}>{agent.role}</p>
                    </div>
                    {hoveredAgent === agent.id && <ArrowRight className="h-5 w-5 text-accent animate-pulse" />}
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{agent.description}</p>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Specialties</p>
                      <div className="flex flex-wrap gap-1">
                        {agent.specialties.slice(0, 3).map((specialty) => (
                          <Badge key={specialty} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                        {agent.specialties.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{agent.specialties.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <p className="text-xs text-muted-foreground italic">"{agent.personality.slice(0, 80)}..."</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Captain's Recommendation */}
          <Card className="mt-6 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-accent/20 rounded-full">
                  <Sparkles className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-accent mb-1">Captain's Tip</h4>
                  <p className="text-sm text-muted-foreground">
                    Each crew member has unique abilities! Try different agents for different types of adventures. Luffy
                    coordinates the whole crew, while specialists like Nami excel at navigation and Sanji knows all the
                    best food spots.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
