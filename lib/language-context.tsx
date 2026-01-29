"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Language = "en" | "ar";

interface Translations {
  brand: string;
  brandAr: string;
  tagline: string;
  taglineAr: string;
  features: string;
  pricing: string;
  testimonials: string;
  affiliates: string;
  admin: string;
  getStarted: string;
  startFreeTrial: string;
  watchDemo: string;
  poweredByAI: string;
  heroTitle: string;
  heroSubtitle: string;
  activeBots: string;
  messagesSent: string;
  uptime: string;
  pricingTitle: string;
  pricingSubtitle: string;
  premiumPlan: string;
  perMonth: string;
  fullAccess: string;
  allFeatures: string[];
  chooseIndustry: string;
  industrySubtitle: string;
  clinics: string;
  restaurants: string;
  stores: string;
  paymentSuccess: string;
  settingUp: string;
}

const translations: Record<Language, Translations> = {
  en: {
    brand: "Nashme",
    brandAr: ".Ai",
    tagline: "Intelligent Instagram Chatbots for Your Business",
    taglineAr: "نشامى دوت أي آي",
    features: "Features",
    pricing: "Pricing",
    testimonials: "Testimonials",
    affiliates: "Affiliates",
    admin: "Admin",
    getStarted: "Get Started",
    startFreeTrial: "Start Free Trial",
    watchDemo: "Watch Demo",
    poweredByAI: "Powered by Advanced AI",
    heroTitle: "Transform Your Instagram Into a Revenue Machine",
    heroSubtitle: "Deploy intelligent AI chatbots that handle appointments, orders, and sales 24/7. Built for clinics, restaurants, and online stores.",
    activeBots: "Active Bots",
    messagesSent: "Messages Sent",
    uptime: "Uptime",
    pricingTitle: "Simple, Transparent Pricing",
    pricingSubtitle: "One plan with full access to everything. No hidden fees.",
    premiumPlan: "Premium Plan",
    perMonth: "/month",
    fullAccess: "Full Access to All Features",
    allFeatures: [
      "Unlimited Instagram Accounts",
      "Unlimited AI Messages",
      "Advanced Analytics Dashboard",
      "Priority 24/7 Support",
      "All Bot Templates",
      "Custom Workflows",
      "CRM Integration",
      "API Access",
      "White-label Option",
    ],
    chooseIndustry: "Choose Your Industry",
    industrySubtitle: "Select your business type to get a customized AI bot trained specifically for your industry.",
    clinics: "Medical Clinics",
    restaurants: "Restaurants",
    stores: "Insta-Stores",
    paymentSuccess: "Payment Successful!",
    settingUp: "Setting up your",
  },
  ar: {
    brand: "نشامى",
    brandAr: ".Ai",
    tagline: "روبوتات الدردشة الذكية على إنستغرام لأعمالك",
    taglineAr: "نشامى دوت أي آي",
    features: "المميزات",
    pricing: "الأسعار",
    testimonials: "آراء العملاء",
    affiliates: "الشركاء",
    admin: "الإدارة",
    getStarted: "ابدأ الآن",
    startFreeTrial: "ابدأ التجربة المجانية",
    watchDemo: "شاهد العرض",
    poweredByAI: "مدعوم بالذكاء الاصطناعي",
    heroTitle: "حوّل إنستغرامك إلى آلة أرباح",
    heroSubtitle: "انشر روبوتات ذكاء اصطناعي تتعامل مع المواعيد والطلبات والمبيعات على مدار الساعة. مصمم للعيادات والمطاعم والمتاجر.",
    activeBots: "روبوتات نشطة",
    messagesSent: "رسائل مُرسلة",
    uptime: "وقت التشغيل",
    pricingTitle: "تسعير بسيط وشفاف",
    pricingSubtitle: "خطة واحدة مع وصول كامل لكل شيء. بدون رسوم مخفية.",
    premiumPlan: "الخطة المميزة",
    perMonth: "/شهرياً",
    fullAccess: "وصول كامل لجميع المميزات",
    allFeatures: [
      "حسابات إنستغرام غير محدودة",
      "رسائل ذكاء اصطناعي غير محدودة",
      "لوحة تحليلات متقدمة",
      "دعم أولوية على مدار الساعة",
      "جميع قوالب الروبوتات",
      "سير عمل مخصصة",
      "تكامل مع CRM",
      "وصول API",
      "خيار العلامة البيضاء",
    ],
    chooseIndustry: "اختر مجالك",
    industrySubtitle: "اختر نوع عملك للحصول على روبوت ذكاء اصطناعي مُخصص ومُدرب خصيصاً لمجالك.",
    clinics: "العيادات الطبية",
    restaurants: "المطاعم",
    stores: "متاجر إنستا",
    paymentSuccess: "تم الدفع بنجاح!",
    settingUp: "جاري إعداد",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRTL: language === "ar",
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
