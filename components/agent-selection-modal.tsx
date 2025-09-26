"use client"

import { useState, useRef, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sparkles, Users, ArrowRight } from "lucide-react"
import { Agent } from "@/lib/agents/agent-definitions"

interface AgentSelectionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAgentSelect: (agent: Agent) => void
  agents: Agent[]
}

export function AgentSelectionModal({ open, onOpenChange, onAgentSelect, agents }: AgentSelectionModalProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null)
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent)
    onAgentSelect(agent)
    onOpenChange(false)
  }

  useEffect(() => {
    // Check if content is scrollable
    const checkScrollable = () => {
      if (scrollAreaRef.current) {
        const { scrollHeight, clientHeight } = scrollAreaRef.current
        setShowScrollIndicator(scrollHeight > clientHeight && agents.length > 4)
      }
    }
    
    if (open) {
      setTimeout(checkScrollable, 100) // Small delay to ensure DOM is rendered
    }
  }, [open, agents.length])

  const handleScroll = () => {
    if (scrollAreaRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollAreaRef.current
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50
      setShowScrollIndicator(!isNearBottom)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 overflow-hidden flex flex-col">
        <DialogHeader className="px-8 py-6 bg-gradient-to-br from-accent/8 via-primary/5 to-background border-b border-border/30 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-5">
              <div className="relative">
                <div className="p-4 bg-gradient-to-br from-accent/20 to-primary/15 rounded-2xl shadow-md border border-accent/20">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full animate-pulse"></div>
              </div>
              <div>
                <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mb-1">
                  Choose Your Crew Member
                </DialogTitle>
                <DialogDescription className="text-lg text-muted-foreground">
                  Select a <span className="font-semibold text-accent">Straw Hat Pirate</span> to guide your Mumbai adventure
                  {agents.length > 4 && (
                    <span className="block text-sm mt-1 text-accent/80">
                      📜 Scroll down to explore all {agents.length} crew members
                    </span>
                  )}
                </DialogDescription>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge variant="secondary" className="bg-accent/15 text-accent border-accent/40 px-4 py-2 text-sm font-medium">
                {agents.length} Available
              </Badge>
              {agents.length > 4 && (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-3 py-1 text-xs animate-pulse">
                  Scroll to see all
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden relative">
          <div 
            className="h-full max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-accent/30 scrollbar-track-transparent" 
            ref={scrollAreaRef}
            onScroll={handleScroll}
          >
            <div className="px-8 py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
            {agents.map((agent) => (
              <Card
                key={agent.id}
                className={`group cursor-pointer transition-all duration-500 ease-out hover:scale-[1.03] hover:shadow-2xl hover:shadow-accent/20 border-2 overflow-hidden ${
                  hoveredAgent === agent.id 
                    ? "ring-4 ring-accent/40 border-accent/60 bg-gradient-to-br from-accent/8 via-primary/4 to-background shadow-2xl" 
                    : "border-border/40 hover:border-accent/50 bg-card/80 backdrop-blur-sm"
                }`}
                onMouseEnter={() => setHoveredAgent(agent.id)}
                onMouseLeave={() => setHoveredAgent(null)}
                onClick={() => handleAgentSelect(agent)}
              >
                <CardHeader className="pb-4 relative">
                  <div className={`absolute inset-0 bg-gradient-to-r from-accent/10 via-primary/5 to-transparent opacity-0 transition-opacity duration-500 ${
                    hoveredAgent === agent.id ? 'opacity-100' : ''
                  }`}></div>
                  <div className="flex items-start space-x-4 relative z-10">
                    <div className="relative group">
                      <Avatar className={`h-16 w-16 ring-2 ring-offset-4 ring-offset-background transition-all duration-500 ${
                        hoveredAgent === agent.id ? 'ring-accent/70 scale-110 shadow-xl shadow-accent/25' : 'ring-border/30'
                      }`}>
                        <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                        <AvatarFallback className={`${agent.color} bg-gradient-to-br from-accent/25 to-primary/20 font-bold text-lg`}>
                          {agent.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center transition-all duration-300 ${
                        hoveredAgent === agent.id ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                      }`}>
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className={`text-xl font-bold transition-all duration-300 ${
                        hoveredAgent === agent.id ? 'text-accent transform translate-x-1' : 'text-foreground'
                      }`}>
                        {agent.name}
                      </CardTitle>
                      <p className={`text-sm font-semibold mt-1 transition-all duration-300 ${agent.color} ${
                        hoveredAgent === agent.id ? 'opacity-100 transform translate-x-1' : 'opacity-75'
                      }`}>
                        {agent.role}
                      </p>
                    </div>
                    <div className={`transition-all duration-500 ease-out ${
                      hoveredAgent === agent.id ? 'translate-x-0 opacity-100 rotate-0' : 'translate-x-4 opacity-0 rotate-45'
                    }`}>
                      <div className="p-2 rounded-full bg-accent/20">
                        <ArrowRight className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-6">
                  <p className={`text-sm mb-6 transition-all duration-300 leading-relaxed ${
                    hoveredAgent === agent.id ? 'text-foreground transform translate-x-1' : 'text-muted-foreground'
                  }`}>
                    {agent.description}
                  </p>

                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          hoveredAgent === agent.id ? 'bg-accent' : 'bg-muted-foreground/50'
                        }`}></div>
                        <p className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${
                          hoveredAgent === agent.id ? 'text-accent' : 'text-muted-foreground'
                        }`}>
                          Core Specialties
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {agent.specialties.slice(0, 3).map((specialty, index) => (
                          <Badge 
                            key={specialty} 
                            variant="secondary" 
                            className={`text-xs font-medium transition-all duration-500 hover:scale-105 ${
                              hoveredAgent === agent.id 
                                ? 'bg-gradient-to-r from-accent/25 to-primary/15 text-accent border-accent/40 shadow-md' 
                                : 'bg-muted/80 hover:bg-accent/10'
                            }`}
                            style={{ 
                              animationDelay: `${index * 150}ms`,
                              transform: hoveredAgent === agent.id ? 'translateY(-2px)' : 'translateY(0)'
                            }}
                          >
                            {specialty}
                          </Badge>
                        ))}
                        {agent.specialties.length > 3 && (
                          <Badge 
                            variant="outline" 
                            className={`text-xs transition-all duration-300 ${
                              hoveredAgent === agent.id ? 'border-accent/50 text-accent' : 'bg-muted/50'
                            }`}
                          >
                            +{agent.specialties.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className={`pt-4 border-t transition-all duration-300 ${
                      hoveredAgent === agent.id ? 'border-accent/40' : 'border-border/30'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-1 h-16 rounded-full transition-all duration-500 ${
                          hoveredAgent === agent.id ? 'bg-gradient-to-b from-accent to-primary' : 'bg-muted-foreground/30'
                        }`}></div>
                        <div className="flex-1">
                          <p className={`text-xs font-medium mb-1 transition-colors duration-300 ${
                            hoveredAgent === agent.id ? 'text-accent' : 'text-muted-foreground'
                          }`}>
                            Personality Trait
                          </p>
                          <p className={`text-sm italic transition-all duration-300 leading-relaxed ${
                            hoveredAgent === agent.id ? 'text-foreground/90' : 'text-muted-foreground/80'
                          }`}>
                            "{agent.personality.slice(0, 120)}..."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Captain's Recommendation */}
          <Card className="mt-8 bg-gradient-to-br from-accent/20 via-primary/15 to-accent/10 border-2 border-accent/40 shadow-xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-primary/10 animate-pulse"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start space-x-5">
                <div className="relative">
                  <div className="p-4 bg-gradient-to-br from-accent/40 to-primary/30 rounded-2xl shadow-lg border border-accent/50">
                    <Sparkles className="h-7 w-7 text-white animate-pulse" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h4 className="font-bold text-accent text-lg">Captain's Navigation Tip</h4>
                    <Badge variant="outline" className="text-xs bg-accent/20 text-accent border-accent/60 px-3 py-1">
                      🏴‍☠️ Legendary
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    Each crew member brings unique Mumbai expertise! For the best adventures, choose 
                    <span className="font-bold text-red-500 mx-1">⚓ Luffy</span> to orchestrate your journey, 
                    <span className="font-bold text-orange-500 mx-1">🗺️ Nami</span> for perfect routes, 
                    <span className="font-bold text-yellow-600 mx-1">🍳 Sanji</span> for culinary treasures, or 
                    <span className="font-bold text-green-600 mx-1">🗡️ Zoro</span> for safe passages through the city!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator - shows if there's more content */}
          {showScrollIndicator && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-accent/20 backdrop-blur-sm rounded-full px-3 py-1 border border-accent/30 animate-fade-in">
              <p className="text-xs text-accent font-medium flex items-center gap-1">
                <span className="animate-bounce">↓</span>
                Scroll to see more crew members
                <span className="animate-bounce">↓</span>
              </p>
            </div>
          )}
        
      </DialogContent>
    </Dialog>
  )
}
