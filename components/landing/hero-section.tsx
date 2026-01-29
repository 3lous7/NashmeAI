"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, MessageCircle, Zap } from "lucide-react";
import { InstagramChatPreview } from "./instagram-chat-preview";
import { useLanguage } from "@/lib/language-context";

export function HeroSection() {
  const { language, isRTL } = useLanguage();

  return (
    <section 
      className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`text-center ${isRTL ? "lg:text-right" : "lg:text-left"}`}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">
                {language === "en" ? "Powered by Advanced AI" : "مدعوم بالذكاء الاصطناعي المتقدم"}
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
              {language === "en" ? (
                <>
                  Transform Your{" "}
                  <span className="text-primary neon-text">Instagram</span>{" "}
                  Into a Revenue Machine
                </>
              ) : (
                <>
                  حوّل{" "}
                  <span className="text-primary neon-text">إنستغرامك</span>{" "}
                  إلى آلة أرباح
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p className={`text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed ${isRTL ? "mx-auto lg:mr-0 lg:ml-auto" : "mx-auto lg:mx-0"}`}>
              {language === "en" 
                ? "Deploy intelligent AI chatbots that handle appointments, orders, and sales 24/7. Built for clinics, restaurants, and online stores."
                : "انشر روبوتات ذكاء اصطناعي ذكية تتعامل مع المواعيد والطلبات والمبيعات على مدار الساعة. مصمم للعيادات والمطاعم والمتاجر الإلكترونية."
              }
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 ${isRTL ? "justify-center lg:justify-end" : "justify-center lg:justify-start"}`}>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow text-base px-8"
              >
                {language === "en" ? "Start Free Trial" : "ابدأ التجربة المجانية"}
                <ArrowRight className={`w-5 h-5 ${isRTL ? "mr-2 rotate-180" : "ml-2"}`} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-secondary text-base px-8 bg-transparent"
              >
                {language === "en" ? "Watch Demo" : "شاهد العرض"}
              </Button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border"
            >
              {[
                { value: "10K+", label: language === "en" ? "Active Bots" : "روبوت نشط" },
                { value: "50M+", label: language === "en" ? "Messages Sent" : "رسالة مُرسلة" },
                { value: "99.9%", label: language === "en" ? "Uptime" : "وقت التشغيل" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl lg:text-3xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Chat Preview */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <InstagramChatPreview />

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className={`absolute -top-4 ${isRTL ? "-right-4" : "-left-4"} glass-card rounded-xl p-4 hidden lg:flex items-center gap-3`}
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">
                  {language === "en" ? "Nashme Active" : "نشامى نشط"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {language === "en" ? "Responding in 0.3s" : "الرد خلال 0.3 ثانية"}
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
              className={`absolute -bottom-4 ${isRTL ? "-left-4" : "-right-4"} glass-card rounded-xl p-4 hidden lg:flex items-center gap-3`}
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">
                  {language === "en" ? "+234 Leads" : "+٢٣٤ عميل محتمل"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {language === "en" ? "This month" : "هذا الشهر"}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
