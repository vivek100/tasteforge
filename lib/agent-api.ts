import type { AgentProjectConfig, AgentConfig, ToolConfig } from "@/types/agent-config"
import { AgentType } from "@/types/agent-config"

// Mock data based on your example
const mockAgentProject: AgentProjectConfig = {
  project_name: "customer_support_workflow",
  description: "Multi-agent workflow for customer support",
  version: "1.0.0",
  main_agent: "coordinator",

  agents: {
    coordinator: {
      name: "coordinator",
      type: AgentType.SEQUENTIAL_AGENT,
      description: "Coordinates the customer support workflow",
      sub_agents: ["classifier", "resolver", "escalator"],
      tools: [],
      config: {},
    },

    classifier: {
      name: "classifier",
      type: AgentType.LLM_AGENT,
      description: "Classifies customer inquiries by type and urgency",
      model: "gemini-2.0-flash-lite-001",
      instruction:
        "You are a customer inquiry classifier. Analyze incoming messages and categorize them by type (billing, technical, general) and urgency (low, medium, high). Use the classify_inquiry tool.",
      tools: ["classify_inquiry", "load_memory"],
      sub_agents: [],
      config: {
        temperature: 0.3,
        max_tokens: 1000,
      },
    },

    resolver: {
      name: "resolver",
      type: AgentType.LLM_AGENT,
      description: "Resolves customer issues based on classification",
      model: "gemini-2.0-flash-lite-001",
      instruction:
        "You are a customer support resolver. Based on the classified inquiry, provide helpful solutions and responses. Use available tools to access knowledge base and generate responses.",
      tools: ["search_knowledge_base", "generate_response"],
      sub_agents: [],
      config: {
        temperature: 0.7,
        max_tokens: 2000,
      },
    },

    escalator: {
      name: "escalator",
      type: AgentType.LLM_AGENT,
      description: "Handles escalations and complex issues",
      model: "gemini-2.0-flash-lite-001",
      instruction:
        "You handle complex customer issues that require escalation. Create detailed tickets and route to appropriate human agents.",
      tools: ["create_ticket", "notify_human_agent"],
      sub_agents: [],
      config: {
        temperature: 0.5,
        max_tokens: 1500,
      },
    },
  },

  tools: {
    classify_inquiry: {
      name: "classify_inquiry",
      type: "custom_function",
      description: "Classify customer inquiry by type and urgency",
      imports: ["import json", "import re"],
      function_code: `def classify_inquiry(message: str) -> str:
    """Classify customer inquiry by type and urgency."""
    try:
        # Simple classification logic
        message_lower = message.lower()
        
        # Determine type
        if any(word in message_lower for word in ['bill', 'charge', 'payment', 'refund']):
            inquiry_type = 'billing'
        elif any(word in message_lower for word in ['bug', 'error', 'not working', 'broken']):
            inquiry_type = 'technical'
        else:
            inquiry_type = 'general'
        
        # Determine urgency
        if any(word in message_lower for word in ['urgent', 'asap', 'emergency', 'critical']):
            urgency = 'high'
        elif any(word in message_lower for word in ['soon', 'important', 'priority']):
            urgency = 'medium'
        else:
            urgency = 'low'
        
        result = {
            'type': inquiry_type,
            'urgency': urgency,
            'message': message
        }
        
        return json.dumps(result, indent=2)
    except Exception as e:
        return f"Error classifying inquiry: {str(e)}"`,
    },

    search_knowledge_base: {
      name: "search_knowledge_base",
      type: "custom_function",
      description: "Search knowledge base for relevant information",
      imports: ["import json", "import os"],
      dependencies: ["requests>=2.31.0"],
      function_code: `def search_knowledge_base(query: str) -> str:
    """Search knowledge base for relevant information."""
    try:
        # Mock knowledge base search
        knowledge_base = {
            'billing': 'For billing inquiries, check your account dashboard or contact billing@company.com',
            'technical': 'For technical issues, try restarting the application or check our troubleshooting guide',
            'general': 'For general questions, please refer to our FAQ or contact support@company.com'
        }
        
        query_lower = query.lower()
        for key, value in knowledge_base.items():
            if key in query_lower:
                return value
        
        return "No specific information found. Please contact our support team for assistance."
    except Exception as e:
        return f"Error searching knowledge base: {str(e)}"`,
    },

    generate_response: {
      name: "generate_response",
      type: "custom_function",
      description: "Generate customer response based on classification and knowledge",
      function_code: `def generate_response(classification: str, knowledge: str) -> str:
    """Generate customer response."""
    try:
        import json
        
        class_data = json.loads(classification)
        
        response = f"Thank you for contacting us. "
        
        if class_data['urgency'] == 'high':
            response += "We understand this is urgent and will prioritize your request. "
        
        response += knowledge
        
        return response
    except Exception as e:
        return f"Error generating response: {str(e)}"`,
    },

    load_memory: {
      name: "load_memory",
      type: "builtin",
      description: "Load conversation memory and context",
      builtin_type: "load_memory" as any,
    },

    create_ticket: {
      name: "create_ticket",
      type: "custom_function",
      description: "Create support ticket for escalation",
      imports: ["import json", "from datetime import datetime"],
      function_code: `def create_ticket(issue_description: str, priority: str = "medium") -> str:
    """Create a support ticket."""
    try:
        ticket = {
            'id': f"TICKET-{datetime.now().strftime('%Y%m%d%H%M%S')}",
            'description': issue_description,
            'priority': priority,
            'status': 'open',
            'created_at': datetime.now().isoformat()
        }
        
        return json.dumps(ticket, indent=2)
    except Exception as e:
        return f"Error creating ticket: {str(e)}"`,
    },

    notify_human_agent: {
      name: "notify_human_agent",
      type: "custom_function",
      description: "Notify human agent of escalation",
      function_code: `def notify_human_agent(ticket_id: str, message: str) -> str:
    """Notify human agent."""
    try:
        notification = f"ESCALATION ALERT: Ticket {ticket_id} requires human attention. Message: {message}"
        # In real implementation, this would send email/slack notification
        return f"Human agent notified about ticket {ticket_id}"
    except Exception as e:
        return f"Error notifying human agent: {str(e)}"`,
    },
  },

  environment_variables: {
    GEMINI_API_KEY: "prod-key-12345",
    KNOWLEDGE_BASE_URL: "https://kb.company.com",
    SUPPORT_EMAIL: "support@company.com",
    ESCALATION_WEBHOOK: "https://company.slack.com/webhook",
  },

  environment_variables_example: {
    GEMINI_API_KEY: "your-gemini-api-key-here",
    KNOWLEDGE_BASE_URL: "https://your-knowledge-base.com",
    SUPPORT_EMAIL: "support@yourcompany.com",
    ESCALATION_WEBHOOK: "https://your-slack-webhook-url",
  },

  requirements: ["google-generativeai>=0.3.0", "requests>=2.31.0"],
}

// Mock API functions
export const fetchAgentConfig = async (): Promise<AgentProjectConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
  return mockAgentProject
}

export const updateAgentConfig = async (config: AgentProjectConfig): Promise<AgentProjectConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  // In real implementation, this would save to backend
  return config
}

export const updateAgent = async (agentName: string, agent: AgentConfig): Promise<AgentConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  mockAgentProject.agents[agentName] = agent
  return agent
}

export const updateTool = async (toolName: string, tool: ToolConfig): Promise<ToolConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 600))
  mockAgentProject.tools[toolName] = tool
  return tool
}

export const deleteAgent = async (agentName: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  delete mockAgentProject.agents[agentName]
}

export const deleteTool = async (toolName: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  delete mockAgentProject.tools[toolName]
}
