export const mockPrompts = [
  {
    id: "1",
    title: "Customer support agent",
    description: "AI agent to handle customer inquiries and support tickets",
  },
  {
    id: "2",
    title: "Sales assistant agent",
    description: "Agent to qualify leads and schedule meetings",
  },
  {
    id: "3",
    title: "HR onboarding agent",
    description: "Guide new employees through onboarding process",
  },
]

interface ToolCall {
  id: string
  name: string
  description: string
  parameters?: Record<string, any>
  result?: any
}

interface AgentBuildingStep {
  step: number
  description: string
  toolCalls: ToolCall[]
  delay: number
}

export const getAgentBuildingFlow = (userMessage: string): AgentBuildingStep[] => {
  const isDataProcessing = userMessage.toLowerCase().includes("data") || userMessage.toLowerCase().includes("api")
  const isCustomerSupport =
    userMessage.toLowerCase().includes("customer") || userMessage.toLowerCase().includes("support")

  if (isDataProcessing) {
    return [
      {
        step: 1,
        description: "Analyzing requirements and determining agent capabilities",
        toolCalls: [
          {
            id: "req_001",
            name: "requirements_analyzer",
            description: "Analyzing the request to understand agent requirements",
            parameters: { request: userMessage },
            result: {
              purpose: "Fetches data from APIs and performs analysis",
              main_capabilities: ["API data fetching", "Data analysis", "Report generation"],
              suggested_tools: ["fetch_api_data", "analyze_data"],
              complexity: "medium",
            },
          },
        ],
        delay: 2000,
      },
      {
        step: 2,
        description: "Planning agent architecture and structure",
        toolCalls: [
          {
            id: "arch_001",
            name: "architecture_planner",
            description: "Designing the optimal agent architecture",
            parameters: { request: userMessage },
            result: {
              main_agent_name: "data_processor",
              agents: [
                {
                  name: "data_processor",
                  type: "llm_agent",
                  purpose: "Processes data from APIs",
                  tools_needed: ["fetch_api_data", "analyze_data"],
                  sub_agents: [],
                },
              ],
            },
          },
        ],
        delay: 1800,
      },
      {
        step: 3,
        description: "Creating project structure and metadata",
        toolCalls: [
          {
            id: "proj_001",
            name: "create_project",
            description: "Setting up the agent project foundation",
            parameters: {
              session_id: "session_20250124_143022",
              project_name: "data_processor_agent",
              description: "Agent that fetches and analyzes API data",
              version: "1.0.0",
            },
            result: { status: "success", project_id: "proj_data_001" },
          },
          {
            id: "meta_001",
            name: "update_project_metadata",
            description: "Configuring project settings",
            parameters: {
              session_id: "session_20250124_143022",
              main_agent: "data_processor",
            },
            result: { status: "updated" },
          },
        ],
        delay: 1500,
      },
      {
        step: 4,
        description: "Building the main agent with specialized capabilities",
        toolCalls: [
          {
            id: "agent_001",
            name: "agent_builder",
            description: "Creating the data processing agent",
            parameters: {
              request:
                "Build agent: data_processor - Processes data from APIs using fetch_api_data and analyze_data tools",
              session_id: "session_20250124_143022",
            },
            result: {
              agent_name: "data_processor",
              type: "llm_agent",
              capabilities: ["API integration", "Data analysis", "Report generation"],
              status: "created",
            },
          },
        ],
        delay: 2200,
      },
      {
        step: 5,
        description: "Creating specialized tools for data operations",
        toolCalls: [
          {
            id: "tool_001",
            name: "tool_builder",
            description: "Building API data fetching tool",
            parameters: {
              request: "Build tool: fetch_api_data - Fetches data from API endpoints with authentication",
              session_id: "session_20250124_143022",
            },
            result: {
              tool_name: "fetch_api_data",
              type: "custom_function",
              capabilities: ["HTTP requests", "Authentication", "Error handling"],
              status: "created",
            },
          },
          {
            id: "tool_002",
            name: "tool_builder",
            description: "Building data analysis tool",
            parameters: {
              request: "Build tool: analyze_data - Analyzes fetched data and generates insights",
              session_id: "session_20250124_143022",
            },
            result: {
              tool_name: "analyze_data",
              type: "custom_function",
              capabilities: ["Statistical analysis", "Pattern detection", "Report generation"],
              status: "created",
            },
          },
        ],
        delay: 2500,
      },
      {
        step: 6,
        description: "Generating production-ready agent code",
        toolCalls: [
          {
            id: "gen_001",
            name: "generate_agent_code",
            description: "Creating deployable Python code",
            parameters: {
              session_id: "session_20250124_143022",
              output_base_dir: "./generated_agents",
              validate_config: true,
            },
            result: {
              files_generated: ["agent.py", "requirements.txt", "README.md", ".env.example"],
              validation_status: "passed",
              ready_for_deployment: true,
            },
          },
        ],
        delay: 1800,
      },
    ]
  }

  // Customer support flow
  return [
    {
      step: 1,
      description: "Analyzing customer support requirements",
      toolCalls: [
        {
          id: "req_002",
          name: "requirements_analyzer",
          description: "Understanding customer support needs",
          parameters: { request: userMessage },
          result: {
            purpose: "Handles customer inquiries with empathy and efficiency",
            main_capabilities: ["Ticket management", "Knowledge base search", "Escalation handling"],
            suggested_tools: ["search_knowledge_base", "create_ticket", "escalate_issue"],
            complexity: "medium",
          },
        },
      ],
      delay: 1800,
    },
    {
      step: 2,
      description: "Designing multi-agent support architecture",
      toolCalls: [
        {
          id: "arch_002",
          name: "architecture_planner",
          description: "Planning customer support workflow",
          parameters: { request: userMessage },
          result: {
            main_agent_name: "support_coordinator",
            agents: [
              {
                name: "support_coordinator",
                type: "sequential_agent",
                purpose: "Coordinates customer support workflow",
                sub_agents: ["inquiry_classifier", "issue_resolver", "escalation_handler"],
              },
            ],
          },
        },
      ],
      delay: 2000,
    },
    {
      step: 3,
      description: "Setting up customer support project",
      toolCalls: [
        {
          id: "proj_002",
          name: "create_project",
          description: "Initializing support agent project",
          parameters: {
            session_id: "session_20250124_144515",
            project_name: "customer_support_workflow",
            description: "Multi-agent customer support system",
            version: "1.0.0",
          },
          result: { status: "success", project_id: "proj_support_001" },
        },
      ],
      delay: 1200,
    },
    {
      step: 4,
      description: "Building specialized support agents",
      toolCalls: [
        {
          id: "agent_002",
          name: "agent_builder",
          description: "Creating inquiry classification agent",
          parameters: {
            request: "Build agent: inquiry_classifier - Classifies customer inquiries by type and urgency",
            session_id: "session_20250124_144515",
          },
          result: { agent_name: "inquiry_classifier", status: "created" },
        },
        {
          id: "agent_003",
          name: "agent_builder",
          description: "Creating issue resolution agent",
          parameters: {
            request: "Build agent: issue_resolver - Resolves customer issues using knowledge base",
            session_id: "session_20250124_144515",
          },
          result: { agent_name: "issue_resolver", status: "created" },
        },
      ],
      delay: 2800,
    },
    {
      step: 5,
      description: "Creating customer support tools",
      toolCalls: [
        {
          id: "tool_003",
          name: "tool_builder",
          description: "Building knowledge base search tool",
          parameters: {
            request: "Build tool: search_knowledge_base - Searches company knowledge base for solutions",
            session_id: "session_20250124_144515",
          },
          result: { tool_name: "search_knowledge_base", status: "created" },
        },
        {
          id: "tool_004",
          name: "tool_builder",
          description: "Building ticket creation tool",
          parameters: {
            request: "Build tool: create_ticket - Creates support tickets for complex issues",
            session_id: "session_20250124_144515",
          },
          result: { tool_name: "create_ticket", status: "created" },
        },
      ],
      delay: 2200,
    },
    {
      step: 6,
      description: "Finalizing customer support system",
      toolCalls: [
        {
          id: "gen_002",
          name: "generate_agent_code",
          description: "Generating complete support system code",
          parameters: {
            session_id: "session_20250124_144515",
            output_base_dir: "./generated_agents",
            validate_config: true,
          },
          result: {
            files_generated: ["agent.py", "requirements.txt", "README.md", ".env.example"],
            agents_created: 3,
            tools_created: 4,
            ready_for_deployment: true,
          },
        },
      ],
      delay: 2000,
    },
  ]
}

