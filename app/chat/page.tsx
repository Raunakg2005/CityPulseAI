"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ChatInterface } from "@/components/chat-interface"
import { AgentSelectionModal } from "@/components/agent-selection-modal"
import { AgentStatusIndicator } from "@/components/agent-status-indicator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Users, Zap, Clock, TrendingUp, Sparkles } from "lucide-react"
import { STRAW_HAT_AGENTS, Agent } from "@/lib/agents/agent-definitions"

interface ChatAgent extends Agent {
  specialty: string
  status: "online" | "busy" | "offline"
  icon: any
  interactions: number
}

export default function ChatPage() {
  const [selectedAgent, setSelectedAgent] = useState<ChatAgent | null>(null)
  const [showAgentSelector, setShowAgentSelector] = useState(true)
  const [showAgentModal, setShowAgentModal] = useState(false)
  const [agents, setAgents] = useState<ChatAgent[]>([])

  useEffect(() => {
    // Convert STRAW_HAT_AGENTS to the format expected by the chat interface
    const formattedAgents = STRAW_HAT_AGENTS.map((agent) => ({
      ...agent,
      specialty: agent.specialties[0],
      status: "online" as const,
      icon: MessageCircle,
      interactions: Math.floor(Math.random() * 100) + 50,
    }))
    setAgents(formattedAgents)
  }, [])

  const handleAgentSelect = (agent: Agent) => {
    console.log("[v0] Agent selected:", agent.name)
    // Convert Agent to ChatAgent
    const chatAgent: ChatAgent = {
      ...agent,
      specialty: agent.specialties[0],
      status: "online" as const,
      icon: MessageCircle,
      interactions: Math.floor(Math.random() * 100) + 50,
    }
    setSelectedAgent(chatAgent)
    setShowAgentSelector(false)
    setShowAgentModal(false)
  }

  const handleAgentChange = () => {
    setShowAgentModal(true)
  }

  const handleNewChat = () => {
    setShowAgentModal(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {showAgentSelector ? (
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2 font-[var(--font-lucky)]">AI Crew Chat</h1>
              <p className="text-xl text-muted-foreground">Connect with your Straw Hat Pirates for Mumbai adventures</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-2 border-accent/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Active Conversations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">47</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Crew Members Online</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{agents.length}</div>
                  <p className="text-xs text-muted-foreground">Ready to help</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-500">1.2s</div>
                  <p className="text-xs text-muted-foreground">Average response</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-500">98%</div>
                  <p className="text-xs text-muted-foreground">User satisfaction</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Button onClick={() => setShowAgentModal(true)} className="treasure-glow text-lg px-8 py-6">
                <Sparkles className="mr-2 h-5 w-5" />
                Choose Your Crew Member
              </Button>
            </div>

            {/* Agent Status Overview */}
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Crew Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AgentStatusIndicator 
                  agents={agents.map(agent => ({
                    id: agent.id,
                    name: agent.name,
                    role: agent.role,
                    avatar: agent.avatar,
                    color: agent.color,
                    status: agent.status === 'online' ? 'active' as const : 'idle' as const
                  }))} 
                  activeAgentId={selectedAgent?.id} 
                  className="justify-center" 
                />
              </CardContent>
            </Card>

            {/* Recent Conversations */}
            <Card className="border-2 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Recent Conversations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      agent: "Nami",
                      topic: "Route to Marine Drive with traffic updates",
                      time: "2 hours ago",
                      status: "completed",
                    },
                    {
                      agent: "Sanji",
                      topic: "Best restaurants in Bandra for romantic dinner",
                      time: "1 day ago",
                      status: "completed",
                    },
                    {
                      agent: "Robin",
                      topic: "Historical significance of Gateway of India",
                      time: "2 days ago",
                      status: "completed",
                    },
                    {
                      agent: "Luffy",
                      topic: "Weekend adventure planning with the crew",
                      time: "3 days ago",
                      status: "completed",
                    },
                  ].map((conversation, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <div>
                          <p className="font-medium text-sm">{conversation.topic}</p>
                          <p className="text-xs text-muted-foreground">
                            with {conversation.agent} • {conversation.time}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-green-500/20 text-green-700">
                        {conversation.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            {/* Mobile Agent Info Button */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowAgentModal(true)}
                className="w-full justify-between"
              >
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{selectedAgent ? `${selectedAgent.name} - ${selectedAgent.role}` : 'Select Agent'}</span>
                </div>
                <Badge variant="secondary">Online</Badge>
              </Button>
            </div>

            <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)] lg:h-[calc(100vh-10rem)]">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-4 overflow-y-auto hidden lg:block">
              {selectedAgent && (
                <Card className="border-2 border-accent/20 flex-shrink-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2 text-base">
                      <Users className="h-4 w-4 text-accent" />
                      <span>Active Agent</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 flex items-center justify-center">
                        <span className={`text-lg font-bold ${selectedAgent.color}`}>{selectedAgent.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-semibold">{selectedAgent.name}</p>
                        <p className="text-sm text-muted-foreground">{selectedAgent.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{selectedAgent.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedAgent.specialties.slice(0, 2).map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="border-2 border-border/50 flex-shrink-0">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-base">
                    <TrendingUp className="h-4 w-4 text-accent" />
                    <span>Chat Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Messages Today</span>
                    <span className="font-bold">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Avg Response</span>
                    <span className="font-bold">1.2s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Recommendations</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Satisfaction</span>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-700">
                      Excellent
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20 flex-shrink-0">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-base">
                    <Zap className="h-4 w-4 text-accent" />
                    <span>Quick Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start bg-transparent"
                    onClick={handleNewChat}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    New Chat
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start bg-transparent"
                    onClick={handleAgentChange}
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Switch Crew
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <Clock className="mr-2 h-4 w-4" />
                    Chat History
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Main Chat */}
            <div className="lg:col-span-3 col-span-1">
              <ChatInterface />
            </div>
          </div>
          </>
        )}
      </main>

      <AgentSelectionModal
        open={showAgentModal}
        onOpenChange={setShowAgentModal}
        onAgentSelect={handleAgentSelect}
        agents={STRAW_HAT_AGENTS}
      />
    </div>
  )
}
