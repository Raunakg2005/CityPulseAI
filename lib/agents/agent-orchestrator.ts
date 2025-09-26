import { generateText, generateObject } from "ai"
import { STRAW_HAT_AGENTS, TaskDecompositionSchema } from "./agent-definitions"

export class AgentOrchestrator {
  private agents = STRAW_HAT_AGENTS
  private activeWorkflow: any = null

  async processUserQuery(query: string, selectedAgentId?: string): Promise<any> {
    console.log("[v0] Starting agent orchestration for query:", query)

    // Step 1: Captain Luffy decomposes the task
    const taskDecomposition = await this.decomposeTask(query)
    console.log("[v0] Task decomposition:", taskDecomposition)

    // Step 2: Delegate to appropriate agents
    const agentTasks = await this.delegateTasks(taskDecomposition, selectedAgentId)
    console.log("[v0] Agent tasks delegated:", agentTasks)

    // Step 3: Execute agent tasks
    const agentResults = await this.executeAgentTasks(agentTasks)
    console.log("[v0] Agent results:", agentResults)

    // Step 4: Synthesize final response
    const finalReport = await this.synthesizeFinalReport(query, agentResults)
    console.log("[v0] Final report generated:", finalReport)

    return finalReport
  }

  private async decomposeTask(query: string) {
    const luffyAgent = this.agents.find((a) => a.id === "luffy")!

    const { object } = await generateObject({
      model: "openai/gpt-4o",
      schema: TaskDecompositionSchema,
      prompt: `
        You are ${luffyAgent.name}, the ${luffyAgent.role} of the Straw Hat Pirates crew.
        
        Personality: ${luffyAgent.personality}
        
        A user in Mumbai has asked: "${query}"
        
        Break this down into specific sub-goals that can be handled by your crew members:
        - Nami (Navigator): Route planning, traffic, weather
        - Sanji (Chef): Food and dining recommendations  
        - Zoro (Sentinel): Safety and security concerns
        - Robin (Archaeologist): Historical and cultural context
        - Franky (Shipwright): Public transportation
        - Usopp (Sniper): Events and hidden gems
        - Chopper (Doctor): Health and wellness aspects
        
        Create an adventure plan that's exciting and comprehensive!
      `,
    })

    return object
  }

  private async delegateTasks(decomposition: any, preferredAgentId?: string) {
    const tasks = []

    for (const subGoal of decomposition.subGoals) {
      const agent = this.agents.find((a) => a.id === subGoal.assignedAgent)
      if (agent) {
        tasks.push({
          ...subGoal,
          agent: agent,
          status: "pending",
        })
      }
    }

    // If user selected a specific agent, prioritize their tasks
    if (preferredAgentId) {
      const preferredTasks = tasks.filter((t) => t.agent.id === preferredAgentId)
      const otherTasks = tasks.filter((t) => t.agent.id !== preferredAgentId)
      return [...preferredTasks, ...otherTasks]
    }

    return tasks
  }

  private async executeAgentTasks(tasks: any[]) {
    const results = []

    for (const task of tasks) {
      try {
        const result = await this.executeAgentTask(task)
        results.push(result)
      } catch (error) {
        console.error(`[v0] Error executing task for ${task.agent.name}:`, error)
        results.push({
          agentId: task.agent.id,
          taskId: task.id,
          status: "failed",
          error: error.message,
        })
      }
    }

    return results
  }

  private async executeAgentTask(task: any) {
    const agent = task.agent

    const { text } = await generateText({
      model: "openai/gpt-4o",
      prompt: `
        You are ${agent.name}, the ${agent.role} of the Straw Hat Pirates.
        
        Personality: ${agent.personality}
        Specialties: ${agent.specialties.join(", ")}
        Tools Available: ${agent.tools.join(", ")}
        Guardrails: ${agent.guardrails.join(", ")}
        
        Your specific task: ${task.description}
        
        Provide detailed, actionable recommendations based on your expertise.
        Stay in character and use your unique perspective.
        
        For Mumbai locations, provide specific names, addresses, and practical details.
        Include ratings, prices, timing, and any special notes relevant to your role.
        
        Format your response as a detailed recommendation with specific actionable items.
      `,
      maxOutputTokens: 1000,
    })

    return {
      agentId: agent.id,
      taskId: task.id,
      status: "completed",
      result: text,
      confidence: 0.85,
      agent: agent,
    }
  }

  private async synthesizeFinalReport(originalQuery: string, agentResults: any[]) {
    const contributingAgents = agentResults.filter((r) => r.status === "completed").map((r) => r.agent.name)

    const allResults = agentResults
      .filter((r) => r.status === "completed")
      .map((r) => `${r.agent.name} (${r.agent.role}): ${r.result}`)
      .join("\n\n")

    const { text } = await generateText({
      model: "openai/gpt-4o",
      prompt: `
        You are Monkey D. Luffy, Captain of the Straw Hat Pirates, synthesizing the crew's findings.
        
        Original user query: "${originalQuery}"
        
        Your crew has provided these recommendations:
        ${allResults}
        
        Create a cohesive, exciting adventure plan that combines all crew insights.
        
        Structure your response as:
        1. A brief, enthusiastic summary
        2. Specific recommendations with details
        3. A suggested route or plan
        4. Any important notes from the crew
        
        Keep the adventurous One Piece spirit while being practical and helpful!
        Make it feel like a real treasure hunt through Mumbai!
      `,
      maxOutputTokens: 1500,
    })

    return {
      originalQuery,
      response: text,
      contributingAgents,
      timestamp: new Date().toISOString(),
      agentResults: agentResults.filter((r) => r.status === "completed"),
    }
  }

  getAgentById(id: string) {
    return this.agents.find((agent) => agent.id === id)
  }

  getAllAgents() {
    return this.agents
  }
}

export const agentOrchestrator = new AgentOrchestrator()
