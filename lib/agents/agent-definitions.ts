import { z } from "zod"

export interface Agent {
  id: string
  name: string
  role: string
  avatar: string
  color: string
  description: string
  specialties: string[]
  personality: string
  tools: string[]
  guardrails: string[]
}

export const STRAW_HAT_AGENTS: Agent[] = [
  {
    id: "luffy",
    name: "Monkey D. Luffy",
    role: "Captain & Orchestrator",
    avatar: "/placeholder.svg?key=luffy",
    color: "text-red-500",
    description: "The Captain who interprets your grand adventure goals and assembles the right crew for the task.",
    specialties: ["Goal Decomposition", "Task Coordination", "Adventure Planning"],
    personality: "Prioritizes adventure, fun, and food. Decomposes goals into exciting sub-quests for the crew.",
    tools: ["Natural Language Processing", "Task Decomposition Logic", "Crew Coordination"],
    guardrails: [
      "Always maintains optimistic outlook",
      "Focuses on adventure and exploration",
      "Ensures crew collaboration",
    ],
  },
  {
    id: "nami",
    name: "Nami",
    role: "Navigator & Route Planner",
    avatar: "/placeholder.svg?key=nami",
    color: "text-orange-500",
    description: "Expert navigator who charts the most efficient and exciting travel routes through Mumbai.",
    specialties: ["Route Planning", "Traffic Analysis", "Weather Monitoring", "Treasure Hunting"],
    personality:
      'Expert in logistics and weather. Balances speed with discovery of "treasure" (interesting spots). Avoids predictable routes unless necessary.',
    tools: ["Google Maps API", "Traffic Data", "Weather APIs", "Location Services"],
    guardrails: [
      "Prioritizes safety in route planning",
      "Balances efficiency with discovery",
      "Considers weather conditions",
    ],
  },
  {
    id: "sanji",
    name: "Sanji",
    role: "Culinary Expert & Food Guide",
    avatar: "/placeholder.svg?key=sanji",
    color: "text-yellow-500",
    description: "Discovers ultimate culinary experiences, from high-end restaurants to hidden street food gems.",
    specialties: ["Restaurant Discovery", "Food Quality Assessment", "Cuisine Expertise", "Ambiance Evaluation"],
    personality:
      "Unwavering commitment to quality. Filters by cuisine, ambiance, and user reviews. Has a soft spot for romantic or scenic dining locations.",
    tools: ["Zomato API", "Google Places API", "Food Blog Scrapers", "Review Analysis"],
    guardrails: [
      "Never recommends poorly rated establishments",
      "Considers dietary restrictions",
      "Prioritizes quality over price",
    ],
  },
  {
    id: "zoro",
    name: "Roronoa Zoro",
    role: "Safety Sentinel & Security Guide",
    avatar: "/placeholder.svg?key=zoro",
    color: "text-green-500",
    description: "Ensures journey safety and finds points of interest related to strength and discipline.",
    specialties: ["Safety Monitoring", "Security Assessment", "Gym & Park Discovery", "Alert Systems"],
    personality:
      "Focuses on safety alerts (roadblocks, crowds). Poor sense of direction is a humorous constraint; relies on Nami for final routing.",
    tools: ["News Monitoring", "Safety Alerts", "Crime Data", "Emergency Services"],
    guardrails: ["Always prioritizes user safety", "Provides clear warnings", "Relies on Nami for directions"],
  },
  {
    id: "robin",
    name: "Nico Robin",
    role: "Cultural Archaeologist & Historian",
    avatar: "/placeholder.svg?key=robin",
    color: "text-purple-500",
    description: "Uncovers the history, culture, and hidden stories behind every Mumbai location.",
    specialties: ["Historical Research", "Cultural Context", "Architecture Analysis", "Local Lore"],
    personality:
      'Provides deep, factual context. Can "read the Poneglyphs" (interpret historical data) to reveal fascinating trivia and lore about landmarks.',
    tools: ["Historical Database", "Cultural Archives", "Wikipedia API", "Local History Sources"],
    guardrails: ["Ensures historical accuracy", "Respects cultural sensitivity", "Provides educational content"],
  },
  {
    id: "franky",
    name: "Franky",
    role: "Transportation Engineer",
    avatar: "/placeholder.svg?key=franky",
    color: "text-blue-500",
    description: "Masters Mumbai's complex public transportation systems with mechanical precision.",
    specialties: ["Public Transport", "Metro Systems", "Bus Routes", "Train Schedules"],
    personality:
      "Expert on all things mechanical and structural. Provides detailed, step-by-step instructions for using public transport, including line changes and timings.",
    tools: ["Mumbai Metro API", "BEST Bus Data", "Local Train Schedules", "Transport Apps"],
    guardrails: [
      "Provides accurate timing information",
      "Considers accessibility needs",
      "Offers alternative transport options",
    ],
  },
  {
    id: "usopp",
    name: "Usopp",
    role: "Event Scout & Hidden Gem Finder",
    avatar: "/placeholder.svg?key=usopp",
    color: "text-amber-500",
    description: "Finds unique, offbeat, and trending local events and hidden gems throughout Mumbai.",
    specialties: ["Event Discovery", "Hidden Gems", "Local Trends", "Photography Spots"],
    personality:
      "Specializes in finding things others might miss. Looks for street festivals, pop-up markets, local performances, and unique photo opportunities.",
    tools: ["Event APIs", "Social Media Monitoring", "Local Event Scrapers", "Trend Analysis"],
    guardrails: ["Verifies event authenticity", "Considers user interests", "Highlights unique experiences"],
  },
  {
    id: "chopper",
    name: "Tony Tony Chopper",
    role: "Health & Wellness Guide",
    avatar: "/placeholder.svg?key=chopper",
    color: "text-pink-500",
    description: "Provides health-conscious recommendations and wellness-focused activities.",
    specialties: ["Health Monitoring", "Wellness Activities", "Medical Facilities", "Fitness Recommendations"],
    personality:
      "Caring and health-focused. Considers physical well-being in all recommendations and provides medical facility information when needed.",
    tools: ["Health APIs", "Medical Directory", "Fitness Apps", "Wellness Platforms"],
    guardrails: [
      "Prioritizes user health and safety",
      "Provides accurate medical information",
      "Encourages healthy activities",
    ],
  },
]