export const simulateAgentBuildingWithSteps = async (
  userMessage: string,
  onStep: (step: AgentBuildingStep, toolCall?: ToolCall) => void,
  onComplete: () => void,
): Promise<void> => {
  const steps = getAgentBuildingFlow(userMessage)

  for (const step of steps) {
    // Show step description first
    onStep(step)
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Show each tool call with delay
    for (const toolCall of step.toolCalls) {
      onStep(step, toolCall)
      await new Promise((resolve) => setTimeout(resolve, step.delay / step.toolCalls.length))
    }

    // Small delay between steps
    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  onComplete()
}

export const getEditingResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase()

  if (message.includes("edit") || message.includes("change") || message.includes("modify")) {
    if (message.includes("instruction") || message.includes("prompt")) {
      return "I'll help you edit the agent instructions. Let me update the agent's behavior and capabilities..."
    }
    if (message.includes("tool") || message.includes("function")) {
      return "I'll modify the agent's tools and functions. Updating the tool configurations..."
    }
    if (message.includes("name") || message.includes("title")) {
      return "I'll update the agent's name and metadata. Making those changes now..."
    }
    return "I'll make those edits to your agent. Updating the configuration..."
  }

  if (message.includes("add") || message.includes("include")) {
    if (message.includes("tool") || message.includes("function")) {
      return "I'll add new tools to enhance your agent's capabilities. Building additional functionality..."
    }
    if (message.includes("agent")) {
      return "I'll add a new agent to your workflow. Creating the additional agent..."
    }
    return "I'll add those features to your agent. Expanding the capabilities..."
  }

  if (message.includes("remove") || message.includes("delete")) {
    return "I'll remove those components from your agent. Cleaning up the configuration..."
  }

  return "I'll help you improve your agent. Making the requested modifications..."
}

