"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Zap, Settings, CheckCircle, Clock, Code } from "lucide-react"
import type { Message } from "@/types"
import { simulateAIResponse, simulateAgentBuildingWithSteps, getEditingResponse } from "@/lib/mock-api"

interface ChatInterfaceProps {
  initialMessage: string
  onFirstResponse: () => void
}

interface ToolCallMessage {
  id: string
  type: "tool_call"
  toolName: string
  description: string
  parameters?: Record<string, any>
  result?: any
  status: "running" | "completed"
  timestamp: Date
}

interface StepMessage {
  id: string
  type: "step"
  stepNumber: number
  description: string
  timestamp: Date
}

type ExtendedMessage = Message | ToolCallMessage | StepMessage

export function ChatInterface({ initialMessage, onFirstResponse }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ExtendedMessage[]>([
    {
      id: "1",
      role: "user",
      content: initialMessage,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isBuilding, setIsBuilding] = useState(false)
  const [initialResponseSent, setInitialResponseSent] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (initialResponseSent) return

    // Check if initial message is about building an agent
    const shouldBuildAgent =
      initialMessage.toLowerCase().includes("agent") ||
      initialMessage.toLowerCase().includes("support") ||
      initialMessage.toLowerCase().includes("data")

    const handleInitialResponse = async () => {
      setInitialResponseSent(true)

      if (shouldBuildAgent) {
        // Start agent building flow
        const response =
          "Perfect! I'll build that agent for you. Let me analyze your requirements and create a comprehensive solution."

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: "assistant",
            content: response,
            timestamp: new Date(),
          },
        ])

        setIsLoading(false)
        setIsBuilding(true)

        // Start the detailed building process
        await simulateAgentBuildingWithSteps(
          initialMessage,
          (step, toolCall) => {
            if (toolCall) {
              // Add tool call message
              setMessages((prev) => [
                ...prev,
                {
                  id: `tool-${toolCall.id}`,
                  type: "tool_call",
                  toolName: toolCall.name,
                  description: toolCall.description,
                  parameters: toolCall.parameters,
                  result: toolCall.result,
                  status: "running",
                  timestamp: new Date(),
                } as ToolCallMessage,
              ])

              // Update to completed after a short delay
              setTimeout(() => {
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === `tool-${toolCall.id}` && msg.type === "tool_call"
                      ? { ...msg, status: "completed" }
                      : msg,
                  ),
                )
              }, 1000)
            } else {
              // Add step message
              setMessages((prev) => [
                ...prev,
                {
                  id: `step-${step.step}`,
                  type: "step",
                  stepNumber: step.step,
                  description: step.description,
                  timestamp: new Date(),
                } as StepMessage,
              ])
            }
          },
          () => {
            setIsBuilding(false)
            setMessages((prev) => [
              ...prev,
              {
                id: Date.now().toString(),
                role: "assistant",
                content:
                  "🎉 Your agent has been successfully built! You can now test it in the chat tab or view its configuration in the config tab. The agent is ready for deployment with all the tools and capabilities you requested.",
                timestamp: new Date(),
              },
            ])
            // Trigger preview after completion
            setTimeout(() => {
              onFirstResponse()
            }, 500)
          },
        )
      } else {
        // Regular response
        const response = await simulateAIResponse(initialMessage)
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: "assistant",
            content: response,
            timestamp: new Date(),
          },
        ])
        setIsLoading(false)
        onFirstResponse()
      }
    }

    handleInitialResponse()
  }, [initialMessage, onFirstResponse, initialResponseSent])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || isBuilding) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Check if this is an editing request
      const isEditRequest =
        input.toLowerCase().includes("edit") ||
        input.toLowerCase().includes("change") ||
        input.toLowerCase().includes("add") ||
        input.toLowerCase().includes("modify")

      if (isEditRequest) {
        const editResponse = getEditingResponse(input)
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: editResponse,
            timestamp: new Date(),
          },
        ])

        // Show a brief "making changes" animation
        setIsBuilding(true)
        setTimeout(() => {
          setIsBuilding(false)
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 2).toString(),
              role: "assistant",
              content:
                "✅ Changes have been applied successfully! Your agent has been updated with the requested modifications. You can see the changes reflected in the configuration.",
              timestamp: new Date(),
            },
          ])
        }, 3000)
      } else {
        // Regular response
        const response = await simulateAIResponse(input)
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: response,
            timestamp: new Date(),
          },
        ])
      }
    } catch (error) {
      console.error("Error getting AI response:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const renderMessage = (message: ExtendedMessage) => {
    if (message.type === "tool_call") {
      const toolMsg = message as ToolCallMessage
      return (
        <div key={message.id} className="flex items-start gap-3 animate-slide-in my-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
            {toolMsg.status === "completed" ? (
              <CheckCircle className="w-4 h-4 text-white" />
            ) : (
              <Clock className="w-4 h-4 text-white animate-pulse" />
            )}
          </div>
          <div className="max-w-[85%] p-3 rounded-lg rounded-bl-sm bg-purple-50 border border-purple-200 text-sm">
            <div className="flex items-center gap-2 mb-2">
              <Code className="w-4 h-4 text-purple-600" />
              <span className="font-medium text-purple-900">{toolMsg.toolName}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  toolMsg.status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {toolMsg.status === "completed" ? "Completed" : "Running"}
              </span>
            </div>
            <p className="text-slate-700 mb-2">{toolMsg.description}</p>
            {toolMsg.result && (
              <div className="mt-2 p-2 bg-white rounded border text-xs">
                <div className="font-medium text-slate-600 mb-1">Result:</div>
                <pre className="text-slate-800 whitespace-pre-wrap">
                  {typeof toolMsg.result === "object" ? JSON.stringify(toolMsg.result, null, 2) : toolMsg.result}
                </pre>
              </div>
            )}
          </div>
        </div>
      )
    }

    if (message.type === "step") {
      const stepMsg = message as StepMessage
      return (
        <div key={message.id} className="flex items-start gap-3 animate-slide-in my-6">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">{stepMsg.stepNumber}</span>
          </div>
          <div className="max-w-[85%] p-3 rounded-lg rounded-bl-sm bg-blue-50 border border-blue-200 text-sm">
            <div className="flex items-center gap-2 mb-1">
              <Settings className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Step {stepMsg.stepNumber}</span>
            </div>
            <p className="text-slate-700">{stepMsg.description}</p>
          </div>
        </div>
      )
    }

    // Regular message
    const regularMsg = message as Message
    return (
      <div
        key={message.id}
        className={`flex items-start gap-3 animate-slide-in my-4 ${
          regularMsg.role === "user" ? "justify-end" : "justify-start"
        }`}
      >
        {regularMsg.role === "assistant" && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
        )}
        <div
          className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
            regularMsg.role === "user"
              ? "bg-blue-600 text-white rounded-br-sm"
              : "bg-slate-800 text-slate-200 rounded-bl-sm"
          }`}
        >
          {regularMsg.content}
        </div>
        {regularMsg.role === "user" && (
          <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center flex-shrink-0">
            <div className="w-5 h-5 rounded-full bg-slate-500 flex items-center justify-center">
              <span className="text-xs font-medium text-white">U</span>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">TasteForge</h3>
          <p className="text-xs text-slate-400">AI Agent Builder</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {messages.map(renderMessage)}

          {(isLoading || isBuilding) && (
            <div className="flex items-start gap-3 animate-slide-in my-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-800 text-slate-200 p-3 rounded-lg rounded-bl-sm text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                  <div
                    className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-800">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Continue building your agent..."
            className="flex-1 min-h-[40px] max-h-[120px] bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none text-sm"
            rows={1}
          />
          <Button
            type="submit"
            size="sm"
            disabled={!input.trim() || isLoading || isBuilding}
            className="bg-blue-600 hover:bg-blue-700 text-white self-end"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
