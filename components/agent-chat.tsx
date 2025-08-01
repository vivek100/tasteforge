"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, MapPin, Calendar, Star, Heart, Utensils, Camera } from "lucide-react"
import type { Message } from "@/types"

// Mock travel flows data
const travelFlows = {
  paris: {
    trigger: ["paris", "culture", "art", "france", "cultural"],
    tasteInsights: ["modern art", "fine dining", "romantic views", "historic architecture"],
    itinerary: [
      {
        day: 1,
        title: "Artistic Arrival",
        activities: ["Louvre Museum visit", "Seine river walk", "Café culture experience"],
        location: "Paris, France",
        highlights: ["Mona Lisa viewing", "Local bistro lunch", "Sunset at Pont Neuf"],
      },
      {
        day: 2,
        title: "Montmartre Magic",
        activities: ["Sacré-Cœur visit", "Artist studios tour", "Wine tasting"],
        location: "Montmartre, Paris",
        highlights: ["Street art discovery", "Local wine bar", "City panorama"],
      },
      {
        day: 3,
        title: "Cultural Farewell",
        activities: ["Musée d'Orsay", "Latin Quarter stroll", "Farewell dinner"],
        location: "Left Bank, Paris",
        highlights: ["Impressionist art", "Bookshop browsing", "Michelin dining"],
      },
    ],
  },
  italy: {
    trigger: ["italy", "beach", "coast", "mediterranean", "amalfi"],
    tasteInsights: ["coastal beauty", "italian cuisine", "historic towns", "mediterranean lifestyle"],
    itinerary: [
      {
        day: 1,
        title: "Coastal Arrival",
        activities: ["Positano exploration", "Beach relaxation", "Seafood dinner"],
        location: "Amalfi Coast, Italy",
        highlights: ["Cliffside views", "Limoncello tasting", "Sunset dining"],
      },
      {
        day: 2,
        title: "Historic Charm",
        activities: ["Amalfi Cathedral", "Ravello gardens", "Cooking class"],
        location: "Ravello, Italy",
        highlights: ["Ancient architecture", "Villa Cimbrone", "Pasta making"],
      },
      {
        day: 3,
        title: "Island Adventure",
        activities: ["Capri boat trip", "Blue Grotto visit", "Shopping in Anacapri"],
        location: "Capri, Italy",
        highlights: ["Natural wonder", "Luxury boutiques", "Island cuisine"],
      },
    ],
  },
  japan: {
    trigger: ["japan", "adventure", "tokyo", "culture", "temples"],
    tasteInsights: ["traditional culture", "modern innovation", "culinary excellence", "natural beauty"],
    itinerary: [
      {
        day: 1,
        title: "Tokyo Discovery",
        activities: ["Shibuya crossing", "Meiji Shrine visit", "Ramen tour"],
        location: "Tokyo, Japan",
        highlights: ["Urban energy", "Sacred spaces", "Authentic flavors"],
      },
      {
        day: 2,
        title: "Cultural Immersion",
        activities: ["Tea ceremony", "Senso-ji Temple", "Kabuki performance"],
        location: "Asakusa, Tokyo",
        highlights: ["Traditional arts", "Ancient temple", "Cultural show"],
      },
      {
        day: 3,
        title: "Modern Marvels",
        activities: ["TeamLab Borderless", "Tsukiji Market", "Robot Restaurant"],
        location: "Odaiba & Ginza, Tokyo",
        highlights: ["Digital art", "Fresh sushi", "Futuristic entertainment"],
      },
    ],
  },
  thailand: {
    trigger: ["thailand", "food", "bangkok", "street food", "culinary"],
    tasteInsights: ["street food culture", "spicy flavors", "tropical ingredients", "market experiences"],
    itinerary: [
      {
        day: 1,
        title: "Bangkok Food Safari",
        activities: ["Chatuchak Market", "Street food tour", "Cooking class"],
        location: "Bangkok, Thailand",
        highlights: ["Local markets", "Pad Thai mastery", "Spice education"],
      },
      {
        day: 2,
        title: "Temple & Taste",
        activities: ["Wat Pho temple", "Floating market", "Thai massage"],
        location: "Old Bangkok, Thailand",
        highlights: ["Golden Buddha", "Boat noodles", "Traditional healing"],
      },
      {
        day: 3,
        title: "Culinary Finale",
        activities: ["Michelin street stalls", "Rooftop dining", "Night market"],
        location: "Sukhumvit, Bangkok",
        highlights: ["Award-winning vendors", "City skyline", "Late-night eats"],
      },
    ],
  },
}

