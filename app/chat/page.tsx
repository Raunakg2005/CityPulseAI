"use client"
import { ChatHeader } from "@/components/chat/chat-header"
import { ChatMessages } from "@/components/chat/chat-messages"
import { ChatInput } from "@/components/chat/chat-input"
import { CrewSelector } from "@/components/chat/crew-selector"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { useChat } from "@/hooks/use-chat"
import { useState } from "react"
import { Users, X } from "lucide-react"
import { PirateButton } from "@/components/ui/pirate-button"

export default function ChatPage() {
  const { messages, isLoading, sendMessage, selectedCrew, setSelectedCrew, clearChat } = useChat()
  const [showCrewSelector, setShowCrewSelector] = useState(false)

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-sea-foam/10 to-parchment pb-16">
      <ChatHeader onClearChat={clearChat} />

      <div className="flex-1 flex overflow-hidden relative">
        <div className="hidden lg:block w-80 border-r border-border bg-white/50 backdrop-blur-sm">
          <CrewSelector selectedCrew={selectedCrew} onCrewSelect={setSelectedCrew} />
        </div>

        {showCrewSelector && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowCrewSelector(false)}>
            <div
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white/95 backdrop-blur-sm border-l border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-pirate text-lg text-pirate-red">Your Crew</h2>
                <PirateButton variant="ghost" size="sm" onClick={() => setShowCrewSelector(false)}>
                  <X className="w-4 h-4" />
                </PirateButton>
              </div>
              <div className="h-full overflow-hidden">
                <CrewSelector selectedCrew={selectedCrew} onCrewSelect={setSelectedCrew} />
              </div>
            </div>
          </div>
        )}

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="lg:hidden p-2 border-b border-border bg-white/50 backdrop-blur-sm">
            <PirateButton
              variant="outline"
              size="sm"
              onClick={() => setShowCrewSelector(true)}
              className="w-full justify-start"
            >
              <Users className="w-4 h-4 mr-2" />
              Select Crew ({selectedCrew.length} active)
            </PirateButton>
          </div>

          <ChatMessages messages={messages} isLoading={isLoading} />
          <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
