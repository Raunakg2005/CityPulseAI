import { agentOrchestrator } from "@/lib/agents/agent-orchestrator"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const agent = agentOrchestrator.getAgentById(params.id)

    if (!agent) {
      return Response.json({ error: "Agent not found" }, { status: 404 })
    }

    return Response.json({ agent })
  } catch (error) {
    console.error("[v0] Error fetching agent:", error)
    return Response.json({ error: "Failed to fetch agent" }, { status: 500 })
  }
}
