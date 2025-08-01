# Implementation Guide for Recreating Bleach AI Agent Builder

## Prerequisites

### Required Dependencies
\`\`\`json
{
  "dependencies": {
    "next": "15.1.3",
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "typescript": "^5",
    "tailwindcss": "^3.4.1",
    "jszip": "^3.10.1",
    "file-saver": "^2.0.5",
    "@types/file-saver": "^2.0.7",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-progress": "^1.0.3",
    "reactflow": "^11.10.1",
    "@tiptap/react": "^2.1.13",
    "@tiptap/starter-kit": "^2.1.13",
    "class-variance-authority": "^0.7.0",
    "lucide-react": "^0.263.1"
  }
}
\`\`\`

### Development Setup
1. **Next.js 15**: Use App Router (not Pages Router)
2. **TypeScript**: Strict mode enabled
3. **Tailwind CSS**: Custom configuration with design tokens
4. **shadcn/ui**: Component library for consistent UI

## Step-by-Step Implementation

### Phase 1: Project Foundation (Day 1-2)

#### 1.1 Initialize Next.js Project
\`\`\`bash
npx create-next-app@latest bleach-agent-builder --typescript --tailwind --app
cd bleach-agent-builder
\`\`\`

#### 1.2 Install Dependencies
\`\`\`bash
npm install jszip file-saver @types/file-saver
npm install @radix-ui/react-tabs @radix-ui/react-progress
npm install reactflow @tiptap/react @tiptap/starter-kit
npm install class-variance-authority lucide-react
\`\`\`

#### 1.3 Setup shadcn/ui
\`\`\`bash
npx shadcn@latest init
npx shadcn@latest add button input textarea card badge progress tabs
\`\`\`

#### 1.4 Configure Tailwind
- Copy `tailwind.config.ts` configuration
- Copy `app/globals.css` with custom CSS variables
- Set up dark theme support and custom animations

### Phase 2: Type Definitions (Day 2)

#### 2.1 Create Type Files
\`\`\`typescript
// types/index.ts
export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface AppState {
  isBuilding: boolean
  isComplete: boolean
  progress: number
}
\`\`\`

#### 2.2 Agent Configuration Types
\`\`\`typescript
// types/agent-config.ts
export enum AgentType {
  LLM_AGENT = "llm_agent",
  SEQUENTIAL_AGENT = "sequential_agent",
  PARALLEL_AGENT = "parallel_agent",
  LOOP_AGENT = "loop_agent",
}

export interface AgentConfig {
  name: string
  type: AgentType
  description: string
  model?: string
  instruction?: string
  tools: string[]
  sub_agents: string[]
  config: Record<string, any>
}
\`\`\`

### Phase 3: Mock API Layer (Day 3)

#### 3.1 Create Mock API Functions
\`\`\`typescript
// lib/mock-api.ts
export const mockPrompts = [
  {
    id: "1",
    title: "Customer support agent",
    description: "AI agent to handle customer inquiries and support tickets",
  },
  // ... more prompts
]

export const simulateAgentBuildingWithSteps = async (
  userMessage: string,
  onStep: (step: AgentBuildingStep, toolCall?: ToolCall) => void,
  onComplete: () => void,
): Promise<void> => {
  // Implementation with realistic timing and tool calls
}
\`\`\`

#### 3.2 Agent Configuration Mock Data
\`\`\`typescript
// lib/agent-api.ts
const mockAgentProject: AgentProjectConfig = {
  project_name: "customer_support_workflow",
  description: "Multi-agent workflow for customer support",
  version: "1.0.0",
  main_agent: "coordinator",
  agents: {
    // ... agent definitions
  },
  tools: {
    // ... tool definitions
  }
}
\`\`\`

### Phase 4: Core Components (Day 4-6)

#### 4.1 Landing Page Component
\`\`\`typescript
// components/landing-page.tsx
export function LandingPage({ onSubmit }: LandingPageProps) {
  const [input, setInput] = useState("")
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onSubmit(input.trim())
    }
  }
  
  // Render gradient background, input form, and prompt suggestions
}
\`\`\`

#### 4.2 Chat Interface Component
\`\`\`typescript
// components/chat-interface.tsx
export function ChatInterface({ initialMessage, onFirstResponse }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ExtendedMessage[]>([])
  const [isBuilding, setIsBuilding] = useState(false)
  
  // Handle initial response and building simulation
  // Render different message types (regular, tool calls, steps)
}
\`\`\`

#### 4.3 App Preview Component
\`\`\`typescript
// components/app-preview.tsx
export function AppPreview({ isVisible }: AppPreviewProps) {
  const [appState, setAppState] = useState<AppState>({
    isBuilding: true,
    isComplete: false,
    progress: 0,
  })
  
  // Building animation and tab management
}
\`\`\`

### Phase 5: Advanced Components (Day 7-9)

#### 5.1 Agent Graph Visualization
\`\`\`typescript
// components/agent-graph.tsx
export function AgentGraph({ config, onNodeClick }: AgentGraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  
  // Generate graph from configuration
  // Handle node clicks for editing
}
\`\`\`

#### 5.2 Rich Text Editor
\`\`\`typescript
// components/tiptap-editor.tsx
export function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => onChange(editor.getHTML())
  })
  
  // Toolbar and fullscreen functionality
}
\`\`\`

#### 5.3 Code Editor
\`\`\`typescript
// components/code-editor.tsx
export function CodeEditor({ value, onChange, language }: CodeEditorProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  
  // Syntax highlighting and fullscreen mode
}
\`\`\`

### Phase 6: Configuration Interface (Day 10-12)

#### 6.1 Agent Configuration Component
\`\`\`typescript
// components/agent-config.tsx
export function AgentConfig() {
  const [config, setConfig] = useState<AgentProjectConfig | null>(null)
  const [editingState, setEditingState] = useState<EditingState>({
    type: null,
    id: null,
    data: null,
  })
  
  // Tab system, graph view, and editing interface
}
\`\`\`

#### 6.2 Agent Chat Testing
\`\`\`typescript
// components/agent-chat.tsx
export function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([])
  
  // Customer support agent simulation
}
\`\`\`

### Phase 7: Code Generation (Day 13-14)

#### 7.1 Code Generator Class
\`\`\`typescript
// lib/code-generator.ts
export class AgentCodeGenerator {
  async generateAndDownload(config: AgentProjectConfig): Promise<void> {
    const files = this.generateFromConfig(config)
    await this.downloadAsZip(files, config.project_name)
  }
  
  generateFromConfig(config: AgentProjectConfig): Record<string, string> {
    // Generate Python files from configuration
  }
}
\`\`\`

#### 7.2 File Generation Logic
- `agent.py`: Main agent definitions with imports and tool functions
- `requirements.txt`: Python dependencies
- `README.md`: Documentation with setup instructions
- `.env.example`: Environment variable template

### Phase 8: Integration and Polish (Day 15-16)

#### 8.1 Main Application Layout
\`\`\`typescript
// app/page.tsx
export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "chat">("landing")
  const [showPreview, setShowPreview] = useState(false)
  
  // Handle view transitions and state management
}
\`\`\`

#### 8.2 Responsive Design
- Mobile-first approach
- Breakpoint-specific layouts
- Touch-friendly interactions
- Accessible keyboard navigation

#### 8.3 Animation and Transitions
- Smooth page transitions
- Loading states and progress indicators
- Micro-interactions for better UX
- CSS animations with Tailwind

## Implementation Tips

### Best Practices

#### 1. Component Organization
- Keep components focused and single-purpose
- Use TypeScript interfaces for all props
- Implement proper error boundaries
- Follow React hooks best practices

#### 2. State Management
- Use local state for component-specific data
- Lift state up when needed for sharing
- Implement proper cleanup in useEffect
- Handle loading and error states consistently

#### 3. Styling Approach
- Use Tailwind utility classes
- Create reusable component variants
- Maintain consistent spacing and typography
- Implement dark theme support

#### 4. Performance Considerations
- Lazy load heavy components
- Optimize re-renders with useMemo/useCallback
- Implement proper key props for lists
- Use React.memo for expensive components

### Common Pitfalls to Avoid

#### 1. State Management Issues
- Don't mutate state directly
- Handle async operations properly
- Avoid memory leaks in useEffect
- Clean up event listeners and timers

#### 2. TypeScript Errors
- Define proper interfaces for all data
- Use strict type checking
- Handle optional properties correctly
- Avoid 'any' types when possible

#### 3. Styling Problems
- Test responsive design on multiple devices
- Ensure proper contrast ratios
- Handle overflow and scrolling correctly
- Test dark mode thoroughly

#### 4. Performance Issues
- Avoid unnecessary re-renders
- Optimize large lists with virtualization
- Lazy load images and heavy components
- Monitor bundle size and loading times

## Testing Strategy

### Unit Testing
- Test individual components in isolation
- Mock external dependencies
- Test user interactions and state changes
- Verify prop handling and edge cases

### Integration Testing
- Test component interactions
- Verify data flow between components
- Test routing and navigation
- Validate form submissions and API calls

### End-to-End Testing
- Test complete user workflows
- Verify agent building process
- Test download functionality
- Validate responsive design

## Deployment Considerations

### Build Optimization
- Enable Next.js optimizations
- Optimize images and assets
- Minimize bundle size
- Configure proper caching headers

### Environment Setup
- Configure environment variables
- Set up proper error logging
- Implement analytics tracking
- Configure deployment pipeline

This implementation guide provides a structured approach to recreating the Bleach AI Agent Builder with all its sophisticated features and interactions.
