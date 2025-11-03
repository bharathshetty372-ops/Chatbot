import React, { useState, useEffect, useRef, useCallback } from 'react';
import { type Chat } from "@google/genai";
import { type Message } from '../types';
import { startChat } from '../services/geminiService';

interface ChatbotProps {
  onClose: () => void;
  isVisible: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, isVisible }) => {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const suggestions = [
    "Tell me about Dr. Rajkumar's first film.",
    "What are his most famous songs?",
    "Did he win any national awards?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const initializeChat = useCallback(async () => {
    try {
      setIsLoading(true);
      setShowSuggestions(false);
      const session = startChat();
      setChatSession(session);
      
      const welcomeStream = await session.sendMessageStream({ message: "Hello" });
      
      let welcomeText = "";
      const modelMessageId = Date.now().toString();

      setMessages([{
        id: modelMessageId,
        role: 'model',
        text: '...',
      }]);

      for await (const chunk of welcomeStream) {
        welcomeText += chunk.text;
        setMessages(prev => prev.map(m => m.id === modelMessageId ? { ...m, text: welcomeText } : m));
      }
      setShowSuggestions(true);
    } catch (error) {
      console.error("Failed to initialize chat:", error);
      setMessages([{
        id: 'error-init',
        role: 'model',
        text: "Sorry, I couldn't connect to the AI. Please check your API key and refresh."
      }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading || !chatSession) return;
    
    setShowSuggestions(false);
    const userMessage: Message = { id: Date.now().toString(), role: 'user', text: messageText };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const stream = await chatSession.sendMessageStream({ message: messageText });
      
      let responseText = "";
      const modelMessageId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, {
        id: modelMessageId,
        role: 'model',
        text: '',
      }]);

      for await (const chunk of stream) {
        responseText += chunk.text;
        setMessages(prev => prev.map(m => 
          m.id === modelMessageId ? { ...m, text: responseText } : m
        ));
      }

    } catch (error) {
      console.error("Failed to send message:", error);
      setMessages(prev => [...prev, {
        id: 'error-send',
        role: 'model',
        text: "Sorry, something went wrong. Please try again."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(userInput);
  };
  
  const BotAvatar = () => (
    <div className={`flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-sm ${isLoading ? 'animate-pulse' : ''}`}>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h1a1 1 0 011 1v3.5a1.5 1.5 0 01-3 0V9a1 1 0 00-1-1h-1a1 1 0 01-1-1V3.5zM3 11.5a1.5 1.5 0 013 0V12a1 1 0 001 1h1a1 1 0 011 1v3.5a1.5 1.5 0 01-3 0V17a1 1 0 00-1-1H4a1 1 0 01-1-1v-3.5z"/></svg>
    </div>
  );

  return (
    <div className={`fixed bottom-6 right-6 lg:bottom-8 lg:right-8 w-[calc(100%-3rem)] max-w-lg h-[70vh] max-h-[600px] bg-gray-800 rounded-2xl shadow-2xl flex flex-col z-50 origin-bottom-right ${isVisible ? 'animate-slide-in-up' : 'animate-slide-out-down'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-700 flex-shrink-0 bg-gradient-to-r from-gray-800 via-gray-900 to-black rounded-t-xl">
        <div className="flex items-center gap-3">
          <BotAvatar/>
          <h3 className="text-xl font-bold text-white">Kannada CineGuru</h3>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close chat">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
             {msg.role === 'model' && <BotAvatar />}
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-amber-500 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
              <p className="whitespace-pre-wrap">{msg.text || '...'}</p>
            </div>
          </div>
        ))}
        {showSuggestions && (
           <div className="flex flex-col items-start gap-2 pt-2 animate-fade-in-up pl-10" style={{ animationDelay: '200ms' }}>
              <p className="text-sm text-gray-400">Or try one of these:</p>
              {suggestions.map((q) => (
                  <button key={q} onClick={() => sendMessage(q)} className="px-3 py-1.5 bg-gray-700 text-amber-200 rounded-full text-sm hover:bg-gray-600 transition-colors">
                      {q}
                  </button>
              ))}
           </div>
        )}
        {isLoading && messages[messages.length - 1]?.role === 'user' && (
           <div className="flex items-end gap-2 justify-start animate-fade-in-up">
             <BotAvatar />
             <div className="px-4 py-2 rounded-2xl rounded-bl-none bg-gray-700">
                <div className="flex items-center space-x-1">
                    <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce"></span>
                </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700 flex-shrink-0">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask about Dr. Rajkumar..."
            className="flex-1 px-4 py-2 bg-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-amber-500 text-white p-3 rounded-full hover:bg-amber-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;