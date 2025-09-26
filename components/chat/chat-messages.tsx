"use client"

import React from "react"

import { useEffect, useRef } from "react"
import { ParchmentCard, ParchmentCardContent } from "@/components/ui/parchment-card"
import { Badge } from "@/components/ui/badge"
import { CompassLoading } from "@/components/ui/compass-loading"
import { MapPin, Utensils, BookOpen, Sword, Crown, Wrench, ExternalLink, Star } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  crewMember?: string
  timestamp: Date
  attachments?: any[]
  sources?: string[]
}

interface ChatMessagesProps {
  messages: Message[]
  isLoading: boolean
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const getCrewIcon = (crewMember: string) => {
    const icons: Record<string, any> = {
      luffy: Crown,
      nami: MapPin,
      sanji: Utensils,
      robin: BookOpen,
      zoro: Sword,
      franky: Wrench,
    }
    return icons[crewMember] || Crown
  }

  const getCrewColor = (crewMember: string) => {
    const colors: Record<string, string> = {
      luffy: "bg-pirate-red",
      nami: "bg-ocean-blue",
      sanji: "bg-pirate-red",
      robin: "bg-wood-brown",
      zoro: "bg-green-600",
      franky: "bg-blue-600",
    }
    return colors[crewMember] || "bg-pirate-red"
  }

  const getCrewName = (crewMember: string) => {
    const names: Record<string, string> = {
      luffy: "Luffy",
      nami: "Nami",
      sanji: "Sanji",
      robin: "Robin",
      zoro: "Zoro",
      franky: "Franky",
    }
    return names[crewMember] || "Crew"
  }

  return (
    <div className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-3 sm:space-y-4">
      {messages.length === 0 && (
        <div className="text-center py-8 sm:py-12 px-4">
          <div className="w-16 h-16 sm:w-24 sm:h-24 bg-treasure-gold rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
            <span className="text-2xl sm:text-4xl">📞</span>
          </div>
          <h3 className="font-pirate text-lg sm:text-xl text-pirate-red mb-2">Ready to Set Sail?</h3>
          <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
            Ask your AI crew anything about Mumbai! Try "Find me the best street food near Colaba" or "Plan a historic
            tour of South Mumbai"
          </p>
        </div>
      )}

      {messages.map((message) => (
        <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
          {message.type === "user" ? (
            <div className="max-w-[85%] sm:max-w-md">
              <ParchmentCard className="bg-pirate-red/10 border-pirate-red/20">
                <ParchmentCardContent className="p-3">
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">{message.timestamp.toLocaleTimeString()}</p>
                </ParchmentCardContent>
              </ParchmentCard>
            </div>
          ) : (
            <div className="max-w-[95%] sm:max-w-2xl">
              <div className="flex items-start gap-2 sm:gap-3">
                {message.crewMember && (
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 ${getCrewColor(message.crewMember)} rounded-full flex items-center justify-center flex-shrink-0`}
                  >
                    {React.createElement(getCrewIcon(message.crewMember), {
                      className: "w-4 h-4 sm:w-5 sm:h-5 text-white",
                    })}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  {message.crewMember && (
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`${getCrewColor(message.crewMember)} text-white text-xs`}>
                        {getCrewName(message.crewMember)}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{message.timestamp.toLocaleTimeString()}</span>
                    </div>
                  )}

                  <ParchmentCard>
                    <ParchmentCardContent className="p-3">
                      <p className="text-sm leading-relaxed">{message.content}</p>

                      {/* Attachments (location cards, route previews, etc.) */}
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.attachments.map((attachment, index) => (
                            <div key={index} className="border rounded-lg p-2 sm:p-3 bg-muted/50">
                              {attachment.type === "location" && (
                                <div className="flex items-center gap-2 sm:gap-3">
                                  <img
                                    src={`/.jpg?height=60&width=60&query=${encodeURIComponent(attachment.name)}`}
                                    alt={attachment.name}
                                    className="w-12 h-12 sm:w-15 sm:h-15 rounded object-cover flex-shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-sm truncate">{attachment.name}</h4>
                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                      {attachment.description}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                      <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-treasure-gold text-treasure-gold" />
                                        <span className="text-xs">{attachment.rating}</span>
                                      </div>
                                      <span className="text-xs text-muted-foreground">•</span>
                                      <span className="text-xs text-muted-foreground">{attachment.distance}</span>
                                    </div>
                                  </div>
                                  <PirateButton size="sm" variant="outline" className="flex-shrink-0">
                                    View
                                  </PirateButton>
                                </div>
                              )}

                              {attachment.type === "route" && (
                                <div>
                                  <h4 className="font-medium text-sm mb-2">Suggested Route</h4>
                                  <div className="flex items-center justify-between text-xs">
                                    <span>{attachment.duration}</span>
                                    <span>{attachment.distance}</span>
                                    <PirateButton size="sm" variant="outline">
                                      Navigate
                                    </PirateButton>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Sources */}
                      {message.sources && message.sources.length > 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-xs text-muted-foreground mb-2">Sources:</p>
                          <div className="flex flex-wrap gap-2">
                            {message.sources.map((source, index) => (
                              <a
                                key={index}
                                href="#"
                                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span className="truncate max-w-[120px]">{source}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </ParchmentCardContent>
                  </ParchmentCard>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {isLoading && (
        <div className="flex justify-start">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-treasure-gold rounded-full flex items-center justify-center">
              <CompassLoading size="sm" />
            </div>
            <ParchmentCard>
              <ParchmentCardContent className="p-3">
                <p className="text-sm text-muted-foreground">The crew is working on your request...</p>
              </ParchmentCardContent>
            </ParchmentCard>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  )
}
