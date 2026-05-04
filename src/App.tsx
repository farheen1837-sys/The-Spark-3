/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, User, Bot, Zap, Plus, Settings2, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { chatWithSpark, Message } from './services/gemini';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I am **The Spark**. I'm here to ignite your ideas and light up your day! What can we create together?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithSpark([...messages, userMessage]);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "My apologies, my connection flickered. Let me try to reignite that thought. Could you repeat?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'model', content: "Refreshed and ready! Let's find some new sparks. What's on your mind?" }]);
  };

  return (
    <div className="min-h-screen bg-[#08080c] text-slate-100 font-sans selection:bg-orange-500/30 overflow-hidden flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-800 bg-[#0a0a10] p-4 gap-4">
        <div className="flex items-center gap-3 px-2 py-4">
          <div className="relative">
            <Zap className="w-6 h-6 text-orange-500 fill-orange-500 animate-pulse" />
            <div className="absolute inset-0 bg-orange-500 blur-md opacity-50 rounded-full animate-pulse"></div>
          </div>
          <span className="font-bold text-xl tracking-tight text-white">THE SPARK</span>
        </div>

        <button 
          onClick={clearChat}
          className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-all border border-slate-700/50 hover:border-orange-500/30 text-slate-300 text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          New Conversation
        </button>

        <div className="mt-auto space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white transition-colors text-sm">
            <Settings2 className="w-4 h-4" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative h-screen">
        {/* Background Spark Atmosphere */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-orange-600/5 blur-[100px] rounded-full" />
        </div>

        {/* Header */}
        <header className="flex md:hidden items-center justify-between p-4 border-b border-slate-800 bg-[#08080c]/80 backdrop-blur-xl z-10">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="font-bold tracking-tight">THE SPARK</span>
          </div>
          <button onClick={clearChat} className="p-2 text-slate-400 hover:text-white">
            <Trash2 className="w-5 h-5" />
          </button>
        </header>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scroll-smooth custom-scrollbar"
        >
          <div className="max-w-3xl mx-auto space-y-8 pb-12">
            <AnimatePresence mode='popLayout'>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`flex gap-4 ${msg.role === 'model' ? 'justify-start' : 'justify-end'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 border border-orange-500/30">
                      <Sparkles className="w-4 h-4 text-orange-400 fill-orange-400/20" />
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 md:p-5 ${
                    msg.role === 'model' 
                      ? 'bg-slate-900/50 border border-slate-800 text-slate-200' 
                      : 'bg-orange-600 text-white shadow-lg shadow-orange-900/20'
                  }`}>
                    <div className="prose prose-invert prose-orange max-w-none prose-sm md:prose-base leading-relaxed">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                      <User className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 items-center"
              >
                <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0 border border-orange-500/20">
                  <Bot className="w-4 h-4 text-orange-400 animate-bounce" />
                </div>
                <div className="flex gap-1.5 px-4 py-3 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 md:p-8 pt-0 z-10">
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-orange-400 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
            <div className="relative flex items-center bg-[#101018] border border-slate-800 group-focus-within:border-orange-500/50 rounded-2xl overflow-hidden transition-all shadow-2xl">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask The Spark to light an idea..."
                className="flex-1 bg-transparent px-5 py-4 text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="mr-2 p-3 bg-orange-500 hover:bg-orange-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 rounded-xl transition-all flex items-center justify-center active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p className="text-center text-[10px] text-slate-600 mt-4 tracking-wide uppercase">
            Fuelled by Gemini • The Spark AI v1.0
          </p>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
        .prose p { margin-bottom: 0.5rem; }
        .prose p:last-child { margin-bottom: 0; }
        .prose strong { color: #f97316; }
      `}} />
    </div>
  );
}
