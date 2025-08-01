# Detailed Component Documentation

## Core Components

### 1. LandingPage Component

**File**: `components/landing-page.tsx`

**Purpose**: Initial user interface for describing agent requirements

**Key Features:**
- Gradient background with modern design
- Large textarea for natural language input
- Clickable prompt suggestions
- Smooth animations and transitions

**Props:**
\`\`\`typescript
interface LandingPageProps {
  onSubmit: (message: string) => void  // Callback when user submits
}
\`\`\`

**Prompt Suggestions:**
\`\`\`typescript
const mockPrompts = [
  { id: "1", title: "Customer support agent", description: "..." },
  { id: "2", title: "Sales assistant agent", description: "..." },
  { id: "3", title: "HR onboarding agent", description: "..." }
]
\`\`\`

**Interaction Flow:**
1. User types in textarea or clicks suggestion
2. Enter key or Send button triggers submission
3. `onSubmit` callback fires with message content
4. Application transitions to chat interface

### 2. AppPreview Component

**File**: `components/app-preview.tsx`

**Purpose**: Container for agent preview with building animation and tabs

**State Management:**
\`\`\`typescript
const [appState, setAppState] = useState<AppState>({
  isBuilding: true,
  isComplete: false,
  progress: 0,
})
const [activeTab, setActiveTab] = useState<"chat" | "config">("chat")
\`\`\`

**Building Animation:**
- Progress bar from 0% to 100%
- Realistic timing with `simulateAgentBuilding()`
- Smooth transition to completed state

**Tab System:**
- Chat tab: `AgentChat` component
- Config tab: `AgentConfig` component
- Download and GitHub buttons in header

### 3. AgentChat Component

**File**: `components/agent-chat.tsx`

**Purpose**: Test interface for interacting with created agents

**Features:**
- Customer support agent persona
- Realistic response timing (800-1200ms)
- Message history with timestamps
- Auto-scroll to latest messages

**Message Flow:**
\`\`\`typescript
const handleSubmit = async (e: React.FormEvent) => {
  // Add user message
  setMessages(prev => [...prev, userMessage])
  
  // Simulate agent response
  const response = await simulateAgentResponse(input)
  setMessages(prev => [...prev, assistantMessage])
}
\`\`\`

**Visual Design:**
- Green gradient for agent avatar
- Support-themed messaging
- Professional conversation style

### 4. AgentGraph Component

**File**: `components/agent-graph.tsx`

**Purpose**: ReactFlow-based visualization of agent architecture

**Node Generation:**
\`\`\`typescript
const generateGraph = useCallback(() => {
  // Create agent nodes
  agentEntries.forEach(([agentName, agent], index) => {
    const isMainAgent = agentName === config.main_agent
    newNodes.push({
      id: `agent-${agentName}`,
      type: "agent",
      position: { x: ..., y: ... },
      data: { label: agent.name, description: agent.description }
    })
  })
  
  // Create tool nodes
  // Create edges for relationships
})
\`\`\`

**Custom Node Types:**
- **AgentNode**: Displays agent info with type-specific icons
- **ToolNode**: Shows tool info with wrench icon

**Edge Types:**
- Sub-agent relationships (solid blue lines)
- Tool usage relationships (dashed green lines)

### 5. TipTapEditor Component

**File**: `components/tiptap-editor.tsx`

**Purpose**: Rich text editor for agent instructions

**Features:**
- Formatting toolbar (bold, italic, code, lists, quotes)
- Fullscreen editing mode
- HTML output for rich formatting
- Keyboard shortcuts

**Toolbar Configuration:**
\`\`\`typescript
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      codeBlock: {
        HTMLAttributes: {
          class: "bg-slate-900 text-green-400 p-4 rounded-md font-mono text-sm"
        }
      }
    })
  ],
  onUpdate: ({ editor }) => onChange(editor.getHTML())
})
\`\`\`

**Fullscreen Mode:**
- Fixed overlay covering entire screen
- Dedicated header with title and close button
- Expanded editing area
- Save/cancel actions

### 6. CodeEditor Component

**File**: `components/code-editor.tsx`

**Purpose**: Python code editor for custom tool functions

**Features:**
- Syntax highlighting for Python
- Fullscreen editing mode
- Copy to clipboard functionality
- Line and character counting
- Auto-resizing textarea

**Fullscreen Interface:**
\`\`\`typescript
if (isFullscreen) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col">
      {/* Header with title and close */}
      {/* Toolbar with stats and copy */}
      {/* Editor area */}
      {/* Footer with actions */}
    </div>
  )
}
\`\`\`

## Utility Components

### 7. UI Components

**Location**: `components/ui/`

**Components:**
- **Button**: Consistent button styling with variants
- **Input**: Form input with focus states
- **Textarea**: Auto-resizing text areas
- **Card**: Container component for sections
- **Badge**: Status and category indicators
- **Progress**: Progress bars for loading states
- **Tabs**: Tab navigation system

**Design System:**
- Consistent color palette (slate, blue, green, purple)
- Tailwind CSS for styling
- Dark theme support
- Responsive design patterns

### 8. Type Definitions

**Files**: `types/index.ts`, `types/agent-config.ts`

**Core Types:**
\`\`\`typescript
// Basic message structure
interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

// Agent configuration
interface AgentConfig {
  name: string
  type: AgentType
  description: string
  model?: string
  instruction?: string
  tools: string[]
  sub_agents: string[]
  config: Record<string, any>
}

// Tool configuration
interface ToolConfig {
  name: string
  type: "builtin" | "custom_function"
  description: string
  builtin_type?: BuiltinToolType
  function_code?: string
  imports?: string[]
  dependencies?: string[]
}
\`\`\`

## Integration Patterns

### 9. Mock API Integration

**File**: `lib/mock-api.ts`

**Key Functions:**
- `simulateAgentBuildingWithSteps()`: Step-by-step building simulation
- `getEditingResponse()`: Contextual responses for edit requests
- `simulateAIResponse()`: General conversation responses
- `simulateAgentResponse()`: Agent testing responses

**Timing Strategy:**
- Realistic delays for different operation types
- Progressive disclosure of information
- Smooth state transitions

### 10. Code Generation

**File**: `lib/code-generator.ts`

**AgentCodeGenerator Class:**
- `generateFromConfig()`: Convert config to Python files
- `generateAgentFile()`: Create main agent.py
- `generateRequirementsFile()`: Create requirements.txt
- `downloadAsZip()`: Package and download files

**Generated Structure:**
\`\`\`
agent_code.zip
├── agent.py              # Main agent definitions
├── requirements.txt      # Python dependencies
├── README.md            # Documentation
├── .env.example         # Environment variables
└── __init__.py          # Package initialization
\`\`\`

### 11. State Management Patterns

**Local State:**
- Component-level state with `useState`
- Effect hooks for side effects
- Callback patterns for parent-child communication

**Data Flow:**
\`\`\`
Landing Page → Chat Interface → App Preview
     ↓              ↓              ↓
  onSubmit    onFirstResponse   Tab switching
     ↓              ↓              ↓
Initial message → Show preview → Chat/Config
\`\`\`

**Error Boundaries:**
- Graceful error handling
- Console logging for debugging
- User-friendly error messages
- Fallback UI states

This component architecture provides a modular, maintainable structure while delivering a sophisticated user experience for AI agent building and configuration.
