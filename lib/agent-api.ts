import type { AgentProjectConfig, AgentConfig, ToolConfig } from "@/types/agent-config"
import { AgentType } from "@/types/agent-config"

// Mock data based on your example
const mockAgentProject: AgentProjectConfig = {
    project_name: "taste_insight_assistant",
    description: "AI agent that uses taste-based insights to provide travel plans and shopping suggestions.",
    version: "1.0.0",
    main_agent: "taste_agent",

    agents: {
      taste_agent: {
        name: "taste_agent",
        type: AgentType.LLM_AGENT,
        description: "Provides personalized recommendations using cultural and taste signals",
        model: "gpt-4",
        instruction: `
  You are a taste-based assistant designed to help users plan vacations or discover lifestyle products based on their preferences. 
  Use the following tools to:
  - Extract user taste signals (via Qloo)
  - Build a personalized itinerary or product listing
  - Display UI components for enhanced interaction
  - React to user actions like 'add to cart' or 'book trip'

  Respond concisely with contextual recommendations and generate appropriate UI components.`,
        tools: ["qloo_insight_tool", "get_itinerary", "get_trending_products", "render_ui", "add_to_cart", "book_trip"],
        sub_agents: [],
        config: {
          temperature: 0.6,
          max_tokens: 2500,
        },
      },
    },

    tools: {
      qloo_insight_tool: {
        name: "qloo_insight_tool",
        type: "custom_function",
        description: "Uses Qloo to extract taste-based insights from user prompts",
        function_code: `def qloo_insight_tool(user_prompt: str) -> list:
      """Return taste-based tags based on user input."""
      mock_tags = {
          "paris": ["modern art", "fine dining", "romantic views"],
          "shoes": ["chunky sneakers", "gen z", "minimalist fashion"],
          "italy": ["cultural experiences", "local cuisine", "historic sites"]
      }
      for key in mock_tags:
          if key in user_prompt.lower():
              return mock_tags[key]
      return ["trendy", "personalized"]`,
      },

      get_itinerary: {
        name: "get_itinerary",
        type: "custom_function",
        description: "Generates a travel itinerary using taste tags and destination",
        function_code: `def get_itinerary(destination: str, tastes: list) -> list:
      """Generate a multi-day itinerary."""
      return [
          {"day": 1, "title": "Art Museum Visit", "location": destination},
          {"day": 2, "title": "Local Cuisine Tour", "location": destination},
          {"day": 3, "title": "Beach Relaxation", "location": destination}
      ]`,
      },

      get_trending_products: {
        name: "get_trending_products",
        type: "custom_function",
        description: "Returns trending fashion or lifestyle products based on taste tags",
        function_code: `def get_trending_products(category: str, tags: list) -> list:
      """Fetch mock product list."""
      return [
          {"name": "Chunky Sneakers", "price": "$90", "img": "sneaker.jpg", "id": "prod123"},
          {"name": "Vegan Leather Bag", "price": "$120", "img": "bag.jpg", "id": "prod456"}
      ]`,
      },

      render_ui: {
        name: "render_ui",
        type: "custom_function",
        description: "Generates UI components from structured data",
        function_code: `def render_ui(component_type: str, props: dict) -> dict:
      """Wrap props in a UI renderable component"""
      return {"type": component_type, "props": props}`,
      },

      add_to_cart: {
        name: "add_to_cart",
        type: "custom_function",
        description: "Simulates adding a product to the user's cart",
        function_code: `def add_to_cart(product_id: str) -> str:
      """Add item to cart"""
      return f"Product {product_id} has been added to your cart."`,
      },

      book_trip: {
        name: "book_trip",
        type: "custom_function",
        description: "Simulates booking the generated travel plan",
        function_code: `def book_trip(itinerary_id: str = "default_trip") -> str:
      """Book the itinerary"""
      return f"Itinerary {itinerary_id} booked successfully!"`,
      },
    },

    environment_variables: {
      QLOO_API_KEY: "demo-qloo-key-123",
    },

    environment_variables_example: {
      QLOO_API_KEY: "your-qloo-api-key-here",
    },

    requirements: ["openai>=1.0.0", "requests>=2.31.0"],
}

