"use client"

import type React from "react"

import { useState } from "react"
import { PirateButton } from "@/components/ui/pirate-button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Mic, Paperclip } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickPrompts = [
    "Find the best street food near me",
    "Plan a historic tour of Mumbai",
    "Avoid traffic to Bandra",
    "Show me rooftop restaurants with sea view",
    "Find art galleries in Kala Ghoda",
  ]

  return (
    <div className="border-t bg-white/80 backdrop-blur-sm p-2 sm:p-4">
      {/* Quick Prompts */}
      <div className="mb-3">
        <p className="text-xs text-muted-foreground mb-2">Quick requests:</p>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {quickPrompts.map((prompt, index) => (
            <PirateButton
              key={index}
              variant="ghost"
              size="sm"
              className="text-xs h-7 px-3 whitespace-nowrap flex-shrink-0 sm:flex-shrink"
              onClick={() => setMessage(prompt)}
            >
              {prompt}
            </PirateButton>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="flex gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <Textarea
            placeholder="Ask your crew about Mumbai..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="min-h-[50px] sm:min-h-[60px] max-h-32 resize-none pr-16 sm:pr-20 parchment-texture border-2 border-pirate-red/20 focus:border-pirate-red text-sm"
            disabled={isLoading}
          />

          {/* Input Actions */}
          <div className="absolute bottom-2 right-2 flex gap-1">
            <PirateButton variant="ghost" size="sm" className="h-6 w-6 sm:h-8 sm:w-8 p-0 hidden xs:flex">
              <Paperclip className="w-3 h-3 sm:w-4 sm:h-4" />
            </PirateButton>
            <PirateButton variant="ghost" size="sm" className="h-6 w-6 sm:h-8 sm:w-8 p-0 hidden xs:flex">
              <Mic className="w-3 h-3 sm:w-4 sm:h-4" />
            </PirateButton>
          </div>
        </div>

        <PirateButton
          onClick={handleSend}
          disabled={!message.trim() || isLoading}
          className="self-end h-[50px] sm:h-auto px-3 sm:px-4"
        >
          <Send className="w-4 h-4" />
        </PirateButton>
      </div>

      <p className="text-xs text-muted-foreground mt-2 text-center">
        Your crew will provide sources and explanations for all recommendations
      </p>
    </div>
  )
}