// Mock UI component renderer
const renderTravelComponent = (type: string, props: any) => {
  switch (type) {
    case "itinerary":
      return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 my-3">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Your Personalized Itinerary</h3>
          </div>
          <div className="space-y-3">
            {props.days.map((day: any, index: number) => (
              <div key={index} className="bg-white rounded-lg p-3 border border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-blue-800">
                    Day {day.day}: {day.title}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{day.location}</p>
                <div className="space-y-1">
                  {day.activities.map((activity: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span>{activity}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-blue-100">
                  <p className="text-xs text-blue-600 font-medium">Highlights:</p>
                  <p className="text-xs text-gray-600">{day.highlights.join(" • ")}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Heart className="w-4 h-4 mr-1" />
              Book This Trip
            </Button>
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-600 bg-transparent">
              Modify Itinerary
            </Button>
          </div>
        </div>
      )

    case "taste_insights":
      return (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200 my-3">
          <div className="flex items-center gap-2 mb-3">
            <Camera className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">Your Taste Profile</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {props.insights.map((insight: string, index: number) => (
              <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                {insight}
              </span>
            ))}
          </div>
          <p className="text-sm text-purple-600 mt-2">
            Based on your preferences, I've curated experiences that match your taste for {props.insights[0]} and{" "}
            {props.insights[1]}.
          </p>
        </div>
      )

    case "booking_confirmation":
      return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200 my-3">
          <div className="flex items-center gap-2 mb-3">
            <Utensils className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-900">Booking Confirmed!</h3>
          </div>
          <p className="text-sm text-green-700 mb-2">
            Your {props.destination} adventure has been booked successfully!
          </p>
          <div className="bg-white rounded-lg p-3 border border-green-100">
            <p className="text-sm">
              <strong>Trip:</strong> {props.tripName}
            </p>
            <p className="text-sm">
              <strong>Duration:</strong> {props.duration} days
            </p>
            <p className="text-sm">
              <strong>Confirmation:</strong> #{props.confirmationId}
            </p>
          </div>
          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white mt-3">
            View Full Details
          </Button>
        </div>
      )

    default:
      return null
  }
}

export function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "🌍 Hello! I'm your AI Travel Agent, powered by taste-based insights. I create personalized itineraries based on your preferences and cultural interests. Whether you're dreaming of art in Paris, beaches in Italy, adventures in Japan, or food tours in Thailand - I'll craft the perfect journey for you! Where would you like to explore?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const detectTravelFlow = (input: string): string | null => {
    const lowerInput = input.toLowerCase()

    for (const [flowKey, flow] of Object.entries(travelFlows)) {
      if (flow.trigger.some((trigger) => lowerInput.includes(trigger))) {
        return flowKey
      }
    }
    return null
  }

  const generateTravelResponse = async (input: string, flowKey: string) => {
    const flow = travelFlows[flowKey as keyof typeof travelFlows]

    // Step 1: Acknowledge request and show taste insights
    const tasteResponse: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: `Perfect! I can see you're interested in ${
        flowKey === "paris"
          ? "a cultural experience in Paris"
          : flowKey === "italy"
            ? "a beautiful coastal getaway in Italy"
            : flowKey === "japan"
              ? "an adventure-filled trip to Japan"
              : "a culinary journey through Thailand"
      }. Let me analyze your taste preferences first...`,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, tasteResponse])
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Step 2: Show taste insights component
    const tasteInsightsMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "taste_insights_component",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, tasteInsightsMessage])
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Step 3: Generate and show itinerary
    const itineraryResponse: Message = {
      id: (Date.now() + 2).toString(),
      role: "assistant",
      content: `Based on your taste profile, I've created a personalized ${flow.itinerary.length}-day itinerary that perfectly matches your interests. Here's what I've planned for you:`,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, itineraryResponse])
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Step 4: Show itinerary component
    const itineraryMessage: Message = {
      id: (Date.now() + 3).toString(),
      role: "assistant",
      content: "itinerary_component",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, itineraryMessage])
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Step 5: Final message with booking option
    const finalMessage: Message = {
      id: (Date.now() + 4).toString(),
      role: "assistant",
      content: `This itinerary is tailored specifically to your taste for ${flow.tasteInsights.slice(0, 2).join(" and ")}. Each day builds on your interests while introducing new cultural experiences. Would you like to book this trip or would you prefer any modifications?`,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, finalMessage])
  }

  const handleBookingFlow = async () => {
    const bookingMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: "Excellent choice! Let me process your booking...",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, bookingMessage])
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const confirmationMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "booking_confirmation_component",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, confirmationMessage])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = input.trim()
    setInput("")
    setIsLoading(true)

    try {
      // Check for booking request
      if (userInput.toLowerCase().includes("book") || userInput.toLowerCase().includes("yes")) {
        await handleBookingFlow()
        setIsLoading(false)
        return
      }

      // Detect travel flow
      const flowKey = detectTravelFlow(userInput)

      if (flowKey) {
        await generateTravelResponse(userInput, flowKey)
      } else {
        // General travel agent response
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const responses = [
          "I'd love to help you plan your perfect trip! Could you tell me more about your destination preferences? I specialize in cultural experiences, beach getaways, adventure trips, and culinary journeys.",
          "That sounds interesting! To create the best itinerary for you, I'll need to understand your travel style better. Are you more drawn to cultural experiences, relaxation, adventure, or culinary exploration?",
          "Great question! Based on your interests, I can suggest several amazing destinations. What type of experiences are you most excited about - art and culture, beaches and relaxation, outdoor adventures, or food and local cuisine?",
          "I can definitely help with that! My specialty is creating taste-based travel recommendations. Tell me about your ideal vacation vibe and I'll craft something perfect for you.",
        ]

        const response = responses[Math.floor(Math.random() * responses.length)]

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
      console.error("Error getting travel agent response:", error)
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

  const renderMessage = (message: Message) => {
    // Handle special component messages
    if (message.content === "taste_insights_component") {
      const lastUserMessage = messages.filter((m) => m.role === "user").slice(-1)[0]
      const flowKey = detectTravelFlow(lastUserMessage?.content || "")
      const flow = flowKey ? travelFlows[flowKey as keyof typeof travelFlows] : null

      return (
        <div key={message.id} className="flex items-start gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div className="max-w-[85%]">
            {flow && renderTravelComponent("taste_insights", { insights: flow.tasteInsights })}
          </div>
        </div>
      )
    }

    if (message.content === "itinerary_component") {
      const lastUserMessage = messages.filter((m) => m.role === "user").slice(-1)[0]
      const flowKey = detectTravelFlow(lastUserMessage?.content || "")
      const flow = flowKey ? travelFlows[flowKey as keyof typeof travelFlows] : null

      return (
        <div key={message.id} className="flex items-start gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div className="max-w-[85%]">{flow && renderTravelComponent("itinerary", { days: flow.itinerary })}</div>
        </div>
      )
    }

    if (message.content === "booking_confirmation_component") {
      return (
        <div key={message.id} className="flex items-start gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div className="max-w-[85%]">
            {renderTravelComponent("booking_confirmation", {
              destination: "Your Dream Destination",
              tripName: "Personalized Cultural Journey",
              duration: 3,
              confirmationId: "TRV" + Math.random().toString(36).substr(2, 9).toUpperCase(),
            })}
          </div>
        </div>
      )
    }

    // Regular message rendering
    return (
      <div
        key={message.id}
        className={`flex items-start gap-3 animate-slide-in ${
          message.role === "user" ? "justify-end" : "justify-start"
        }`}
      >
        {message.role === "assistant" && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-white" />
          </div>
        )}
        <div
          className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
            message.role === "user"
              ? "bg-blue-600 text-white rounded-br-sm"
              : "bg-white text-slate-800 rounded-bl-sm border border-slate-200"
          }`}
        >
          {message.content}
        </div>
        {message.role === "user" && (
          <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0">
            <div className="w-5 h-5 rounded-full bg-slate-400 flex items-center justify-center">
              <span className="text-xs font-medium text-white">U</span>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-white flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">AI Travel Agent</h3>
            <p className="text-xs text-slate-500">Taste-based travel planning with generative UI</p>
          </div>
        </div>
      </div>

      {/* Messages - scrollable area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.map(renderMessage)}

        {isLoading && (
          <div className="flex items-start gap-3 animate-slide-in">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white text-slate-800 p-3 rounded-lg rounded-bl-sm text-sm border border-slate-200">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input - fixed at bottom */}
      <div className="p-4 border-t border-slate-200 bg-white flex-shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about your dream destination..."
            className="flex-1 min-h-[40px] max-h-[120px] bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-500 resize-none text-sm"
            rows={1}
          />
          <Button
            type="submit"
            size="sm"
            disabled={!input.trim() || isLoading}
            className="bg-purple-600 hover:bg-purple-700 text-white self-end"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
