import { agentOrchestrator } from "@/lib/agents/agent-orchestrator"

export async function GET() {
  try {
    const agents = agentOrchestrator.getAllAgents()
    return Response.json({ agents })
  } catch (error) {
    console.error("[v0] Error fetching agents:", error)
    return Response.json({ error: "Failed to fetch agents" }, { status: 500 })
  }
}
