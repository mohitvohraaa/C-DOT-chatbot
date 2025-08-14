'use client'

import React, { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Minimize2, Send } from 'lucide-react'
import axios from 'axios'
import './App.css'

export default function LandingPage() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const newUserMessage = { role: 'user', text: input }
    setMessages(prev => [...prev, newUserMessage])
    setIsLoading(true)

    try {
      const payload = {
        question: input,
        model: 'llama-3.1-8b-instant',
      }

      if (sessionId) {
        payload.session_id = sessionId
      }

      const response = await axios.post('http://localhost:8000/chat', payload)
      
      const newBotMessage = { role: 'bot', text: response.data.answer }
      setMessages(prev => [...prev, newBotMessage])
      setInput('')

      if (!sessionId && response.data.session_id) {
        setSessionId(response.data.session_id)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage = { 
        role: 'bot', 
        text: 'Sorry, I encountered an error. Please try again.' 
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const openChat = () => {
    setIsChatOpen(true)
    setIsMinimized(false)
  }

  const closeChat = () => {
    setIsChatOpen(false)
    setIsMinimized(false)
  }

  const minimizeChat = () => {
    setIsMinimized(true)
  }

  const restoreChat = () => {
    setIsMinimized(false)
  }

  return (
    <div className="landing-container">
      {/* Landing Page Content */}
      <div className="content-wrapper">
        <div className="hero-section">
          <h1 className="hero-title">
            National Emblem
            दूरसंचार विभाग

            DEPARTMENT OF TELECOMMUNICATIONS


          </h1>
          <p className="hero-description">
          BLOCK YOUR LOST / STOLEN MOBILE HANDSET<br/>
          KNOW MOBILE CONNECTIONS IN YOUR NAME<br/>
          
          CHAKSHU - REPORT SUSPECTED FRAUD COMMUNICATION<br/>
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <h3 className="feature-title">Instant Support</h3>
              <p className="feature-description">Citizen Centric Services</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">24/7 Availability</h3>
              <p className="feature-description">Our chat system is available around the clock to assist you whenever you need help.</p>
            </div>
            <div className="feature-card">
              <h3 className="feature-title">Smart Conversations</h3>
              <p className="feature-description">Engage in meaningful conversations with our advanced language model technology.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      {!isChatOpen && (
        <button
          onClick={openChat}
          className="chat-button"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Window Overlay */}
      {isChatOpen && (
        <div className="chat-overlay">
          {/* Backdrop */}
          <div 
            className="chat-backdrop"
            onClick={closeChat}
          />
          
          {/* Chat Window */}
          <div className={`chat-window ${isMinimized ? 'minimized' : ''}`}>
            {/* Chat Header */}
            <div className="chat-header">
              <h3 className="chat-title">Chat Assistant</h3>
              <div className="header-buttons">
                <button
                  onClick={isMinimized ? restoreChat : minimizeChat}
                  className="header-button"
                  aria-label={isMinimized ? "Restore chat" : "Minimize chat"}
                >
                  <Minimize2 size={16} />
                </button>
                <button
                  onClick={closeChat}
                  className="header-button"
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Chat Messages */}
                <div className="messages-container">
                  {messages.length === 0 && (
                    <div className="empty-chat">
                      <MessageCircle className="empty-chat-icon" size={48} />
                      <p>Start a conversation!</p>
                    </div>
                  )}
                  
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`message-row ${msg.role}`}
                    >
                      <div className={`message-bubble ${msg.role}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="message-row bot">
                      <div className="message-bubble bot">
                        <div className="loading-dots">
                          <div className="loading-dot"></div>
                          <div className="loading-dot"></div>
                          <div className="loading-dot"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input */}
                <div className="chat-input-container">
                  <div className="input-row">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="chat-input"
                      disabled={isLoading}
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!input.trim() || isLoading}
                      className="send-button"
                      aria-label="Send message"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
