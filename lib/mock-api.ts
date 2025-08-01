export const mockPrompts = [
  {
    id: "1",
    title: "Taste-based Travel Agent",
    description: "AI agent that creates personalized travel plans based on user interests and cultural preferences",
  },
  {
    id: "2",
    title: "Lifestyle Shopping Assistant",
    description: "Agent that helps users discover fashion and lifestyle products based on taste and trends",
  },
];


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
  const isTravel = userMessage.toLowerCase().includes("travel") || userMessage.toLowerCase().includes("trip");
  const isEcomm = userMessage.toLowerCase().includes("shop") || userMessage.toLowerCase().includes("fashion");

  if (isTravel) {
    return [
      {
        step: 1,
        description: "Analyzing user preferences and travel goals",
        toolCalls: [
          {
            id: "req_001",
            name: "taste_insight_analyzer",
            description: "Analyzing user message to identify preferences",
            parameters: { request: userMessage },
            result: {
              preferences: ["culture", "local cuisine", "beaches"],
              travel_days: 5,
              destination: "Italy",
              suggested_tools: ["qloo_insight_tool", "get_itinerary", "show_map"],
            },
          },
        ],
        delay: 2000,
      },
      {
        step: 2,
        description: "Registering agent and defining structure",
        toolCalls: [
          {
            id: "arch_001",
            name: "agent_initializer",
            description: "Initializing travel planning assistant",
            parameters: { user_prompt: userMessage },
            result: {
              agent_name: "TravelTasteAgent",
              type: "taste_based_agent",
              supported_domains: ["travel", "experiences"],
              tools: ["qloo_insight_tool", "get_itinerary", "render_ui"],
            },
          },
        ],
        delay: 1800,
      },
      {
        step: 3,
        description: "Setting up tools for recommendations and actions",
        toolCalls: [
          {
            id: "tool_001",
            name: "qloo_insight_tool",
            description: "Connects to Qloo API to derive taste preferences",
            parameters: {
              inputs: ["destination", "interest"],
            },
            result: {
              tool_name: "qloo_insight_tool",
              status: "ready",
              capabilities: ["cultural insights", "taste graph relevance"],
            },
          },
          {
            id: "tool_002",
            name: "get_itinerary",
            description: "Generates day-by-day travel plan with places and activities",
            parameters: {
              location: "Italy",
              preferences: ["culture", "beaches"],
            },
            result: {
              tool_name: "get_itinerary",
              status: "ready",
              capabilities: ["multi-day plans", "activity selection"],
            },
          },
        ],
        delay: 2000,
      },
      {
        step: 4,
        description: "Defining supported UI components for user interaction",
        toolCalls: [
          {
            id: "ui_001",
            name: "ui_registry",
            description: "Registers components like itinerary, maps, action buttons",
            parameters: {
              components: ["ItineraryCard", "Map", "Button", "PhotoGallery"],
            },
            result: {
              registered: ["ItineraryCard", "Map", "Button", "PhotoGallery"],
            },
          },
        ],
        delay: 1500,
      },
      {
        step: 5,
        description: "Finalizing travel agent configuration",
        toolCalls: [
          {
            id: "cfg_001",
            name: "generate_agent_config",
            description: "Assembling travel agent JSON config",
            parameters: {
              name: "TravelTasteAgent",
              tools: ["qloo_insight_tool", "get_itinerary"],
              ui_components: ["ItineraryCard", "Map", "PhotoGallery"],
              capabilities: ["taste-based planning", "personalized itinerary"],
            },
            result: {
              config_id: "agent_travel_001",
              ready_for_preview: true,
            },
          },
        ],
        delay: 1500,
      },
    ];
  }
  console.log(isTravel, isEcomm)
  // Fallback to e-commerce assistant flow
  return [
    {
      step: 1,
      description: "Understanding shopping preferences and style cues",
      toolCalls: [
        {
          id: "req_002",
          name: "taste_insight_analyzer",
          description: "Analyzing fashion and lifestyle taste preferences",
          parameters: { request: userMessage },
          result: {
            preferences: ["minimalist fashion", "Gen Z", "trending"],
            category: "footwear",
            suggested_tools: ["qloo_insight_tool", "get_trending_products", "add_to_cart"],
          },
        },
      ],
      delay: 1800,
    },
    {
      step: 2,
      description: "Setting up lifestyle shopping assistant",
      toolCalls: [
        {
          id: "arch_002",
          name: "agent_initializer",
          description: "Defining core capabilities for fashion agent",
          parameters: { user_prompt: userMessage },
          result: {
            agent_name: "StyleTasteAgent",
            tools: ["qloo_insight_tool", "get_trending_products", "add_to_cart"],
            supported_domains: ["ecommerce", "lifestyle"],
          },
        },
      ],
      delay: 1800,
    },
    {
      step: 3,
      description: "Registering tools for product discovery and cart actions",
      toolCalls: [
        {
          id: "tool_003",
          name: "get_trending_products",
          description: "Finds trending items based on taste signals",
          parameters: {
            category: "shoes",
            taste_tags: ["gen z", "bold", "chunky"],
          },
          result: {
            tool_name: "get_trending_products",
            status: "ready",
            capabilities: ["product filtering", "taste ranking"],
          },
        },
        {
          id: "tool_004",
          name: "add_to_cart",
          description: "Mock tool to simulate add-to-cart for products",
          parameters: { product_id: "123" },
          result: {
            status: "success",
            message: "Product added to cart",
          },
        },
      ],
      delay: 2200,
    },
    {
      step: 4,
      description: "Configuring product display UI components",
      toolCalls: [
        {
          id: "ui_002",
          name: "ui_registry",
          description: "Registers product listing and action components",
          parameters: {
            components: ["ProductList", "Rating", "Button", "CartSummary"],
          },
          result: {
            registered: ["ProductList", "Rating", "Button"],
          },
        },
      ],
      delay: 1500,
    },
    {
      step: 5,
      description: "Generating shopping assistant configuration",
      toolCalls: [
        {
          id: "cfg_002",
          name: "generate_agent_config",
          description: "Assembling e-commerce assistant JSON config",
          parameters: {
            name: "StyleTasteAgent",
            tools: ["qloo_insight_tool", "get_trending_products", "add_to_cart"],
            ui_components: ["ProductList", "Rating", "Button"],
            capabilities: ["taste-based shopping", "cart integration"],
          },
          result: {
            config_id: "agent_style_001",
            ready_for_preview: true,
          },
        },
      ],
      delay: 1400,
    },
  ];
};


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
