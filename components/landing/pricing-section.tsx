"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Crown, Sparkles } from "lucide-react";
import type { PlanType } from "@/app/page";
import { useLanguage } from "@/lib/language-context";

interface PricingSectionProps {
  onSelectPlan: (plan: PlanType) => void;
}

const allFeatures = {
  en: [
    "Unlimited Instagram Accounts",
    "Unlimited AI Messages",
    "Advanced Analytics Dashboard",
    "Priority 24/7 Support",
    "All Bot Templates (Clinic, Restaurant, Store)",
    "Custom Workflows & Automations",
    "CRM Integration",
    "API Access",
    "White-label Option",
  ],
  ar: [
    "حسابات إنستغرام غير محدودة",
    "رسائل ذكاء اصطناعي غير محدودة",
    "لوحة تحليلات متقدمة",
    "دعم أولوية على مدار الساعة",
    "جميع قوالب الروبوتات (عيادات، مطاعم، متاجر)",
    "سير عمل وأتمتة مخصصة",
    "تكامل مع CRM",
    "وصول API",
    "خيار العلامة البيضاء",
  ],
};

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { language, isRTL } = useLanguage();
  
  const features = allFeatures[language];

  return (
    <section id="pricing" className="py-24 relative" dir={isRTL ? "rtl" : "ltr"}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              {language === "en" ? "Pricing" : "الأسعار"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {language === "en" ? "Simple, Transparent Pricing" : "تسعير بسيط وشفاف"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en" 
              ? "One plan with full access to everything. No hidden fees, no limitations."
              : "خطة واحدة مع وصول كامل لكل شيء. بدون رسوم مخفية، بدون قيود."
            }
          </p>
        </motion.div>

        {/* Single Premium Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative glass-card rounded-3xl p-8 lg:p-12 ring-2 ring-primary overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" />
            
            {/* Popular Badge */}
            <div className="absolute -top-px left-1/2 -translate-x-1/2">
              <div className="bg-primary text-primary-foreground text-sm font-bold px-6 py-2 rounded-b-xl flex items-center gap-2">
                <Crown className="w-4 h-4" />
                {language === "en" ? "Premium Plan" : "الخطة المميزة"}
              </div>
            </div>

            <div className="relative pt-6">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Left: Price & CTA */}
                <div className="text-center lg:text-start">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 mx-auto lg:mx-0">
                    <Crown className="w-8 h-8 text-primary" />
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline justify-center lg:justify-start gap-2">
                      <span className="text-5xl lg:text-6xl font-bold text-foreground">30</span>
                      <div className={`${isRTL ? "text-right" : "text-left"}`}>
                        <span className="text-xl font-semibold text-primary">JOD</span>
                        <div className="text-sm text-muted-foreground">
                          {language === "en" ? "/month" : "/شهرياً"}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mt-2">
                      {language === "en" ? "30 Jordanian Dinars" : "٣٠ دينار أردني"}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-8 max-w-sm mx-auto lg:mx-0">
                    {language === "en"
                      ? "Full access to all features. Build unlimited bots for clinics, restaurants, and stores."
                      : "وصول كامل لجميع المميزات. أنشئ روبوتات غير محدودة للعيادات والمطاعم والمتاجر."
                    }
                  </p>

                  {/* CTA Button */}
                  <Button
                    size="lg"
                    className="w-full lg:w-auto bg-primary text-primary-foreground hover:bg-primary/90 neon-glow text-lg px-12 py-6"
                    onClick={() => onSelectPlan("professional")}
                  >
                    {language === "en" ? "Get Started Now" : "ابدأ الآن"}
                  </Button>
                  
                  {/* Trust Text */}
                  <p className="text-xs text-muted-foreground mt-4">
                    {language === "en" 
                      ? "Cancel anytime. No questions asked."
                      : "إلغاء في أي وقت. بدون أسئلة."
                    }
                  </p>
                </div>

                {/* Right: Features List */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-6">
                    {language === "en" ? "Everything included:" : "كل شيء متضمن:"}
                  </h4>
                  <ul className="space-y-4">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">
            {language === "en" ? "Secure payment processing" : "معالجة دفع آمنة"}
          </p>
          <div className="flex items-center justify-center gap-8 opacity-50">
            {["Visa", "Mastercard", "CliQ", "eFAWATEERcom"].map((brand) => (
              <span key={brand} className="text-foreground font-semibold text-sm">{brand}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
