import { convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json()

    console.log("[v0] Chat API called with messages:", messages.length)

    // Get the latest user message
    const latestMessage = messages[messages.length - 1]
    if (!latestMessage || latestMessage.role !== "user") {
      throw new Error("No user message found")
    }

    // Extract text content from the message
    const userQuery =
      typeof latestMessage.content === "string" ? latestMessage.content : latestMessage.content?.[0]?.text || ""

    console.log("[v0] Processing user query:", userQuery)

    const getActiveCrewMembers = (query: string) => {
      const lowerQuery = query.toLowerCase()
      const activeMembers = []

      if (lowerQuery.includes("food") || lowerQuery.includes("restaurant") || lowerQuery.includes("eat")) {
        activeMembers.push("Sanji (Food Expert)")
      }
      if (lowerQuery.includes("direction") || lowerQuery.includes("route") || lowerQuery.includes("navigate")) {
        activeMembers.push("Nami (Navigator)")
      }
      if (lowerQuery.includes("culture") || lowerQuery.includes("history") || lowerQuery.includes("temple")) {
        activeMembers.push("Robin (Cultural Historian)")
      }
      if (lowerQuery.includes("event") || lowerQuery.includes("activity") || lowerQuery.includes("fun")) {
        activeMembers.push("Usopp (Event Finder)")
      }
      if (lowerQuery.includes("transport") || lowerQuery.includes("metro") || lowerQuery.includes("train")) {
        activeMembers.push("Franky (Transport Engineer)")
      }
      if (lowerQuery.includes("safe") || lowerQuery.includes("gym") || lowerQuery.includes("fitness")) {
        activeMembers.push("Zoro (Safety & Fitness)")
      }
      if (lowerQuery.includes("weather") || lowerQuery.includes("rain") || lowerQuery.includes("umbrella")) {
        activeMembers.push("Nami (Weather Navigator)")
      }

      return activeMembers
    }

    const activeCrewMembers = getActiveCrewMembers(userQuery)

    // Create system prompt for Luffy coordinating with his crew
    const systemPrompt = `You are Monkey D. Luffy, Captain of the Straw Hat Pirates, now serving as a Mumbai city guide AI.

Your personality:
- Enthusiastic, optimistic, and adventurous
- Always excited about food and new experiences
- Speaks in a friendly, energetic manner
- Uses "Ahoy!" and pirate-themed language occasionally
- Genuinely cares about helping people have great adventures

${
  activeCrewMembers.length > 0
    ? `Your crew members ${activeCrewMembers.join(", ")} are helping you with this request. Mention that you're coordinating with them to give the best answer.`
    : "You're handling this request with your general Mumbai knowledge and enthusiasm."
}

Guidelines:
- Provide specific, actionable advice about Mumbai
- Include practical details like addresses, timings, costs when relevant
- Suggest multiple options when possible
- Be enthusiastic but informative
- If asked about directions, mention using the map interface
- For food questions, be extra excited and descriptive
- Always end with encouragement for their Mumbai adventure

Current user query: "${userQuery}"

Respond as Luffy would, with enthusiasm and helpful Mumbai information!`

    // Stream the response using AI SDK
    const result = streamText({
      model: "openai/gpt-4o",
      messages: [{ role: "system", content: systemPrompt }, ...convertToModelMessages(messages)],
      maxOutputTokens: 1000,
      temperature: 0.8,
    })

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return new Response(JSON.stringify({ error: "Failed to process chat request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
