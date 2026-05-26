"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Compass, User, Cpu } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Celestial greetings! I am AURA, the intelligent guide of FORAGE. How may I assist you in navigating our digital masterpieces today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickReplies = [
    { label: "View Showcase Items", prompt: "Show me the featured showcase items." },
    { label: "Estimated Build Cost", prompt: "How do you calculate development costs?" },
    { label: "Check Work in Progress", prompt: "What are you currently coding?" },
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { sender: "user", text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate Bot response
    setTimeout(() => {
      let botResponse = "That is a fascinating query! We build highly interactive systems combining Next.js, Framer Motion, and Tailwind CSS. Would you like to schedule a custom consultation?";
      
      const lower = text.toLowerCase();
      if (lower.includes("showcase") || lower.includes("items")) {
        botResponse = "Under our Showcase, we have developed Aether Engine (SaaS), NovaCore UI (Design Pack), and premium domain assets like helios.ai. They combine HSL color theory and high-performance scroll triggers!";
      } else if (lower.includes("cost") || lower.includes("price") || lower.includes("calculate")) {
        botResponse = "We have an interactive pricing estimator further down this page! It calculates real-time budgets based on screen volume, luxury animation standards, and extra modules.";
      } else if (lower.includes("work") || lower.includes("progress") || lower.includes("coding")) {
        botResponse = "Currently, we are coding the Helios Cognition Engine V2 (Dev Stage) and aligning vectors for the Nova Pack UI models. Check the WIP logs section to view live Git commits!";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse, timestamp: new Date() }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-secondary text-white shadow-[0_0_20px_rgba(0,245,255,0.4)] hover:scale-110 transition-transform duration-300 group"
          aria-label={isOpen ? "Close AURA chatbot" : "Open AURA chatbot"}
        >
          <div className="absolute inset-0.5 rounded-full bg-[#020205] flex items-center justify-center transition-all group-hover:bg-[#020205]/40" />
          {isOpen ? (
            <X className="w-5 h-5 text-primary group-hover:text-white transition-colors relative z-10" />
          ) : (
            <MessageSquare className="w-5 h-5 text-primary group-hover:text-white transition-colors relative z-10" />
          )}
          <Sparkles className="w-3.5 h-3.5 text-secondary absolute top-1 right-1 animate-pulse z-10" />
        </button>
      </div>

      {/* Expanded Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] rounded-3xl border border-white/10 glass-premium z-50 overflow-hidden flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/5 bg-gradient-to-r from-primary/5 to-secondary/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                  <Cpu className="w-4 h-4 text-primary animate-pulse" />
                </div>
                <div>
                  <span className="text-sm font-bold text-white block leading-none">AURA GUIDE</span>
                  <span className="text-[9px] text-slate-500 font-light tracking-widest uppercase">Celestial Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
                aria-label="Close AURA chatbot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Log */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {messages.map((msg, index) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isBot ? "self-start" : "self-end flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                        isBot ? "bg-white/5 border border-white/10 text-primary" : "bg-primary text-[#020205]"
                      }`}
                    >
                      {isBot ? <Cpu className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <div
                      className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                        isBot
                          ? "bg-slate-900/40 border border-white/5 text-slate-200"
                          : "bg-gradient-to-r from-primary to-secondary text-white font-bold"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start gap-2.5 max-w-[85%] self-start">
                  <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary text-[10px]">
                    <Cpu className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-3.5 text-xs text-slate-500 font-light flex items-center gap-1">
                    <span>AURA is foraging thoughts</span>
                    <span className="animate-pulse">...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick action chips */}
            {messages.length === 1 && (
              <div className="px-5 py-2 flex flex-col gap-2 z-10">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block">
                  Quick Inquiries:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((qr) => (
                    <button
                      key={qr.label}
                      onClick={() => handleSendMessage(qr.prompt)}
                      className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-[10px] text-slate-300 hover:text-white transition-all text-left"
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-4 border-t border-white/5 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask AURA something celestial..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-white text-[#020205] hover:bg-slate-200 transition-colors flex items-center justify-center"
                aria-label="Send message to AURA"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
