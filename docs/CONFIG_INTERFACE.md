# Agent Configuration Interface Documentation

## Overview
The `AgentConfig` component (`components/agent-config.tsx`) provides a comprehensive visual interface for viewing and editing agent configurations. It combines graph visualization with detailed editing capabilities.

## Component Architecture

### Main Component Structure
\`\`\`typescript
export function AgentConfig() {
  const [config, setConfig] = useState<AgentProjectConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [editingState, setEditingState] = useState<EditingState>({
    type: null,
    id: null,
    data: null,
  })
  const [saving, setSaving] = useState(false)
  const [downloading, setDownloading] = useState(false)
}
\`\`\`

### Editing State Management
\`\`\`typescript
interface EditingState {
  type: "agent" | "tool" | null    // What type of item is being edited
  id: string | null               // ID of the item being edited
  data: AgentConfig | ToolConfig | null  // Current editing data
}
\`\`\`

## Tab System

### 1. Graph View Tab
**Primary Interface**: Visual representation of agent architecture

**Components:**
- **AgentGraph**: ReactFlow-based visualization
- **Side Panel**: Editing interface (appears when node is clicked)
- **Header**: Project info and download button

**Layout:**
\`\`\`
┌─────────────────────────────────────────────────────────┐
│  Project Header + Download Button                      │
├─────────────────────────────────────────────────────────┤
│                    │                                    │
│                    │         Side Panel                 │
│    Graph Canvas    │       (when editing)              │
│                    │                                    │
│                    │  ┌─────────────────────────────┐   │
│                    │  │ Edit Agent/Tool Form        │   │
│                    │  │                             │   │
│                    │  │ - Name                      │   │
│                    │  │ - Description               │   │
│                    │  │ - Instructions (TipTap)     │   │
│                    │  │ - Tools/Sub-agents          │   │
│                    │  │                             │   │
│                    │  │ [Save] [Cancel]             │   │
│                    │  └─────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
\`\`\`

### 2. Project Settings Tab
**Secondary Interface**: Project-level configuration and metadata

**Sections:**
- Project Information
- Environment Variables
- Python Requirements
- Project Statistics

## Graph Visualization

### Node Types

#### Agent Nodes
\`\`\`typescript
const AgentNode = ({ data, selected }) => {
  const getAgentIcon = (type: AgentType) => {
    switch (type) {
      case AgentType.LLM_AGENT: return <Bot />
      case AgentType.SEQUENTIAL_AGENT: return <GitBranch />
      case AgentType.PARALLEL_AGENT: return <Zap />
      case AgentType.LOOP_AGENT: return <CircleIcon />
    }
  }
  // ... rendering logic
}
\`\`\`

**Visual Properties:**
- White background with colored border
- Type-specific icons (Bot, GitBranch, Zap, Circle)
- Name and description display
- Selection highlighting (blue border)
- Connection handles (top/bottom)

#### Tool Nodes
\`\`\`typescript
const ToolNode = ({ data, selected }) => (
  <div className="bg-green-50 border-green-200">
    <Wrench className="text-green-600" />
    {/* Tool name and description */}
  </div>
)
\`\`\`

**Visual Properties:**
- Green-tinted background
- Wrench icon for all tools
- Smaller size than agent nodes
- Connection handles for agent relationships

### Edge Types

#### Sub-Agent Relationships
- **Style**: Solid blue lines
- **Label**: "sub-agent"
- **Direction**: Parent → Child agent

#### Tool Usage Relationships
- **Style**: Dashed green lines
- **Label**: "uses"
- **Direction**: Agent → Tool

### Graph Layout Algorithm
\`\`\`typescript
const generateGraph = useCallback(() => {
  // Position main agent at top center
  const isMainAgent = agentName === config.main_agent
  newNodes.push({
    position: {
      x: isMainAgent ? 400 : 200 + (index % 3) * 300,
      y: isMainAgent ? 50 : 200 + Math.floor(index / 3) * 150,
    }
  })
  
  // Position tools in grid below agents
  newNodes.push({
    position: {
      x: 100 + (index % 4) * 200,
      y: 400 + Math.floor(index / 4) * 100,
    }
  })
})
\`\`\`

## Editing Interface

### Node Selection Flow
1. **User clicks node** in graph
2. **System identifies** node type (agent/tool) and ID
3. **Editing state updates** with node data
4. **Side panel appears** with editing form
5. **Form populates** with current configuration

### Agent Editing Form

#### Basic Information
- **Name**: Text input (editable)
- **Description**: Textarea (editable)
- **Type**: Badge display (read-only)
- **Model**: Text input (for LLM agents only)

#### Instructions Section
- **Rich Text Editor**: TipTap editor with formatting toolbar
- **Fullscreen Mode**: Expandable editing experience
- **HTML Storage**: Instructions stored as HTML

#### Relationships
- **Tools**: Badge display of connected tools
- **Sub Agents**: Badge display of child agents
- **Read-only**: Relationships managed through graph structure

### Tool Editing Form

#### Basic Information
- **Name**: Text input (editable)
- **Description**: Textarea (editable)
- **Type**: Badge display (builtin vs custom_function)

#### Code Section (Custom Functions Only)
- **Imports**: Display list of Python imports
- **Dependencies**: Badge display of pip requirements
- **Function Code**: Full-featured code editor with:
  - Syntax highlighting
  - Fullscreen editing mode
  - Line numbers and character count
  - Copy functionality

#### Builtin Tools
- **Read-only Display**: Show builtin type and description
- **No Code Editing**: Builtin tools cannot be modified

### Save/Cancel Flow
\`\`\`typescript
const handleSave = async () => {
  setSaving(true)
  try {
    if (editingState.type === "agent") {
      await updateAgent(editingState.id, editingState.data)
      // Update local config state
    } else if (editingState.type === "tool") {
      await updateTool(editingState.id, editingState.data)
      // Update local config state
    }
    // Clear editing state
    setEditingState({ type: null, id: null, data: null })
  } finally {
    setSaving(false)
  }
}
\`\`\`

## Project Settings Interface

### Project Information Card
- **Project Name**: Display only
- **Version**: Display only
- **Description**: Display only
- **Main Agent**: Display only

### Environment Variables Card
\`\`\`typescript
{Object.entries(config.environment_variables).map(([key, value]) => (
  <div className="grid grid-cols-2 gap-4">
    <Input value={value} type={key.includes("key") ? "password" : "text"} readOnly />
    <Input value={config.environment_variables_example[key]} readOnly />
  </div>
))}
\`\`\`

**Features:**
- **Masked Values**: API keys and secrets shown as password fields
- **Example Values**: Side-by-side display of example configurations
- **Read-only**: Environment variables not editable in UI

### Requirements Card
- **Badge Display**: Each Python requirement as a badge
- **Monospace Font**: Technical package names
- **Version Display**: Full requirement strings (e.g., "requests>=2.31.0")

### Statistics Card
\`\`\`typescript
<div className="grid grid-cols-3 gap-4">
  <div className="bg-blue-50 rounded-lg">
    <div className="text-2xl font-bold text-blue-600">
      {Object.keys(config.agents).length}
    </div>
    <div className="text-sm text-slate-600">Total Agents</div>
  </div>
  // ... similar for tools and dependencies
</div>
\`\`\`

## Code Generation Integration

### Download Functionality
\`\`\`typescript
const handleDownloadCode = async () => {
  setDownloading(true)
  try {
    await codeGenerator.generateAndDownload(config)
  } catch (error) {
    console.error("Failed to generate code:", error)
  } finally {
    setDownloading(false)
  }
}
\`\`\`

**Generated Files:**
- `agent.py`: Main agent definitions
- `requirements.txt`: Python dependencies
- `README.md`: Documentation
- `.env.example`: Environment variable template

### Code Generator Integration
- **Real-time Updates**: Configuration changes immediately available for download
- **Validation**: Code generator validates configuration before generation
- **Error Handling**: Graceful handling of generation failures

## Rich Text Editing

### TipTap Editor Features
- **Formatting Toolbar**: Bold, italic, code, lists, quotes
- **Fullscreen Mode**: Distraction-free editing experience
- **HTML Output**: Rich formatting preserved in agent instructions
- **Keyboard Shortcuts**: Standard text editing shortcuts

### Code Editor Features
- **Syntax Highlighting**: Python syntax highlighting
- **Fullscreen Mode**: Full-screen editing for complex functions
- **Copy Functionality**: One-click code copying
- **Line/Character Count**: Real-time statistics
- **Auto-resize**: Textarea grows with content

## Loading and Error States

### Loading States
- **Initial Load**: Spinner while fetching configuration
- **Saving**: Button loading state during save operations
- **Downloading**: Progress indication during code generation

### Error Handling
- **Network Errors**: Console logging with graceful degradation
- **Validation Errors**: Form validation before save attempts
- **Generation Errors**: User feedback for code generation failures

This configuration interface provides a comprehensive, visual approach to agent management while maintaining ease of use for both technical and non-technical users.
