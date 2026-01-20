import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { useLanguage } from '../contexts/LanguageContext';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

const Chat: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language } = useLanguage();
  
  // Ref to track if we've initialized the default message to avoid double-init on strict mode
  const hasInitialized = useRef(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<GoogleGenAI | null>(null);

  // Initialize default message on mount (and language change if needed)
  useEffect(() => {
    // Only set initial message if empty
    if (messages.length === 0) {
        setMessages([
            {
                id: 'init-1',
                role: 'model',
                text: t('initialMessage'),
                timestamp: new Date()
            }
        ]);
    }
  }, [t]);

  useEffect(() => {
    // Initialize AI client
    if (process.env.API_KEY) {
      aiRef.current = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    
    // Check for initial message from Home page
    if (location.state?.initialMessage && !hasInitialized.current) {
      hasInitialized.current = true;
      handleSendMessage(location.state.initialMessage);
      // Clear state so we don't resend on reload
      window.history.replaceState({}, document.title);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !aiRef.current) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const chat = aiRef.current.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: t('systemInstruction'),
        },
        history: messages.map(m => ({
           role: m.role,
           parts: [{ text: m.text }] 
        }))
      });

      const result = await chat.sendMessageStream({ message: text });
      
      const modelMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, {
        id: modelMsgId,
        role: 'model',
        text: "",
        timestamp: new Date()
      }]);

      let fullText = "";
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
            fullText += c.text;
            setMessages(prev => prev.map(msg => 
                msg.id === modelMsgId ? { ...msg, text: fullText } : msg
            ));
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: t('chatError'),
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="h-screen flex flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-[#1a2632] border-b border-slate-200 dark:border-slate-800 shrink-0 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold leading-tight tracking-tight">{t('salesAssistant')}</h1>
            <span className="text-xs text-primary font-medium">{t('onlineExpert')}</span>
          </div>
        </div>
        <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-primary">
          <span className="material-symbols-outlined">add_comment</span>
        </button>
      </header>

      {/* Chat Stream Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-32 scroll-smooth">
        {/* Timestamp */}
        <div className="flex justify-center">
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/50 px-3 py-1 rounded-full">{t('today')}, {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 w-full ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
             {/* Avatar */}
             <div className="shrink-0 mt-1">
                {msg.role === 'model' ? (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">smart_toy</span>
                    </div>
                ) : (
                    <div 
                        className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 bg-cover bg-center shrink-0 border-2 border-white dark:border-[#1a2632]" 
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVd6SPk6zhIW1LFhzSoVCUsz_S4HKeXwC2-5VNW1DHv1asLuLLRGXaUx3we_5kr3dcE9_icfy_ecl_YSGnZMCkXAhUarW9qqHmQxcfXou2JO7zFYhBZ8Q05fYLKtHkldxBbkPIvF0ey8NN2gxk6ogETBNjnbkCop1D8WpdF_ET2bKFcgjFqxwFnsz5SIyXQyKCt1kPj_3eiMRVRi5bGGYxHhX4j_oljfXNO8HgAqgPGYE0Scqu-hI06snOKL_od_SJvQ4HJw6qu05l')" }}
                    ></div>
                )}
             </div>

             {/* Message Bubble */}
             <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-3 rounded-2xl shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-none'
                }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
                {msg.role === 'user' && (
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 pr-1">{msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                )}
             </div>
          </div>
        ))}
        
        {isLoading && (
            <div className="flex gap-3 w-full">
                <div className="shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">smart_toy</span>
                    </div>
                </div>
                <div className="bg-white dark:bg-[#1a2632] p-3 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800 flex items-center gap-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                </div>
            </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Floating Escalate Button */}
      <div className="absolute bottom-24 right-4 z-20">
        <button 
          onClick={() => navigate('/support')}
          className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">support_agent</span>
          <span className="text-sm font-bold">{t('escalateButton')}</span>
        </button>
      </div>

      {/* Input Area */}
      <footer className="bg-white dark:bg-[#1a2632] p-4 border-t border-slate-200 dark:border-slate-800 shrink-0 sticky bottom-0 z-30 safe-area-bottom">
        <form onSubmit={onFormSubmit} className="flex items-end gap-2">
          <button type="button" className="p-3 text-slate-400 hover:text-primary transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0">
            <span className="material-symbols-outlined">add_circle</span>
          </button>
          <div className="flex-1 bg-slate-100 dark:bg-slate-900 rounded-2xl flex items-center gap-2 px-4 py-2 min-h-[48px] border border-transparent focus-within:border-primary/50 transition-colors">
            <input 
              className="w-full bg-transparent border-none text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-0 p-0 text-base outline-none" 
              placeholder={t('inputPlaceholder')}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
            />
            <button type="button" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
              <span className="material-symbols-outlined">mic</span>
            </button>
          </div>
          <button 
            type="submit" 
            disabled={!inputText.trim() || isLoading}
            className={`p-3 rounded-full shadow-md flex items-center justify-center shrink-0 transition-all ${!inputText.trim() || isLoading ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed' : 'bg-primary text-white hover:bg-blue-600 active:scale-95'}`}
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default Chat;