const travelMockAgenProject: AgentProjectConfig = {
  project_name: "travel_taste_assistant",
  description: "Taste-based AI travel agent that generates personalized itineraries using cultural insights.",
  version: "1.0.0",
  main_agent: "travel_agent",

  agents: {
    travel_agent: {
      name: "travel_agent",
      type: AgentType.LLM_AGENT,
      description: "Plans personalized trips based on destination, user preferences, and taste insights.",
      model: "gpt-4",
      instruction: `
      You are a travel planning assistant that uses cultural and taste insights to generate personalized multi-day itineraries.

      When a user describes their ideal trip (e.g., 'Plan me a 3-day cultural trip to Paris'), you:
      1. Extract destination, travel days, and preferences.
      2. Use the Qloo insight tool to enhance their preferences with cultural tags.
      3. Use the get_itinerary tool to create a trip plan.
      4. Use render_ui to display itinerary and maps.
      5. Let users book the trip via book_trip if requested.

      Always return both a friendly text response and relevant UI components.`,
      tools: ["qloo_insight_tool", "get_itinerary", "render_ui", "book_trip"],
      sub_agents: [],
      config: {
        temperature: 0.6,
        max_tokens: 2500,
      },
    },
  },

  tools: {
    qloo_insight_tool: {
      name: "qloo_insight_tool",
      type: "custom_function",
      description: "Derives taste-based tags (e.g., art, food, views) from user's travel request.",
      function_code: `def qloo_insight_tool(user_prompt: str) -> list:
    """Derive cultural tags based on destination and interests"""
    if "paris" in user_prompt.lower():
        return ["modern art", "wine tasting", "romantic views"]
    elif "italy" in user_prompt.lower():
        return ["historic landmarks", "local cuisine", "coastal towns"]
    return ["culture", "local experiences"]`,
    },

    get_itinerary: {
      name: "get_itinerary",
      type: "custom_function",
      description: "Generates multi-day travel itinerary using destination and taste tags.",
      function_code: `def get_itinerary(destination: str, taste_tags: list) -> list:
    """Generate a sample 3-day itinerary"""
    return [
      {"day": 1, "title": "Arrival & Local Exploration", "activities": ["Walking tour", taste_tags[0]], "location": destination},
      {"day": 2, "title": "Experience Day", "activities": [taste_tags[1], "Market visit"], "location": destination},
      {"day": 3, "title": "Cultural Farewell", "activities": [taste_tags[2], "Local performance"], "location": destination}
    ]`,
    },

    render_ui: {
      name: "render_ui",
      type: "custom_function",
      description: "Creates UI components like itinerary cards and maps.",
      function_code: `def render_ui(component_type: str, props: dict) -> dict:
    """Wrap props in a UI renderable block"""
    return {"type": component_type, "props": props}`,
    },

    book_trip: {
      name: "book_trip",
      type: "custom_function",
      description: "Simulates booking the user’s current itinerary.",
      function_code: `def book_trip(itinerary: list) -> str:
    """Mock booking confirmation"""
    return f"Your trip to {itinerary[0]['location']} has been booked successfully!"`,
    },
  },

  environment_variables: {
    QLOO_API_KEY: "demo-qloo-key-123",
  },

  environment_variables_example: {
    QLOO_API_KEY: "your-qloo-api-key-here",
  },

  requirements: ["openai>=1.0.0", "requests>=2.31.0"],
};

// Mock API functions
export const fetchAgentConfig = async (): Promise<AgentProjectConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
  return travelMockAgenProject
}

export const updateAgentConfig = async (config: AgentProjectConfig): Promise<AgentProjectConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  // In real implementation, this would save to backend
  return config
}

export const updateAgent = async (agentName: string, agent: AgentConfig): Promise<AgentConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  travelMockAgenProject.agents[agentName] = agent
  return agent
}

export const updateTool = async (toolName: string, tool: ToolConfig): Promise<ToolConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  travelMockAgenProject.tools[toolName] = tool
  return tool
}

export const deleteAgent = async (agentName: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  delete travelMockAgenProject.agents[agentName]
}

export const deleteTool = async (toolName: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  delete travelMockAgenProject.tools[toolName]
}
