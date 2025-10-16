'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, User } from 'lucide-react'

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message when chat opens
      setTimeout(() => {
        addBotMessage("Hi! I'm the Rotaract Club assistant. I can help you learn about our club, events, membership, and more. What would you like to know?")
      }, 500)
    }
  }, [isOpen])

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    // Greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! Welcome to Rotaract Club of Nashik Airport. How can I help you today?"
    }

    // About Rotaract
    if (input.includes('what is rotaract') || input.includes('about rotaract')) {
      return "Rotaract is Rotary International's service club for young people ages 18 and older. We focus on developing leadership skills, serving our community, and building international understanding. Our club brings together passionate young professionals to make a positive impact!"
    }

    // Membership
    if (input.includes('join') || input.includes('membership') || input.includes('member')) {
      return "Great! We're always welcoming new members. To join Rotaract Club of Nashik Airport, you need to be 18 or older with a passion for service and leadership. Contact us at contact@rotaractnashikairport.org or visit our Contact page to get started!"
    }

    // Age requirements
    if (input.includes('age') || input.includes('old') || input.includes('requirement')) {
      return "Rotaract is open to anyone 18 years and older. There's no maximum age limit - we welcome young professionals of all ages who want to make a difference!"
    }

    // Events
    if (input.includes('event') || input.includes('meeting') || input.includes('activity')) {
      return "We have exciting events regularly! Our meetings are every Saturday from 6:00-8:00 PM. We organize community service projects, social events, leadership workshops, and fellowship activities. Check our Events page for upcoming activities!"
    }

    // Services
    if (input.includes('service') || input.includes('project') || input.includes('community')) {
      return "Our club focuses on various service areas including community development, education support, environmental initiatives, and health awareness. We've completed over 50 projects impacting thousands of lives in Nashik!"
    }

    // Location
    if (input.includes('where') || input.includes('location') || input.includes('address')) {
      return "We're located in the Nashik Airport area, Nashik, Maharashtra, India. Our regular meetings are held every Saturday evening. Contact us for specific venue details!"
    }

    // Contact
    if (input.includes('contact') || input.includes('email') || input.includes('phone')) {
      return "You can reach us at:\n📧 Email: contact@rotaractnashikairport.org\n📞 Phone: +91 98765 43210\n🕒 Meeting Time: Saturdays 6:00-8:00 PM\n\nFeel free to contact us anytime!"
    }

    // Leadership
    if (input.includes('leadership') || input.includes('skill') || input.includes('development')) {
      return "Rotaract is excellent for leadership development! We offer opportunities to lead projects, organize events, speak publicly, and develop professional skills. Many members have advanced their careers through Rotaract experiences!"
    }

    // Four Way Test
    if (input.includes('four way') || input.includes('test') || input.includes('ethics')) {
      return "The Four-Way Test guides all Rotarians and Rotaractors:\n1. Is it the TRUTH?\n2. Is it FAIR to all concerned?\n3. Will it build GOODWILL and better friendships?\n4. Will it be BENEFICIAL to all concerned?"
    }

    // Fees/Cost
    if (input.includes('fee') || input.includes('cost') || input.includes('expensive') || input.includes('money')) {
      return "Membership fees are very reasonable to keep our club accessible. The exact amount varies, but we keep costs minimal. The value you get through networking, skills development, and service opportunities far exceeds the investment!"
    }

    // Time commitment
    if (input.includes('time') || input.includes('busy') || input.includes('schedule') || input.includes('commitment')) {
      return "We understand everyone is busy! Our main meeting is just 2 hours on Saturday evenings. You can participate as much as your schedule allows - even occasional participation makes a difference!"
    }

    // Benefits
    if (input.includes('benefit') || input.includes('advantage') || input.includes('gain')) {
      return "Benefits of joining include: professional networking, leadership skills development, community impact, lifelong friendships, international connections, personal growth, and the satisfaction of making a real difference!"
    }

    // Fun/Social
    if (input.includes('fun') || input.includes('social') || input.includes('friends') || input.includes('fellowship')) {
      return "Absolutely! While we're serious about service, we also prioritize fellowship and fun. We organize social events, team outings, celebrations, and build lasting friendships. It's a great way to meet like-minded people!"
    }

    // Default responses for unclear input
    const defaultResponses = [
      "I'm not sure I understand. Could you ask about our membership, events, services, or how to join?",
      "That's interesting! Can you tell me more about what specific aspect of Rotaract you'd like to know about?",
      "I'd love to help! Try asking about joining our club, our events, or what Rotaract is all about.",
      "Could you rephrase that? I can help with information about membership, meetings, community service, or getting involved!"
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = inputValue.trim()
    setInputValue('')
    addUserMessage(userMessage)

    // Show typing indicator
    setIsTyping(true)

    // Simulate thinking time
    setTimeout(() => {
      setIsTyping(false)
      const response = getBotResponse(userMessage)
      addBotMessage(response)
    }, 1000 + Math.random() * 2000) // 1-3 seconds delay
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickReplies = [
    "What is Rotaract?",
    "How to join?",
    "Upcoming events",
    "Contact details"
  ]

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.3 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-40 flex flex-col border border-secondary-200"
          >
            {/* Header */}
            <div className="bg-primary-600 text-white p-4 rounded-t-lg flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold">Rotaract Assistant</h3>
                <p className="text-xs opacity-90">Always here to help!</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isBot ? 'bg-primary-100' : 'bg-secondary-100'
                    }`}>
                      {message.isBot ? 
                        <Bot className="w-3 h-3 text-primary-600" /> : 
                        <User className="w-3 h-3 text-secondary-600" />
                      }
                    </div>
                    <div className={`rounded-lg p-3 ${
                      message.isBot 
                        ? 'bg-secondary-100 text-secondary-800' 
                        : 'bg-primary-600 text-white'
                    }`}>
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-[80%]">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 bg-primary-100">
                      <Bot className="w-3 h-3 text-primary-600" />
                    </div>
                    <div className="bg-secondary-100 text-secondary-800 rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 1 && (
              <div className="p-2 border-t border-secondary-200">
                <div className="flex flex-wrap gap-1">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => {
                        addUserMessage(reply)
                        setTimeout(() => {
                          setIsTyping(true)
                          setTimeout(() => {
                            setIsTyping(false)
                            addBotMessage(getBotResponse(reply))
                          }, 1500)
                        }, 100)
                      }}
                      className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200 transition-colors duration-200"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-secondary-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-secondary-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="w-8 h-8 bg-primary-600 hover:bg-primary-700 disabled:bg-secondary-300 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}