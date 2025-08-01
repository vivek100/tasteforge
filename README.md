# TasteForge – AI Agent Builder

TasteForge is a sophisticated AI-powered agent builder that allows users to create intelligent AI agents through natural conversation. The application provides a visual interface for building, configuring, and testing AI agents with custom tools and capabilities, specifically focused on **taste-driven experiences powered by Qloo**.

## Features

### Core Functionality

* **Conversational Agent Building**: Describe your agent requirements in natural language
* **Visual Architecture**: Interactive graph showing agent relationships and tool connections
* **Live Configuration**: Real-time editing of agent properties, instructions, and tools
* **Agent Testing**: Built-in chat interface to test created agents
* **Multi-Agent Workflows**: Support for complex agent hierarchies and tool chains
* **Code Generation**: Automatic Python code generation for deployment

### Agent Types Supported

* **LLM Agent**: Single AI model with tools and instructions
* **Sequential Agent**: Executes sub-agents in sequence
* **Parallel Agent**: Executes sub-agents in parallel
* **Loop Agent**: Repeats sub-agent execution until condition met

### Tool Integration

* **Builtin Tools**: Pre-defined tools (e.g., Memory, Google Search, URL Context)
* **Custom Function Tools**: User-defined Python functions with custom logic
* **Taste-Based Tools with Qloo**: Integrated Qloo APIs to generate taste profiles, cultural affinities, and personalized insights for agents

## Tech Stack

* **Framework**: Next.js 15 with App Router
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **UI Components**: shadcn/ui with Radix UI primitives
* **State Management**: React hooks (useState, useEffect)
* **Code Generation**: JSZip for downloadable agent code
* **Graph Visualization**: ReactFlow for agent architecture visualization
* **Rich Text Editing**: TipTap for instruction editing

## Installation

### Prerequisites

* Node.js 18+
* npm or yarn

### Setup

```bash
git clone https://github.com/your-username/tasteforge.git
cd tasteforge
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── landing-page.tsx
│   ├── chat-interface.tsx
│   ├── app-preview.tsx
│   ├── agent-chat.tsx
│   ├── agent-config.tsx
│   ├── agent-graph.tsx
│   ├── code-editor.tsx
│   ├── tiptap-editor.tsx
│   ├── deploy-popup.tsx
│   └── ui/
├── lib/
│   ├── agent-api.ts
│   └── code-generator.ts
├── types/
│   ├── index.ts
│   └── agent-config.ts
└── docs/
```

## Usage

### Building Your First Agent

1. **Start with Natural Language**:

   * "Create a travel agent that uses taste preferences and cultural insights"
   * "Build a shopping assistant that recommends products by style"
   * "Make a restaurant finder for foodies"

2. **Watch the System Build It**:

   * Parses requirements and preferences
   * Connects relevant tools, including Qloo’s taste insight API
   * Configures agents and UI components

3. **Test the Agent**: Interact with the agent through the integrated chat

4. **Customize & Expand**:

   * Edit instructions and personality
   * Add or remove tools like Qloo, itinerary planning, product fetch, etc.
   * Modify UI component behaviors

5. **Deploy**: Download code or book a deployment setup

### Example Agent Types

#### Travel Taste Agent

```text
"Create a travel agent that uses cultural taste insights to plan personalized itineraries"
```

* Leverages Qloo API to extract taste-based preferences
* Generates contextual itineraries using those tastes
* Shows maps, cards, and travel summaries
* Allows users to confirm bookings via chat

#### Lifestyle Shopping Assistant

```text
"Build a shopping agent that recommends products based on style preferences"
```

* Uses Qloo insights to find cultural alignment (e.g. Gen Z fashion)
* Shows product lists and lets users add to cart
* Reacts to style cues and feedback in conversation

## Configuration

### Environment Variables

```env
# Qloo API for taste insights
QLOO_API_KEY=your-qloo-api-key

# OpenAI for LLM capabilities
OPENAI_API_KEY=your-openai-api-key

# Other integrations
GOOGLE_SEARCH_API_KEY=your-google-api-key
```

### Customization

* **Themes**: Customize `tailwind.config.ts`
* **Agent Types**: Extend via `types/agent-config.ts`
* **Tools**: Define new tools in the builder
* **UI Components**: Create custom visual elements for agents to render

## Deployment

### Local Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

Supports automatic previews and deployment pipelines.

## Documentation

See the `/docs` folder for:

* Application architecture
* Configuration options
* Agent building workflow
* Tool and UI integration
* Deployment and extension guide

## Contributing

1. Fork this repo
2. Create a branch: `git checkout -b feature/xyz`
3. Commit: `git commit -m "Add xyz"`
4. Push: `git push origin feature/xyz`
5. Submit a PR

## License

MIT License — see [LICENSE](LICENSE)

## Acknowledgments

* Next.js, Vercel, Tailwind CSS
* Radix UI and shadcn/ui
* ReactFlow and TipTap
* Qloo for enabling cultural taste intelligence

## Support

* Open issues on GitHub
* Browse `/docs`
* Use in-app Deploy button for setup support

## Roadmap

* [ ] Live agent analytics
* [ ] Embedded SDKs for travel and shopping sites
* [ ] User training for long-term memory
* [ ] Agent marketplace
* [ ] Multi-language UI and agents
* [ ] Collaboration and handoff workflows

---

**TasteForge** – Build taste-aware, intelligent AI agents for your website in minutes with the power of Qloo.

Let me know if you’d like a version optimized for Devpost summary, or auto-generate a short description from this!
