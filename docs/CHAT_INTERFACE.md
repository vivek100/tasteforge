# Chat Interface Documentation

## Overview
The `ChatInterface` component (`components/chat-interface.tsx`) serves as the primary conversation interface where users interact with the AI to build their agents. It handles the initial agent building flow and ongoing conversations.

## Component Structure

### Props Interface
\`\`\`typescript
interface ChatInterfaceProps {
  initialMessage: string      // Message from landing page
  onFirstResponse: () => void // Callback to show preview panel
}
\`\`\`

### State Management
\`\`\`typescript
const [messages, setMessages] = useState<ExtendedMessage[]>([])
const [input, setInput] = useState("")
const [isLoading, setIsLoading] = useState(true)
const [isBuilding, setIsBuilding] = useState(false)
const [initialResponseSent, setInitialResponseSent] = useState(false)
\`\`\`

## Message Types

### 1. Regular Messages
Standard conversation between user and assistant:
\`\`\`typescript
interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}
\`\`\`

### 2. Tool Call Messages
Represent function executions during agent building:
\`\`\`typescript
interface ToolCallMessage {
  id: string
  type: "tool_call"
  toolName: string           // e.g., "requirements_analyzer"
  description: string        // Human-readable description
  parameters?: Record<string, any>  // Function inputs
  result?: any              // Function outputs
  status: "running" | "completed"
  timestamp: Date
}
\`\`\`

**Visual Representation:**
- Purple gradient background with tool icon
- Status indicator (clock for running, checkmark for completed)
- Expandable parameters and results sections
- JSON formatting for complex results

### 3. Step Messages
High-level progress indicators:
\`\`\`typescript
interface StepMessage {
  id: string
  type: "step"
  stepNumber: number         // 1-6 for building process
  description: string        // e.g., "Analyzing requirements..."
  timestamp: Date
}
\`\`\`

**Visual Representation:**
- Blue gradient background with step number
- Clear description of current phase
- Sequential numbering for progress tracking

## Initial Response Flow

### 1. Agent Building Detection
\`\`\`typescript
const shouldBuildAgent =
  initialMessage.toLowerCase().includes("agent") ||
  initialMessage.toLowerCase().includes("support") ||
  initialMessage.toLowerCase().includes("data")
\`\`\`

### 2. Building Process Initiation
If agent building is detected:
1. **Immediate Response**: Acknowledge request and explain process
2. **Building Flag**: Set `isBuilding = true`
3. **Step Simulation**: Call `simulateAgentBuildingWithSteps()`
4. **Progress Tracking**: Add step and tool call messages in real-time

### 3. Step-by-Step Visualization
\`\`\`typescript
await simulateAgentBuildingWithSteps(
  initialMessage,
  (step, toolCall) => {
    if (toolCall) {
      // Add tool call message with "running" status
      // Update to "completed" after delay
    } else {
      // Add step message
    }
  },
  () => {
    // Building complete callback
    setIsBuilding(false)
    onFirstResponse() // Trigger preview panel
  }
)
\`\`\`

## Ongoing Conversation Flow

### Edit Request Detection
\`\`\`typescript
const isEditRequest =
  input.toLowerCase().includes("edit") ||
  input.toLowerCase().includes("change") ||
  input.toLowerCase().includes("add") ||
  input.toLowerCase().includes("modify")
\`\`\`

### Edit Response Flow
1. **Immediate Acknowledgment**: Contextual response based on edit type
2. **Building Animation**: Brief "making changes" simulation
3. **Completion Confirmation**: Success message with checkmark

### Regular Conversation
For non-edit requests:
- Standard AI response simulation
- 1-2 second delay for realism
- Contextual responses based on conversation history

## Visual Design

### Header Section
- Bleach branding with gradient logo
- "AI Agent Builder" subtitle
- Consistent with application theme

### Message Rendering
Each message type has distinct styling:

**User Messages:**
- Right-aligned with blue background
- User avatar (circular with "U" initial)
- Rounded corners (except bottom-right)

**Assistant Messages:**
- Left-aligned with dark background
- Bleach logo avatar
- Rounded corners (except bottom-left)

**Tool Call Messages:**
- Purple gradient background
- Tool icon and status indicator
- Expandable sections for parameters/results
- Monospace font for code/JSON

**Step Messages:**
- Blue gradient background
- Numbered step indicator
- Clear progress description

### Input Section
- Dark theme matching overall design
- Auto-resizing textarea (40px to 120px)
- Send button with loading states
- Disabled during building process

## Interaction Patterns

### Keyboard Shortcuts
- **Enter**: Submit message (without Shift)
- **Shift + Enter**: New line in textarea

### Loading States
- **Initial Loading**: Typing indicator during first response
- **Building Process**: Step-by-step progress visualization
- **Regular Loading**: Simple typing indicator
- **Edit Processing**: Brief building animation

### Auto-scroll Behavior
- Automatic scroll to bottom on new messages
- Smooth scrolling animation
- Maintains scroll position during rapid updates

## Error Handling

### Network Errors
- Console logging for debugging
- Graceful degradation to prevent crashes
- User-friendly error messages when appropriate

### Invalid States
- Prevent submission during building
- Disable input during loading
- Clear input after successful submission

## Integration Points

### Landing Page Integration
- Receives `initialMessage` from landing page submission
- Triggers conversation flow immediately on mount

### Preview Panel Integration
- Calls `onFirstResponse()` when building completes
- Coordinates with preview panel state management
- Maintains conversation context throughout session

### Mock API Integration
- Uses `simulateAgentBuildingWithSteps()` for building simulation
- Calls `getEditingResponse()` for edit request handling
- Integrates with `simulateAIResponse()` for general conversation

This chat interface provides a sophisticated, real-time visualization of the agent building process while maintaining natural conversation flow for ongoing interactions.
