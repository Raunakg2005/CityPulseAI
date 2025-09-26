"use client"

import { useState, useCallback } from "react"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  crewMember?: string
  timestamp: Date
  attachments?: any[]
  sources?: string[]
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCrew, setSelectedCrew] = useState<string[]>(["luffy", "nami"])

  const sendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        content,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        // Simulate AI processing
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Mock AI response based on content
        const aiResponse = generateMockResponse(content, selectedCrew)

        setMessages((prev) => [...prev, aiResponse])
      } catch (error) {
        console.error("Chat error:", error)
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "ai",
          content: "Ahoy! The transponder snail seems to be having trouble. Please try again!",
          crewMember: "luffy",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, errorMessage])
      } finally {
        setIsLoading(false)
      }
    },
    [selectedCrew],
  )

  const clearChat = useCallback(() => {
    setMessages([])
  }, [])

  const toggleCrewMember = useCallback((crewId: string) => {
    setSelectedCrew((prev) => {
      if (prev.includes(crewId)) {
        return prev.filter((id) => id !== crewId)
      } else {
        return [...prev, crewId]
      }
    })
  }, [])

  return {
    messages,
    isLoading,
    sendMessage,
    clearChat,
    selectedCrew,
    setSelectedCrew: toggleCrewMember,
  }
}

function generateMockResponse(userMessage: string, selectedCrew: string[]): Message {
  const lowerMessage = userMessage.toLowerCase()

  // Determine which crew member should respond
  let crewMember = "luffy"
  let content = ""
  let attachments: any[] = []
  let sources: string[] = []

  if (lowerMessage.includes("food") || lowerMessage.includes("restaurant") || lowerMessage.includes("eat")) {
    crewMember = "sanji"
    content =
      "Ah, a fellow food enthusiast! I've found some exceptional dining spots that will satisfy your culinary desires. Let me recommend Leopold Cafe - a historic establishment with continental cuisine that's been serving adventurers since 1871. The ambiance is perfect for both casual meals and special occasions."
    attachments = [
      {
        type: "location",
        name: "Leopold Cafe",
        description: "Historic cafe with continental cuisine",
        rating: 4.2,
        distance: "1.2 km away",
      },
    ]
    sources = ["Zomato Reviews", "Mumbai Food Guide", "Local Food Blogs"]
  } else if (lowerMessage.includes("route") || lowerMessage.includes("navigate") || lowerMessage.includes("traffic")) {
    crewMember = "nami"
    content =
      "I've charted the perfect course for you! Based on current traffic conditions and weather, I recommend taking Marine Drive for the scenic route. There's moderate traffic, but the sea breeze and views make it worthwhile. I've also prepared an alternate route through Colaba if you prefer speed over scenery."
    attachments = [
      {
        type: "route",
        duration: "18 minutes",
        distance: "3.2 km",
      },
    ]
    sources = ["TomTom Traffic API", "Mumbai Traffic Police", "Real-time GPS Data"]
  } else if (
    lowerMessage.includes("history") ||
    lowerMessage.includes("historic") ||
    lowerMessage.includes("culture")
  ) {
    crewMember = "robin"
    content =
      "How fascinating! The Gateway of India holds remarkable historical significance. Built in 1924 to commemorate the visit of King George V and Queen Mary, it became the symbolic entrance to India during the British Raj. Interestingly, it was also the departure point for the last British troops in 1948, marking the end of colonial rule."
    attachments = [
      {
        type: "location",
        name: "Gateway of India",
        description: "Iconic monument and historical landmark",
        rating: 4.5,
        distance: "2.1 km away",
      },
    ]
    sources = ["Archaeological Survey of India", "Mumbai Heritage Society", "Historical Archives"]
  } else {
    content =
      "Ahoy! I've assembled the crew to help with your adventure. What kind of experience are you looking for in Mumbai? Whether it's discovering hidden treasures, finding the best food, or exploring historical sites, we're ready to chart the perfect course for you!"
  }

  return {
    id: (Date.now() + 1).toString(),
    type: "ai",
    content,
    crewMember,
    timestamp: new Date(),
    attachments,
    sources,
  }
}
