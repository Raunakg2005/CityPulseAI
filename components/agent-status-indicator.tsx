"use client"

import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Agent {
  id: string
  name: string
  role: string
  avatar: string
  color: string
  status?: "active" | "idle" | "working"
}

interface AgentStatusIndicatorProps {
  agents: Agent[]
  activeAgentId?: string
  className?: string
}

export function AgentStatusIndicator({ agents, activeAgentId, className }: AgentStatusIndicatorProps) {
  return (
    <TooltipProvider>
      <div className={`flex items-center space-x-2 ${className}`}>
        <span className="text-sm text-muted-foreground">Crew Status:</span>
        <div className="flex -space-x-2">
          {agents.slice(0, 6).map((agent) => (
            <Tooltip key={agent.id}>
              <TooltipTrigger>
                <div className="relative">
                  <Avatar
                    className={`h-8 w-8 border-2 border-background ${
                      activeAgentId === agent.id ? "ring-2 ring-accent" : ""
                    }`}
                  >
                    <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                    <AvatarFallback className={`${agent.color} bg-background text-xs`}>{agent.name[0]}</AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
                      activeAgentId === agent.id
                        ? "bg-green-500"
                        : agent.status === "working"
                          ? "bg-yellow-500"
                          : "bg-gray-400"
                    }`}
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <div className="text-center">
                  <p className="font-medium">{agent.name}</p>
                  <p className="text-xs text-muted-foreground">{agent.role}</p>
                  <Badge variant="outline" className="mt-1">
                    {activeAgentId === agent.id ? "Active" : agent.status || "Ready"}
                  </Badge>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}
          {agents.length > 6 && (
            <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
              <span className="text-xs text-muted-foreground">+{agents.length - 6}</span>
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}
