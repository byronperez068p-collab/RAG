import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../services/geminiService';
import { ChatMessage, MessageRole } from '../types';

const ChatInterface = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: MessageRole.MODEL,
      text: "Hello. I'm Nexus, your centralized client assistant. I'm connected to your CRM, Emails, and Documents. How can I help you today?",
      timestamp: Date.now()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Filter out the initial welcome message if it's the first and from model
      const actualHistory = messages.filter((m, i) => !(i === 0 && m.role === MessageRole.MODEL));

      const historyForApi = actualHistory.map(m => ({
        role: m.role === MessageRole.USER ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const response = await aiService.generateResponse(historyForApi, userMsg.text);

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.MODEL,
        text: response.text,
        timestamp: Date.now(),
        // Just storing the first tool name for display purposes if any used
        toolCall: response.toolCalls.length > 0 ? response.toolCalls.map(t => t.name).join(', ') : undefined
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error: any) {
      console.error("AI Error:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.MODEL,
        text: `Error: ${error.message || "I encountered an error connecting to the intelligence layer."}`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide pb-32">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-2xl rounded-2xl p-4 shadow-sm ${msg.role === MessageRole.USER
              ? 'bg-indigo-600 text-white rounded-br-none'
              : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
              }`}>
              {/* Tool Usage Indicator */}
              {msg.role === MessageRole.MODEL && msg.toolCall && (
                <div className="mb-2 flex items-center gap-1.5 text-xs text-indigo-500 font-mono bg-indigo-50 px-2 py-1 rounded w-fit">
                  <span>⚡</span> Used tools: {msg.toolCall}
                </div>
              )}

              <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6 z-10">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about a client, request a proposal, or upload context..."
            className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-4 pr-16 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none shadow-sm transition-all"
            rows={2}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="absolute right-3 top-3 bottom-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white px-4 rounded-lg transition-colors flex items-center justify-center"
          >
            <span className="font-semibold text-sm">Send</span>
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
          Nexus connects to CRM, Files & Email. AI can make mistakes.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;