import { useState, useRef, useEffect } from 'react';
import { Send, AlertTriangle, Bot, User } from 'lucide-react';
import { ChatMessage } from '../types';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Google Gemini API using the key from your .env file
const apiKey = import.meta.env.VITE_AI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export default function HealthAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: '1',
    role: 'assistant',
    content: "Hello! I'm your AI Health Assistant. You can ask me general health and wellness questions. How can I help you today?"
  }]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('English');
  const [isTyping, setIsTyping] = useState(false);
  
  // Auto-scroll to bottom of chat
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // Add user's message to the UI
    const newUserMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, newUserMsg]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      if (!genAI) throw new Error("API Key is missing or invalid");

      // Choose the Gemini model
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      // Create a system prompt to guide the AI's behavior
      const prompt = `
        You are a helpful, empathetic health and wellness assistant chatbot for an app called Emoticare.
        The user wants you to speak in ${language}. Please reply in ${language}.
        
        CRITICAL RULES:
        - You provide general wellness, stress management, and lifestyle advice.
        - You are NOT a doctor. You cannot diagnose conditions or prescribe medications.
        - If the user describes severe symptoms or a medical emergency, strongly advise them to seek professional medical help immediately.
        - Keep your responses relatively concise and conversational.
        
        User's message: "${currentInput}"
      `;

      // Call the API
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Add the AI's response to the UI
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: text
      };
      setMessages(prev => [...prev, aiResponse]);

    } catch (error) {
      console.error("Real AI failed, using Mock AI fallback:", error);
      
      // FALLBACK: A natural, empathetic response for testing the UI
      setTimeout(() => {
        const mockResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I hear you. You mentioned "${currentInput}". \n\nI'm currently running in a limited offline mode while my main servers are being set up, so I can't give a deeply personalized answer right now. However, your well-being is important. If you are feeling overwhelmed, taking a few deep breaths or writing your thoughts down in the Daily Journal can be a great first step. \n\nHow else are you feeling today?`
        };
        setMessages(prev => [...prev, mockResponse]);
        setIsTyping(false);
      }, 1500); 
      
      return; 
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col h-[600px] bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center">
          <Bot className="w-6 h-6 mr-2" />
          <h2 className="font-bold text-lg">AI Health Assistant</h2>
        </div>
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-blue-700 text-white text-sm border-none rounded-lg p-1 outline-none cursor-pointer"
        >
          <option value="English">English</option>
          <option value="Spanish">Español</option>
          <option value="French">Français</option>
          <option value="Hindi">हिंदी</option>
          <option value="Tamil">தமிழ்</option>
        </select>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 p-3 flex items-start border-b border-yellow-200">
        <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-yellow-800">
          <strong>Disclaimer:</strong> This chatbot provides general health information and is <strong>not</strong> a medical diagnosis. Always consult a qualified healthcare provider for medical advice.
        </p>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] p-3 rounded-2xl flex gap-3 ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'}`}>
              {msg.role === 'assistant' ? (
                <Bot className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              ) : (
                <User className="w-5 h-5 text-blue-200 mt-1 flex-shrink-0" />
              )}
              {/* Using whitespace-pre-wrap to respect line breaks from the AI */}
              <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a health-related question..."
            className="flex-1 p-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}