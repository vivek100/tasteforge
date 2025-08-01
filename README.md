# TasteForge - AI Agent Builder

TasteForge is a sophisticated AI-powered agent builder that allows users to create intelligent AI agents through natural conversation. The application provides a visual interface for building, configuring, and testing AI agents with custom tools and capabilities, specifically focused on taste-driven experiences.

## 🚀 Features

### Core Functionality
- **Conversational Agent Building**: Describe your agent requirements in natural language
- **Visual Architecture**: Interactive graph showing agent relationships and tool connections
- **Live Configuration**: Real-time editing of agent properties, instructions, and tools
- **Agent Testing**: Built-in chat interface to test created agents
- **Multi-Agent Workflows**: Support for complex agent hierarchies and tool chains
- **Code Generation**: Automatic Python code generation for deployment

### Agent Types Supported
- **LLM Agent**: Single AI model with tools and instructions
- **Sequential Agent**: Executes sub-agents in sequence
- **Parallel Agent**: Executes sub-agents in parallel
- **Loop Agent**: Repeats sub-agent execution until condition met

### Tool Integration
- **Builtin Tools**: Pre-defined tools (Google Search, URL Context, Memory, etc.)
- **Custom Function Tools**: User-defined Python functions with custom logic
- **Taste-based Tools**: Specialized tools for preference analysis and personalization

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: React hooks (useState, useEffect)
- **Code Generation**: JSZip for downloadable agent code
- **Graph Visualization**: ReactFlow for agent architecture visualization
- **Rich Text Editing**: TipTap for instruction editing

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/tasteforge.git
cd tasteforge
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Project Structure

\`\`\`
├── app/
│   ├── page.tsx                 # Main application entry point
│   ├── layout.tsx              # Root layout with theme provider
│   └── globals.css             # Global styles and CSS variables
├── components/
│   ├── landing-page.tsx        # Initial landing page with prompt suggestions
│   ├── chat-interface.tsx      # AI conversation interface for building agents
│   ├── app-preview.tsx         # Preview panel with chat/config tabs
│   ├── agent-chat.tsx          # Test chat interface for created agents
│   ├── agent-config.tsx        # Visual configuration interface
│   ├── agent-graph.tsx         # ReactFlow graph visualization
│   ├── code-editor.tsx         # Python code editor with syntax highlighting
│   ├── tiptap-editor.tsx       # Rich text editor for agent instructions
│   ├── deploy-popup.tsx        # Deployment booking interface
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── mock-api.ts             # Mock API responses and simulation logic
│   ├── agent-api.ts            # Agent configuration API functions
│   └── code-generator.ts       # Python code generation logic
├── types/
│   ├── index.ts                # Basic application types
│   └── agent-config.ts         # Agent and tool configuration types
└── docs/                       # Comprehensive documentation
\`\`\`

## 🎯 Usage

### Building Your First Agent

1. **Start with Natural Language**: Describe what you want your agent to do
   - "Create a travel planning agent that uses taste preferences"
   - "Build a customer support agent for e-commerce"
   - "Make a data analysis agent for sales reports"

2. **Watch the Building Process**: The system will show you step-by-step progress:
   - Requirements analysis
   - Architecture planning
   - Agent creation
   - Tool integration
   - Code generation

3. **Test Your Agent**: Use the chat interface to interact with your created agent

4. **Configure and Customize**: Use the visual configuration interface to:
   - Edit agent instructions
   - Modify tool functions
   - Adjust agent relationships
   - Update project settings

5. **Deploy**: Book a deployment consultation or download the generated code

### Example Agent Types

#### Travel Taste Agent
\`\`\`
"Create a travel agent that uses cultural taste insights to plan personalized itineraries"
\`\`\`
- Analyzes user preferences using taste signals
- Generates multi-day itineraries
- Provides interactive booking interface
- Includes cultural recommendations

#### Lifestyle Shopping Assistant
\`\`\`
"Build a shopping agent that recommends products based on style preferences"
\`\`\`
- Extracts fashion taste profiles
- Finds trending products
- Provides add-to-cart functionality
- Offers personalized recommendations

## 🔧 Configuration

### Environment Variables
The application uses mock data by default, but you can configure real integrations:

\`\`\`env
# Qloo API for taste insights
QLOO_API_KEY=your-qloo-api-key

# OpenAI for LLM capabilities
OPENAI_API_KEY=your-openai-api-key

# Other integrations
GOOGLE_SEARCH_API_KEY=your-google-api-key
\`\`\`

### Customization
- **Themes**: Modify `tailwind.config.ts` for custom color schemes
- **Agent Types**: Extend `types/agent-config.ts` for new agent types
- **Tools**: Add custom tools in the configuration interface
- **UI Components**: Customize components in `components/ui/`

## 🚀 Deployment

### Development
\`\`\`bash
npm run dev
\`\`\`

### Production Build
\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy to Vercel
\`\`\`bash
npx vercel
\`\`\`

The application is optimized for deployment on Vercel with automatic builds and deployments.

## 📚 Documentation

Comprehensive documentation is available in the `/docs` folder:

- **[Application Overview](docs/APPLICATION_OVERVIEW.md)**: High-level architecture and features
- **[Page Flows](docs/PAGE_FLOWS.md)**: Navigation and user journey documentation
- **[Mock Flows](docs/MOCK_FLOWS.md)**: API simulation and data flow details
- **[Chat Interface](docs/CHAT_INTERFACE.md)**: Conversation system documentation
- **[Config Interface](docs/CONFIG_INTERFACE.md)**: Visual configuration system
- **[Component Details](docs/COMPONENT_DETAILS.md)**: Individual component documentation
- **[Implementation Guide](docs/IMPLEMENTATION_GUIDE.md)**: Step-by-step recreation guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Maintain component modularity
- Add proper error handling
- Include comprehensive documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the excellent React framework
- **Vercel** for hosting and deployment platform
- **Radix UI** for accessible component primitives
- **Tailwind CSS** for utility-first styling
- **ReactFlow** for graph visualization capabilities
- **TipTap** for rich text editing functionality

## 📞 Support

- **Documentation**: Check the `/docs` folder for detailed guides
- **Issues**: Report bugs and feature requests on GitHub Issues
- **Deployment**: Book a consultation call through the app's Deploy button
- **Community**: Join discussions in GitHub Discussions

## 🔮 Roadmap

- [ ] Real API integrations (Qloo, OpenAI, etc.)
- [ ] Advanced agent templates
- [ ] Multi-language support
- [ ] Enhanced visualization options
- [ ] Collaborative editing features
- [ ] Advanced deployment options
- [ ] Performance monitoring
- [ ] A/B testing capabilities

---

**TasteForge** - Building the future of taste-driven AI agents, one conversation at a time.
