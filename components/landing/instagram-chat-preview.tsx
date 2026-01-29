"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Instagram, Send, Heart, MoreHorizontal, Phone, Video } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  typing?: boolean;
}

// Jordanian dialect conversation about a black hoodie
const chatFlow: Message[] = [
  { 
    id: 1, 
    text: "يعطيك العافية، عجبني الهودي الأسود، قديش سعره؟", 
    sender: "user" 
  },
  { 
    id: 2, 
    text: "هلا يا غالي، الله يعافيك! الهودي الأسود سعره 25 دينار، والخامة قطن 100% بتجنن. بدك أحجزلك حبة قبل ما يخلصوا؟", 
    sender: "bot" 
  },
  { 
    id: 3, 
    text: "تمام، بدي مقاس لارج", 
    sender: "user" 
  },
  { 
    id: 4, 
    text: "اختيار ممتاز! حجزتلك هودي أسود لارج. التوصيل مجاني لكل مناطق عمّان. أبعتلي العنوان وبوصلك اياه خلال 24 ساعة إن شاء الله!", 
    sender: "bot" 
  },
  { 
    id: 5, 
    text: "شكراً، العنوان خلدا", 
    sender: "user" 
  },
  { 
    id: 6, 
    text: "تمام يا بطل! طلبك جاهز، بوصلك على خلدا بكرا. الدفع عند الاستلام 25 دينار. شكراً لثقتك بـ Nashme! 💙", 
    sender: "bot" 
  },
];

export function InstagramChatPreview() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (currentIndex >= chatFlow.length) {
      const timeout = setTimeout(() => {
        setMessages([]);
        setCurrentIndex(0);
      }, 4000);
      return () => clearTimeout(timeout);
    }

    const message = chatFlow[currentIndex];
    
    if (message.sender === "bot") {
      setIsTyping(true);
      const typingTimeout = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [...prev, message]);
        setCurrentIndex((prev) => prev + 1);
      }, 1800);
      return () => clearTimeout(typingTimeout);
    } else {
      const timeout = setTimeout(() => {
        setMessages((prev) => [...prev, message]);
        setCurrentIndex((prev) => prev + 1);
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Phone Frame */}
      <div className="relative glass-card rounded-3xl p-2 neon-glow">
        <div className="bg-background rounded-2xl overflow-hidden">
          {/* Instagram Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <button type="button" className="text-foreground" aria-label="Back">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <Avatar className="w-8 h-8 ring-2 ring-primary/50">
                <AvatarImage src="/placeholder-store.jpg" alt="Store" />
                <AvatarFallback className="bg-primary/20 text-primary text-xs">نش</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-semibold text-foreground flex items-center gap-1">
                  nashme_store
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-xs text-muted-foreground">نشيط الآن</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-foreground" />
              <Video className="w-5 h-5 text-foreground" />
              <MoreHorizontal className="w-5 h-5 text-foreground" />
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4" dir="rtl">
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.sender === "user" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                      message.sender === "user"
                        ? "bg-secondary text-secondary-foreground rounded-br-md"
                        : "bg-primary text-primary-foreground rounded-bl-md"
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex justify-end"
                >
                  <div className="bg-primary/80 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-primary-foreground/70 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-secondary rounded-full px-4 py-2 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="...أرسل رسالة"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none text-right"
                  dir="rtl"
                  readOnly
                />
                <Heart className="w-5 h-5 text-muted-foreground" />
              </div>
              <button type="button" className="text-primary" aria-label="Send message">
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nashme Bot Badge */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 via-primary to-cyan-400 rounded-full px-4 py-1.5 flex items-center gap-2">
        <Instagram className="w-4 h-4 text-primary-foreground" />
        <span className="text-xs font-bold text-primary-foreground">Nashme Bot</span>
      </div>
    </div>
  );
}