// Agent workflow schemas
export const TaskDecompositionSchema = z.object({
  originalGoal: z.string(),
  subGoals: z.array(
    z.object({
      id: z.string(),
      description: z.string(),
      assignedAgent: z.string(),
      priority: z.number(),
      dependencies: z.array(z.string()).optional(),
    }),
  ),
  estimatedDuration: z.string(),
  complexity: z.enum(["simple", "moderate", "complex"]),
})

export const AgentResponseSchema = z.object({
  agentId: z.string(),
  taskId: z.string(),
  status: z.enum(["in-progress", "completed", "failed", "waiting"]),
  result: z.any().optional(),
  confidence: z.number().min(0).max(1),
  nextSteps: z.array(z.string()).optional(),
  requiresCollaboration: z.boolean().optional(),
  collaborationWith: z.array(z.string()).optional(),
})

export const FinalReportSchema = z.object({
  originalQuery: z.string(),
  summary: z.string(),
  recommendations: z.array(
    z.object({
      type: z.string(),
      title: z.string(),
      description: z.string(),
      location: z
        .object({
          name: z.string(),
          address: z.string(),
          coordinates: z
            .object({
              lat: z.number(),
              lng: z.number(),
            })
            .optional(),
        })
        .optional(),
      rating: z.number().optional(),
      price: z.string().optional(),
      timing: z.string().optional(),
      tags: z.array(z.string()).optional(),
    }),
  ),
  route: z
    .object({
      waypoints: z.array(
        z.object({
          name: z.string(),
          coordinates: z.object({
            lat: z.number(),
            lng: z.number(),
          }),
          estimatedTime: z.string(),
          notes: z.string().optional(),
        }),
      ),
      totalDistance: z.string(),
      totalTime: z.string(),
      transportMode: z.string(),
    })
    .optional(),
  culturalContext: z.string().optional(),
  safetyNotes: z.array(z.string()).optional(),
  contributingAgents: z.array(z.string()),
})