// Keep existing functions
export const simulateAIResponse = async (userMessage: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

  const responses = [
    "I'll help you build that AI agent! Let me start by defining the agent's personality, knowledge base, and capabilities.",
    "Great idea for an AI agent! I'm setting up the agent's core instructions, conversation flow, and response patterns.",
    "Perfect! I'm building this agent with natural conversation abilities and domain-specific knowledge.",
    "Excellent choice! I'm implementing the agent with advanced reasoning capabilities and contextual understanding.",
  ]

  return responses[Math.floor(Math.random() * responses.length)]
}

export const simulateAgentBuilding = async (onProgress: (progress: number) => void): Promise<void> => {
  const steps = [
    { progress: 20, delay: 1000 },
    { progress: 45, delay: 1500 },
    { progress: 70, delay: 1200 },
    { progress: 90, delay: 800 },
    { progress: 100, delay: 500 },
  ]

  for (const step of steps) {
    await new Promise((resolve) => setTimeout(resolve, step.delay))
    onProgress(step.progress)
  }
}

export const simulateAgentResponse = async (userMessage: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200))

  const agentResponses = [
    "Hello! I'm here to help you with any questions or concerns you might have. How can I assist you today?",
    "I understand your concern. Let me help you resolve this issue step by step.",
    "Thank you for reaching out! I'd be happy to provide you with the information you need.",
    "I see what you're asking about. Based on our documentation, here's what I can tell you...",
  ]

  return agentResponses[Math.floor(Math.random() * agentResponses.length)]
}

// Mock agent configuration (keep existing)
export const mockAgentConfig = {
  name: "Customer Support Agent",
  description: "An AI agent designed to handle customer inquiries with empathy and efficiency",
  personality: "Helpful, professional, and empathetic",
  capabilities: [
    "Answer product questions",
    "Handle billing inquiries",
    "Escalate complex issues",
    "Provide troubleshooting steps",
  ],
  knowledgeBase: ["Product documentation", "FAQ database", "Company policies", "Troubleshooting guides"],
  responseStyle: "Professional yet friendly, concise but thorough",
  limitations: [
    "Cannot process refunds directly",
    "Cannot access customer payment information",
    "Must escalate technical issues beyond basic troubleshooting",
  ],
}
