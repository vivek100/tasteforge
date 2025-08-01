# Bleach AI Agent Builder - Application Overview

## Project Description
Bleach is an AI-powered agent builder that allows users to create intelligent AI agents through natural conversation. The application provides a visual interface for building, configuring, and testing AI agents with custom tools and capabilities.

## Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: React hooks (useState, useEffect)
- **Code Generation**: JSZip for downloadable agent code
- **Graph Visualization**: ReactFlow for agent architecture visualization
- **Rich Text Editing**: TipTap for instruction editing

## Key Features
1. **Conversational Agent Building**: Users describe their agent requirements in natural language
2. **Visual Architecture**: Interactive graph showing agent relationships and tool connections
3. **Live Configuration**: Real-time editing of agent properties, instructions, and tools
4. **Code Generation**: Automatic Python code generation for deployment
5. **Agent Testing**: Built-in chat interface to test created agents
6. **Multi-Agent Workflows**: Support for complex agent hierarchies and tool chains

## Application Structure
\`\`\`
app/
├── page.tsx                 # Main application entry point
├── layout.tsx              # Root layout with theme provider
└── globals.css             # Global styles and CSS variables

components/
├── landing-page.tsx        # Initial landing page with prompt suggestions
├── chat-interface.tsx      # AI conversation interface for building agents
├── app-preview.tsx         # Preview panel with chat/config tabs
├── agent-chat.tsx          # Test chat interface for created agents
├── agent-config.tsx        # Visual configuration interface
├── agent-graph.tsx         # ReactFlow graph visualization
├── code-editor.tsx         # Python code editor with syntax highlighting
├── tiptap-editor.tsx       # Rich text editor for agent instructions
└── ui/                     # Reusable UI components

lib/
├── mock-api.ts             # Mock API responses and simulation logic
├── agent-api.ts            # Agent configuration API functions
└── code-generator.ts       # Python code generation logic

types/
├── index.ts                # Basic application types
└── agent-config.ts         # Agent and tool configuration types
\`\`\`

## Core Concepts

### Agent Types
1. **LLM Agent**: Single AI model with tools and instructions
2. **Sequential Agent**: Executes sub-agents in sequence
3. **Parallel Agent**: Executes sub-agents in parallel
4. **Loop Agent**: Repeats sub-agent execution until condition met

### Tool Types
1. **Builtin Tools**: Pre-defined tools (Google Search, URL Context, Memory, etc.)
2. **Custom Function Tools**: User-defined Python functions with custom logic

### Project Configuration
Each agent project contains:
- Project metadata (name, description, version)
- Agent definitions with relationships
- Tool definitions and implementations
- Environment variables and dependencies
- Python requirements and deployment configuration
