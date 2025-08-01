# Page Flows and Navigation

## 1. Application Entry Flow

### Initial State
- User lands on the landing page (`LandingPage` component)
- Application state: `currentView = "landing"`
- No agent preview visible

### Landing Page Elements
- **Brand Header**: Bleach logo with Beta badge
- **Main Heading**: "Build AI agents with ease"
- **Input Form**: Large textarea for describing agent requirements
- **Prompt Suggestions**: Pre-defined clickable prompts for common use cases
- **Submit Action**: Triggers transition to chat interface

### Transition Trigger
\`\`\`typescript
const handleLandingSubmit = (message: string) => {
  setInitialMessage(message)
  setCurrentView("chat")
}
\`\`\`

## 2. Main Application Layout

### Layout Structure (After Landing)
\`\`\`
┌─────────────────────────────────────────────────────────┐
│                    Chat Interface                       │
│                     (2/5 width)                        │
│  ┌─────────────────────────────────────────────────────┤
│  │                                                     │
│  │  - Header with Bleach branding                      │
│  │  - Message history                                  │
│  │  - Tool call visualizations                        │
│  │  - Step-by-step building process                   │
│  │  - Input field for continued conversation          │
│  │                                                     │
├──┼─────────────────────────────────────────────────────┤
│  │                App Preview                          │
│  │                (3/5 width)                         │
│  │  ┌─────────────────────────────────────────────────┤
│  │  │  Tab Navigation: [Chat] [Config]                │
│  │  ├─────────────────────────────────────────────────┤
│  │  │                                                 │
│  │  │  Chat Tab: Agent testing interface              │
│  │  │  Config Tab: Visual agent configuration         │
│  │  │                                                 │
│  │  └─────────────────────────────────────────────────┘
└──┴─────────────────────────────────────────────────────┘
\`\`\`

### State Management
\`\`\`typescript
const [currentView, setCurrentView] = useState<"landing" | "chat">("landing")
const [initialMessage, setInitialMessage] = useState("")
const [showPreview, setShowPreview] = useState(false)
const [buildingComplete, setBuildingComplete] = useState(false)
\`\`\`

## 3. Chat Interface Flow

### Initial Response Flow
1. **User submits initial message** from landing page
2. **System analyzes message** to determine if it's agent-building related
3. **Conditional response**:
   - If agent-building: Start detailed building simulation
   - If general: Provide standard AI response

### Agent Building Detection
\`\`\`typescript
const shouldBuildAgent = 
  initialMessage.toLowerCase().includes("agent") ||
  initialMessage.toLowerCase().includes("support") ||
  initialMessage.toLowerCase().includes("data")
\`\`\`

### Building Process Visualization
The chat interface shows real-time progress through:
- **Step Messages**: High-level progress indicators
- **Tool Call Messages**: Detailed function executions
- **Status Updates**: Running → Completed transitions

### Message Types
1. **Regular Messages**: Standard user/assistant conversation
2. **Step Messages**: Building process steps (1-6)
3. **Tool Call Messages**: Function executions with parameters and results

## 4. App Preview Flow

### Preview Activation
- Initially hidden until first response
- Activated by `onFirstResponse()` callback
- Shows building animation during agent creation

### Tab System
- **Chat Tab**: Test the created agent
- **Config Tab**: Visual configuration interface

### Building Animation
\`\`\`typescript
const [appState, setAppState] = useState<AppState>({
  isBuilding: true,
  isComplete: false,
  progress: 0,
})
\`\`\`

Progress simulation: 20% → 45% → 70% → 90% → 100%

## 5. Navigation State Transitions

### State Flow Diagram
\`\`\`
Landing Page
     ↓ (user submits message)
Chat Interface + Hidden Preview
     ↓ (building starts)
Chat Interface + Building Animation
     ↓ (building completes)
Chat Interface + Agent Preview (Chat Tab)
     ↓ (user clicks Config tab)
Chat Interface + Agent Preview (Config Tab)
\`\`\`

### Key Transition Points
1. **Landing → Chat**: User submits initial message
2. **Hidden → Building**: First AI response triggers preview
3. **Building → Complete**: Building simulation finishes
4. **Chat ↔ Config**: User switches between preview tabs

## 6. Error States and Edge Cases

### Loading States
- Landing page: No loading state
- Chat interface: Typing indicators during responses
- Preview: Building animation with progress bar
- Config: Loading spinner while fetching configuration

### Error Handling
- Failed API calls: Console errors, graceful degradation
- Invalid configurations: Validation in code generator
- Network issues: Retry mechanisms in mock API functions

### Responsive Behavior
- Mobile: Stack layout instead of side-by-side
- Tablet: Adjusted proportions (chat 40%, preview 60%)
- Desktop: Standard 2/5 and 3/5 split
