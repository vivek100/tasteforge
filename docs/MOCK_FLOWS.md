# Mock API Flows and Simulations

## Overview
The application uses sophisticated mock APIs to simulate real agent building processes. All flows are defined in `lib/mock-api.ts` and provide realistic timing, tool calls, and responses.

## 1. Agent Building Flow Simulation

### Flow Detection Logic
\`\`\`typescript
const getAgentBuildingFlow = (userMessage: string): AgentBuildingStep[] => {
  const isDataProcessing = userMessage.toLowerCase().includes("data") || 
                          userMessage.toLowerCase().includes("api")
  const isCustomerSupport = userMessage.toLowerCase().includes("customer") || 
                           userMessage.toLowerCase().includes("support")
  
  if (isDataProcessing) {
    return dataProcessingFlow
  }
  return customerSupportFlow // default
}
\`\`\`

### Step Structure
Each building step contains:
\`\`\`typescript
interface AgentBuildingStep {
  step: number                    // Step number (1-6)
  description: string            // Human-readable description
  toolCalls: ToolCall[]         // Array of tool executions
  delay: number                 // Timing for realistic simulation
}
\`\`\`

## 2. Data Processing Agent Flow

### Step 1: Requirements Analysis (2000ms delay)
**Tool Call**: `requirements_analyzer`
- **Purpose**: Analyze user request to understand agent requirements
- **Parameters**: `{ request: userMessage }`
- **Result**: 
  \`\`\`json
  {
    "purpose": "Fetches data from APIs and performs analysis",
    "main_capabilities": ["API data fetching", "Data analysis", "Report generation"],
    "suggested_tools": ["fetch_api_data", "analyze_data"],
    "complexity": "medium"
  }
  \`\`\`

### Step 2: Architecture Planning (1800ms delay)
**Tool Call**: `architecture_planner`
- **Purpose**: Design optimal agent architecture
- **Result**: Agent structure with main agent and sub-agents

### Step 3: Project Creation (1500ms delay)
**Tool Calls**: 
1. `create_project` - Set up project foundation
2. `update_project_metadata` - Configure project settings

### Step 4: Agent Building (2200ms delay)
**Tool Call**: `agent_builder`
- **Purpose**: Create the main data processing agent
- **Result**: Agent with API integration and analysis capabilities

### Step 5: Tool Creation (2500ms delay)
**Tool Calls**:
1. `tool_builder` (fetch_api_data) - HTTP requests with authentication
2. `tool_builder` (analyze_data) - Statistical analysis and reporting

### Step 6: Code Generation (1800ms delay)
**Tool Call**: `generate_agent_code`
- **Purpose**: Create deployable Python code
- **Result**: Complete file structure ready for deployment

## 3. Customer Support Agent Flow

### Step 1: Requirements Analysis (1800ms delay)
**Tool Call**: `requirements_analyzer`
- **Result**: Support-focused capabilities (ticket management, knowledge base, escalation)

### Step 2: Multi-Agent Architecture (2000ms delay)
**Tool Call**: `architecture_planner`
- **Result**: Sequential agent with specialized sub-agents:
  - `inquiry_classifier`: Categorizes customer requests
  - `issue_resolver`: Resolves issues using knowledge base
  - `escalation_handler`: Manages complex cases

### Step 3: Project Setup (1200ms delay)
**Tool Call**: `create_project`
- **Project**: `customer_support_workflow`

### Step 4: Specialized Agents (2800ms delay)
**Tool Calls**:
1. `agent_builder` (inquiry_classifier)
2. `agent_builder` (issue_resolver)

### Step 5: Support Tools (2200ms delay)
**Tool Calls**:
1. `tool_builder` (search_knowledge_base)
2. `tool_builder` (create_ticket)

### Step 6: System Finalization (2000ms delay)
**Tool Call**: `generate_agent_code`
- **Result**: Complete multi-agent support system

## 4. Tool Call Visualization

### Tool Call Message Structure
\`\`\`typescript
interface ToolCallMessage {
  id: string
  type: "tool_call"
  toolName: string              // Function name being called
  description: string           // Human-readable description
  parameters?: Record<string, any>  // Input parameters
  result?: any                  // Execution result
  status: "running" | "completed"  // Current status
  timestamp: Date
}
\`\`\`

### Visual Representation
- **Running State**: Purple background, clock icon, pulsing animation
- **Completed State**: Green checkmark, result display
- **Parameters**: Shown in expandable section
- **Results**: JSON formatted with syntax highlighting

## 5. Editing Flow Simulation

### Edit Detection
\`\`\`typescript
const isEditRequest = 
  input.toLowerCase().includes("edit") ||
  input.toLowerCase().includes("change") ||
  input.toLowerCase().includes("add") ||
  input.toLowerCase().includes("modify")
\`\`\`

### Edit Response Generation
\`\`\`typescript
const getEditingResponse = (userMessage: string): string => {
  if (message.includes("instruction")) {
    return "I'll help you edit the agent instructions..."
  }
  if (message.includes("tool")) {
    return "I'll modify the agent's tools and functions..."
  }
  // ... more specific responses
}
\`\`\`

### Edit Simulation Flow
1. **Immediate Response**: Acknowledge edit request
2. **Building Animation**: 3-second "making changes" simulation
3. **Completion Message**: Confirm changes applied

## 6. Agent Testing Simulation

### Test Chat Flow
Located in `AgentChat` component:
- **Welcome Message**: Pre-loaded greeting from agent
- **Response Simulation**: 800-1200ms delay for realistic timing
- **Agent Personality**: Responses tailored to agent type (support, data, etc.)

### Mock Responses
\`\`\`typescript
const agentResponses = [
  "Hello! I'm here to help you with any questions...",
  "I understand your concern. Let me help you resolve this...",
  "Thank you for reaching out! I'd be happy to provide...",
  "I see what you're asking about. Based on our documentation..."
]
\`\`\`

## 7. Timing and Delays

### Realistic Timing Strategy
- **Quick Operations**: 800-1200ms (simple responses)
- **Medium Operations**: 1500-2200ms (agent building steps)
- **Complex Operations**: 2500-2800ms (multi-tool creation)
- **Code Generation**: 1800-2000ms (file creation)

### Progressive Disclosure
- Tool calls appear sequentially within each step
- Status updates from "running" to "completed"
- Results populate after completion
- Smooth transitions between steps

## 8. Mock Data Sources

### Prompt Suggestions
\`\`\`typescript
export const mockPrompts = [
  {
    id: "1",
    title: "Customer support agent",
    description: "AI agent to handle customer inquiries and support tickets"
  },
  // ... more suggestions
]
\`\`\`

### Agent Configuration
Complete mock agent project in `lib/agent-api.ts`:
- 4 agents (coordinator, classifier, resolver, escalator)
- 6 tools (custom functions and builtin tools)
- Environment variables and dependencies
- Python requirements and deployment config

This mock data provides a realistic example of a production agent configuration.
