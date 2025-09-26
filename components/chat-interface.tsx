"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Paperclip, Mic, MoreVertical, Clock, ThumbsUp, ThumbsDown, Copy, Share2, Users, Zap } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { useChat } from "@ai-sdk/react"

interface ChatInterfaceProps {
  className?: string
}

export function ChatInterface({ className }: ChatInterfaceProps) {
  const luffyAgent = {
    id: "luffy",
    name: "Luffy",
    role: "Captain & Adventure Coordinator",
    avatar: "/pirate-captain-avatar.jpg",
    color: "text-red-500",
  }

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
    initialMessages: [
      {
        id: "welcome",
        role: "assistant",
        content:
          "Ahoy! I'm Luffy, your captain for this Mumbai adventure! I'll coordinate with my crew to give you the best experience. What kind of exploration are you in the mood for today? I can help with food, directions, culture, events, and more!",
      },
    ],
  })

  const [activeAgents, setActiveAgents] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getActiveCrewMembers = (messageContent: string) => {
    const agents = []
    if (messageContent.toLowerCase().includes("food") || messageContent.toLowerCase().includes("restaurant")) {
      agents.push("Sanji")
    }
    if (messageContent.toLowerCase().includes("direction") || messageContent.toLowerCase().includes("route")) {
      agents.push("Nami")
    }
    if (messageContent.toLowerCase().includes("culture") || messageContent.toLowerCase().includes("history")) {
      agents.push("Robin")
    }
    if (messageContent.toLowerCase().includes("event") || messageContent.toLowerCase().includes("activity")) {
      agents.push("Usopp")
    }
    if (messageContent.toLowerCase().includes("transport") || messageContent.toLowerCase().includes("metro")) {
      agents.push("Franky")
    }
    if (messageContent.toLowerCase().includes("safe") || messageContent.toLowerCase().includes("gym")) {
      agents.push("Zoro")
    }
    return agents
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    console.log("[v0] Sending message to Luffy:", input)

    const crewMembers = getActiveCrewMembers(input)
    setActiveAgents(crewMembers)

    handleSubmit(e)
  }

  return (
    <Card className={`h-full border-2 border-accent/20 flex flex-col ${className}`}>
      {/* Chat Header */}
      <CardHeader className="border-b border-border/40 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                <AvatarFallback className="bg-red-500 text-white">L</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
            </div>
            <div>
              <h3 className="font-semibold">{luffyAgent.name}</h3>
              <p className="text-sm text-muted-foreground">{luffyAgent.role} • Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {activeAgents.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                Crew Active: {activeAgents.join(", ")}
              </Badge>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Chat
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Link
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      {/* Messages Area */}
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-start space-x-3 max-w-[80%] ${
                    message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                  }`}
                >
                  {message.role === "assistant" && (
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                      <AvatarFallback className="bg-red-500 text-white text-xs">L</AvatarFallback>
                    </Avatar>
                  )}

                  <div className="space-y-1">
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        message.role === "user" ? "bg-accent text-accent-foreground" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>

                    <div
                      className={`flex items-center space-x-2 text-xs text-muted-foreground ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      <span>
                        {new Date(message.createdAt || Date.now()).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {message.role === "assistant" && (
                        <div className="flex items-center space-x-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ThumbsUp className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ThumbsDown className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                    <AvatarFallback className="bg-red-500 text-white text-xs">L</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-2xl px-4 py-2">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                      {activeAgents.length > 0 && (
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Zap className="h-3 w-3 mr-1" />
                          Coordinating with {activeAgents.join(", ")}...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </ScrollArea>
      </CardContent>

      {/* Input Area */}
      <div className="border-t border-border/40 p-4">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" type="button">
            <Paperclip className="h-4 w-4" />
          </Button>
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              placeholder="Ask Luffy about Mumbai adventures..."
              className="pr-12"
              disabled={isLoading}
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" type="button">
              <Mic className="h-4 w-4" />
            </Button>
          </div>
          <Button type="submit" disabled={!input.trim() || isLoading} className="treasure-glow">
            <Send className="h-4 w-4" />
          </Button>
        </form>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10"
            onClick={() => inputRef.current && (inputRef.current.value = "Find the best restaurants near Marine Drive")}
          >
            🍽️ Find restaurants
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10"
            onClick={() =>
              inputRef.current && (inputRef.current.value = "What's the weather like and should I carry an umbrella?")
            }
          >
            🌤️ Check weather
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10"
            onClick={() =>
              inputRef.current &&
              (inputRef.current.value = "Plan the best route to Gateway of India with historical context")
            }
          >
            🗺️ Plan route
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10"
            onClick={() =>
              inputRef.current && (inputRef.current.value = "Find unique events and hidden gems happening today")
            }
          >
            🎉 Find events
          </Badge>
        </div>
      </div>
    </Card>
  )
}
