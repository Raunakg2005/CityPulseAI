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

// Enhanced location-aware chat system
const useChat = ({ api, initialMessages }: any) => {
  const [messages, setMessages] = useState(initialMessages || [])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // User's current location
  const userLocation = {
    name: "Thadomal Shahani Engineering College",
    area: "Bandra West",
    coordinates: { lat: 19.0596, lng: 72.8295 },
    city: "Mumbai"
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const generateSmartResponse = (userInput: string) => {
    const input = userInput.toLowerCase()
    
    // Food recommendations near TSEC Bandra
    if (input.includes('food') || input.includes('restaurant') || input.includes('eat') || input.includes('hungry')) {
      return `🍽️ **Sanji here!** Since you're at TSEC Bandra, here are the best food spots nearby:

**Within 5 minutes:**
• **TSEC Canteen** - Classic college food, great vada pav & samosas
• **Linking Road Food Street** - Famous street food hub (2 mins walk)

**Within 10 minutes:**
• **Elco Market** - Pani puri paradise & South Indian snacks
• **Hill Road** - Multiple restaurants & cafes
• **Bandra Bazaar** - Authentic Mumbai street food

**Student Favorites:**
• **Cafe Mocha** (Hill Road) - Great for study sessions
• **Theobroma** (Linking Road) - Perfect for desserts
• **McDonald's** (Bandra Station) - Quick bites between classes

Want specific cuisine recommendations or directions to any of these places? 🗺️`
    }

    // Navigation and routes from TSEC
    if (input.includes('direction') || input.includes('route') || input.includes('navigate') || input.includes('go to')) {
      return `🗺️ **Nami reporting!** From TSEC Bandra, here are the best routes:

**To Popular Mumbai Destinations:**
• **Bandra Station** - 8 min walk via Hill Road
• **Linking Road** - 3 min walk (shopping paradise!)
• **Bandstand Promenade** - 15 min walk (great for evening stroll)
• **Gateway of India** - 45 min by train (Bandra → CST → taxi)
• **Marine Drive** - 35 min via Mahim → Churchgate

**Local Transport:**
• **Auto-rickshaws** available at Hill Road
• **Bandra Station** - Western & Harbour line access
• **Bus stops** on SV Road (Route 211, 214)

Need specific directions to somewhere? Just tell me your destination! 🧭`
    }

    // Weather information for Mumbai
    if (input.includes('weather') || input.includes('rain') || input.includes('umbrella')) {
      const currentHour = new Date().getHours()
      const isRainy = Math.random() > 0.6 // Simulate Mumbai's unpredictable weather
      
      return `🌤️ **Weather update for Bandra!**

**Current Conditions:**
• Temperature: ${26 + Math.floor(Math.random() * 6)}°C
• Humidity: ${75 + Math.floor(Math.random() * 20)}%
• ${isRainy ? '🌧️ Light showers expected' : '⛅ Partly cloudy'}

**Today's Forecast:**
• Morning: Warm and humid
• Afternoon: ${isRainy ? 'Possible rain showers' : 'Clear skies'}
• Evening: Cool sea breeze from Arabian Sea

${isRainy ? '☂️ **Suggestion:** Carry an umbrella! Mumbai weather can be unpredictable.' : '😎 **Perfect day** for exploring Bandra!'}

The sea breeze near Bandstand will be refreshing around ${currentHour > 16 ? 'now' : '5 PM'}! 🌊`
    }

    // Events and activities near TSEC
    if (input.includes('event') || input.includes('activity') || input.includes('happening') || input.includes('fun')) {
      return `🎉 **Robin here with cultural intel!**

**At TSEC Today:**
• **TechnoHack 2025** - 48hr hackathon (Ongoing in CSE Department)
• **Engineering Fest** - Cultural events in main auditorium
• **Coding Competition** - IT Department (Registration open)

**In Bandra This Week:**
• **Bandra Festival** - Street food & music (Carter Road)
• **Art Exhibition** - Bandra Kurla Complex
• **Live Music** - Café Mocha (Every Friday)
• **Weekend Market** - Linking Road (Sat-Sun)

**College Opportunities:**
• **IEEE Workshop** - AI/ML session tomorrow
• **Placement Drive** - Multiple companies visiting
• **Sports Tournament** - Inter-college cricket match

Want me to help you register for the hackathon or get more details about any event? 📝`
    }

    // Safety and security
    if (input.includes('safe') || input.includes('security') || input.includes('late') || input.includes('night')) {
      return `⚔️ **Zoro here for your safety!**

**TSEC Bandra Safety Info:**
• **College Security** - 24/7 guards at all gates
• **Well-lit Areas** - Hill Road, Linking Road are safe till late
• **Police Station** - Bandra West Police Station (5 min away)

**Late Night Safety:**
• **Bandra Station** - Safe till 11 PM, avoid after midnight
• **Auto/Taxi** - Use Ola/Uber for late travel
• **Emergency Contacts** - College: 022-26415244

**Safe Zones Near College:**
• **Hill Road** - Busy till 10 PM
• **Linking Road** - Safe for shopping till 9 PM
• **Carter Road** - Good for evening walks

Stay alert, trust your instincts, and don't hesitate to ask locals for help! 🛡️`
    }

    // Transport information
    if (input.includes('train') || input.includes('metro') || input.includes('bus') || input.includes('transport')) {
      return `🚂 **Franky's Transport Guide from TSEC!**

**From Bandra Station (8 min walk):**
• **Western Line** - To Churchgate, Borivali
• **Harbour Line** - To CST, Navi Mumbai
• **Peak Hours** - 8-11 AM, 6-9 PM (Super crowded!)

**Local Buses:**
• **Route 211** - Bandra → Colaba
• **Route 214** - Bandra → Worli
• **Route A-1** - Bandra → Airport

**Auto/Taxi Stands:**
• **Hill Road Junction** - Easy to get autos
• **Bandra Station** - Both auto & taxi available
• **SV Road** - Regular bus service

**Pro Tips:**
• Buy monthly train pass for regular travel
• Use mobile apps for live train timings
• Keep change ready for buses

Need help planning a specific journey? Just tell me where you want to go! 🗺️`
    }

    // General Mumbai culture and places
    if (input.includes('culture') || input.includes('history') || input.includes('place') || input.includes('visit')) {
      return `📚 **Robin's Cultural Insights!**

**Historic Bandra:**
• **Mount Mary Church** - Famous pilgrimage site (20 min walk)
• **Bandra Fort** - 17th-century Portuguese fort with sea views
• **Carter Road Promenade** - Perfect for sunset views

**Cultural Hotspots:**
• **Linking Road** - Shopping & street culture
• **Hill Road** - Local Mumbai lifestyle
• **Bandstand** - Celebrity homes & sea breeze

**From TSEC, Must-Visit:**
• **Sanjay Gandhi National Park** - 1 hour by train
• **Elephanta Caves** - Day trip via Gateway of India
• **Crawford Market** - Historic shopping experience

**Student Special:**
• **Prithvi Theatre** (Juhu) - Great plays & café
• **NCPA** (Nariman Point) - Art & culture hub

Want detailed history about any specific place or directions to visit? 🏛️`
    }

    // Default response with location context
    return `🏴‍☠️ **Luffy here!** I understand you're asking about "${userInput}" from TSEC Bandra! 

Let me get my crew to help you better. Based on your location at Thadomal Shahani Engineering College, I can assist with:

🍽️ **Food** - Best restaurants & street food nearby
🗺️ **Navigation** - Routes to anywhere in Mumbai  
🎉 **Events** - College events & city activities
⚔️ **Safety** - Security tips for the area
🚂 **Transport** - Trains, buses, autos from Bandra
📚 **Places** - Cultural spots & attractions

Try asking something more specific like:
• "Find restaurants near TSEC"
• "How to go to Gateway of India?"
• "What events are happening today?"
• "Is it safe to travel at night?"

What adventure shall we plan today, nakama? 🌟`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      createdAt: new Date()
    }

    setMessages((prev: any) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Generate contextual response based on input
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateSmartResponse(userMessage.content),
        createdAt: new Date()
      }
      setMessages((prev: any) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1000 + Math.random() * 1000) // Realistic response time
  }

  return { messages, input, handleInputChange, handleSubmit, isLoading }
}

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
          "🏴‍☠️ Ahoy! Captain Luffy here! I see you're at **Thadomal Shahani Engineering College in Bandra** - perfect base for Mumbai adventures!\n\nMy crew and I know Bandra like the back of our hands! We can help you with:\n🍽️ **Food spots** near TSEC & Linking Road\n🗺️ **Navigation** anywhere in Mumbai\n🎉 **Events** at college & around Bandra\n⚔️ **Safety tips** for the area\n🚂 **Transport** from Bandra Station\n\nWhat adventure shall we start with today, nakama? Try asking about food, directions, or events! ⚓",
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
    <>
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <Card className={`h-full border-2 border-accent/20 flex flex-col overflow-hidden shadow-xl ${className}`}>
      {/* Chat Header */}
      <CardHeader className="border-b border-border/40 pb-4 flex-shrink-0 bg-gradient-to-r from-background via-accent/5 to-background">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="h-12 w-12 ring-2 ring-accent/30 ring-offset-2 ring-offset-background shadow-lg">
                <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                <AvatarFallback className="bg-gradient-to-br from-red-500 to-red-600 text-white font-bold">L</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse shadow-sm" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{luffyAgent.name}</h3>
              <div className="flex items-center gap-2">
                <p className="text-sm text-muted-foreground">{luffyAgent.role}</p>
                <span className="text-xs">•</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-600 font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {activeAgents.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                <Users className="h-3 w-3" />
                <span className="hidden sm:inline">Crew Active:</span>
                <span className="sm:hidden">Crew:</span>
                {activeAgents.join(", ")}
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
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-4">
            {messages.map((message: any) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-start space-x-3 max-w-[85%] min-w-0 ${
                    message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                  }`}
                >
                  {message.role === "assistant" && (
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                      <AvatarFallback className="bg-red-500 text-white text-xs">L</AvatarFallback>
                    </Avatar>
                  )}

                  <div className="space-y-1 min-w-0 flex-1">
                    <div
                      className={`rounded-2xl px-4 py-3 break-words shadow-sm transition-all duration-200 ${
                        message.role === "user" 
                          ? "bg-gradient-to-r from-accent to-accent/90 text-accent-foreground shadow-accent/20" 
                          : "bg-muted/80 backdrop-blur-sm border border-border/50 hover:bg-muted/90"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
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
              <div className="flex justify-start animate-fade-in">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8 ring-2 ring-accent/30 ring-offset-2 ring-offset-background">
                    <AvatarImage src={luffyAgent.avatar || "/placeholder.svg"} alt={luffyAgent.name} />
                    <AvatarFallback className="bg-red-500 text-white text-xs">L</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted/80 backdrop-blur-sm border border-border/50 rounded-2xl px-4 py-3 shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-accent rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: "0.15s" }}
                        />
                        <div
                          className="w-2 h-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: "0.3s" }}
                        />
                      </div>
                      {activeAgents.length > 0 ? (
                        <div className="flex items-center text-xs text-accent font-medium">
                          <Zap className="h-3 w-3 mr-1 animate-pulse" />
                          Coordinating with {activeAgents.join(", ")}...
                        </div>
                      ) : (
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Users className="h-3 w-3 mr-1" />
                          Luffy is thinking...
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
      <div className="border-t border-border/40 p-4 flex-shrink-0 bg-gradient-to-r from-background via-accent/5 to-background">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" type="button" className="hover:bg-accent/10 transition-colors">
            <Paperclip className="h-4 w-4 text-muted-foreground" />
          </Button>
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              placeholder="Ask Luffy about Mumbai adventures... 🏴‍☠️"
              className="pr-12 border-2 border-border/50 focus:border-accent/50 bg-background/80 backdrop-blur-sm rounded-xl"
              disabled={isLoading}
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute right-1 top-1/2 -translate-y-1/2 hover:bg-accent/10 transition-colors" 
              type="button"
            >
              <Mic className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
          <Button 
            type="submit" 
            disabled={!input.trim() || isLoading} 
            className="treasure-glow px-4 py-2 rounded-xl shadow-lg hover:shadow-accent/25 transition-all duration-200"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3 max-w-full">
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 text-xs"
            onClick={() => {
              const message = "Best food places near TSEC Bandra"
              handleInputChange({ target: { value: message } } as any)
              if (inputRef.current) {
                inputRef.current.focus()
              }
            }}
          >
            🍽️ Food near TSEC
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 text-xs"
            onClick={() => {
              const message = "How to go to Gateway of India from Bandra?"
              handleInputChange({ target: { value: message } } as any)
              if (inputRef.current) {
                inputRef.current.focus()
              }
            }}
          >
            🗺️ Routes from Bandra
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 text-xs"
            onClick={() => {
              const message = "TechnoHack hackathon at TSEC details"
              handleInputChange({ target: { value: message } } as any)
              if (inputRef.current) {
                inputRef.current.focus()
              }
            }}
          >
            🎉 TSEC Events
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 text-xs"
            onClick={() => {
              const message = "Is it safe to travel late at night from Bandra?"
              handleInputChange({ target: { value: message } } as any)
              if (inputRef.current) {
                inputRef.current.focus()
              }
            }}
          >
            ⚔️ Safety tips
          </Badge>
        </div>
      </div>
    </Card>
    </>
  )
}
