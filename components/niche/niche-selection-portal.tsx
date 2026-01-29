"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  UtensilsCrossed,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Calendar,
  FileText,
  Users,
  Utensils,
  ClipboardList,
  Receipt,
  Package,
  CreditCard,
  BarChart3,
  Check,
} from "lucide-react";
import type { NicheType, PlanType } from "@/app/page";
import { useState } from "react";
import { useLanguage } from "@/lib/language-context";

interface NicheSelectionPortalProps {
  selectedPlan: PlanType;
  onSelectNiche: (niche: NicheType) => void;
  onBack: () => void;
}

const nichesEn = [
  {
    id: "clinic" as NicheType,
    name: "Medical Clinics",
    description:
      "Perfect for dental clinics, medical practices, and healthcare providers",
    features: [
      { icon: Calendar, text: "Appointment Booking" },
      { icon: FileText, text: "Patient History Access" },
      { icon: Users, text: "Patient Management" },
    ],
  },
  {
    id: "restaurant" as NicheType,
    name: "Restaurants",
    description:
      "Ideal for restaurants, cafes, and food delivery services",
    features: [
      { icon: Utensils, text: "Menu Browsing" },
      { icon: ClipboardList, text: "Table Reservations" },
      { icon: Receipt, text: "Order Management" },
    ],
  },
  {
    id: "store" as NicheType,
    name: "Insta-Stores",
    description:
      "Built for e-commerce, product catalogs, and Instagram shops",
    features: [
      { icon: Package, text: "Product Catalog" },
      { icon: CreditCard, text: "Sales Processing" },
      { icon: BarChart3, text: "Cart Management" },
    ],
  },
];

const nichesAr = [
  {
    id: "clinic" as NicheType,
    name: "العيادات الطبية",
    description:
      "مثالي لعيادات الأسنان والممارسات الطبية ومقدمي الرعاية الصحية",
    features: [
      { icon: Calendar, text: "حجز المواعيد" },
      { icon: FileText, text: "الوصول لسجل المريض" },
      { icon: Users, text: "إدارة المرضى" },
    ],
  },
  {
    id: "restaurant" as NicheType,
    name: "المطاعم",
    description:
      "مثالي للمطاعم والكافيهات وخدمات التوصيل",
    features: [
      { icon: Utensils, text: "تصفح القائمة" },
      { icon: ClipboardList, text: "حجز الطاولات" },
      { icon: Receipt, text: "إدارة الطلبات" },
    ],
  },
  {
    id: "store" as NicheType,
    name: "متاجر إنستا",
    description:
      "مصمم للتجارة الإلكترونية وكتالوجات المنتجات ومتاجر إنستغرام",
    features: [
      { icon: Package, text: "كتالوج المنتجات" },
      { icon: CreditCard, text: "معالجة المبيعات" },
      { icon: BarChart3, text: "إدارة السلة" },
    ],
  },
];

const nicheIcons = {
  clinic: Stethoscope,
  restaurant: UtensilsCrossed,
  store: ShoppingBag,
};

const nicheStyles = {
  clinic: {
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
    bgAccent: "bg-cyan-500/10",
  },
  restaurant: {
    gradient: "from-orange-500/20 to-red-500/20",
    accentColor: "text-orange-400",
    bgAccent: "bg-orange-500/10",
  },
  store: {
    gradient: "from-primary/20 to-cyan-500/20",
    accentColor: "text-primary",
    bgAccent: "bg-primary/10",
  },
};

export function NicheSelectionPortal({
  onSelectNiche,
  onBack,
}: NicheSelectionPortalProps) {
  const [hoveredNiche, setHoveredNiche] = useState<NicheType>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [processingNiche, setProcessingNiche] = useState<NicheType>(null);
  const { language, isRTL } = useLanguage();
  
  const niches = language === "en" ? nichesEn : nichesAr;

  const handleNicheSelect = (niche: NicheType) => {
    setProcessingNiche(niche);
    setShowSuccess(true);
    
    // Simulate payment processing
    setTimeout(() => {
      onSelectNiche(niche);
    }, 2000);
  };

  if (showSuccess) {
    const selectedNiche = niches.find(n => n.id === processingNiche);
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4" dir={isRTL ? "rtl" : "ltr"}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-12 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-green-400" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl font-bold text-foreground mb-2"
          >
            {language === "en" ? "Payment Successful!" : "تم الدفع بنجاح!"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground mb-2"
          >
            {language === "en" ? "30 JOD charged to your account" : "تم خصم ٣٠ دينار من حسابك"}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground mb-6"
          >
            {language === "en" 
              ? `Setting up your ${selectedNiche?.name} bot...`
              : `جاري إعداد روبوت ${selectedNiche?.name}...`
            }
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.7, duration: 1.2 }}
            className="h-1 bg-primary rounded-full"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-8 text-muted-foreground hover:text-foreground"
          >
            {isRTL ? (
              <>
                {language === "en" ? "Back to Plans" : "العودة للخطط"}
                <ArrowRight className="w-4 h-4 mr-2" />
              </>
            ) : (
              <>
                <ArrowLeft className="w-4 h-4 mr-2" />
                {language === "en" ? "Back to Plans" : "العودة للخطط"}
              </>
            )}
          </Button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-primary font-medium">
              30 JOD/{language === "en" ? "month" : "شهرياً"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {language === "en" ? "Choose Your Industry" : "اختر مجالك"}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Select your business type to get a customized AI bot trained specifically for your industry."
              : "اختر نوع عملك للحصول على روبوت ذكاء اصطناعي مُخصص ومُدرب خصيصاً لمجالك."
            }
          </p>
        </motion.div>

        {/* Niche Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {niches.map((niche, index) => {
            const Icon = nicheIcons[niche.id as keyof typeof nicheIcons];
            const style = nicheStyles[niche.id as keyof typeof nicheStyles];
            
            return (
              <motion.div
                key={niche.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredNiche(niche.id)}
                onMouseLeave={() => setHoveredNiche(null)}
                className="relative group"
              >
                <div
                  className={`relative h-full glass-card rounded-3xl p-8 cursor-pointer transition-all duration-300 ${
                    hoveredNiche === niche.id ? "ring-2 ring-primary scale-[1.02]" : ""
                  }`}
                  onClick={() => handleNicheSelect(niche.id)}
                  onKeyDown={(e) => e.key === "Enter" && handleNicheSelect(niche.id)}
                  role="button"
                  tabIndex={0}
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${style.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <motion.div
                      animate={hoveredNiche === niche.id ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-16 h-16 rounded-2xl ${style.bgAccent} flex items-center justify-center mb-6`}
                    >
                      <Icon className={`w-8 h-8 ${style.accentColor}`} />
                    </motion.div>

                    {/* Title & Description */}
                    <h3 className="text-2xl font-bold text-foreground mb-3">{niche.name}</h3>
                    <p className="text-muted-foreground mb-6">{niche.description}</p>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {niche.features.map((feature) => (
                        <div key={feature.text} className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${style.bgAccent} flex items-center justify-center`}>
                            <feature.icon className={`w-4 h-4 ${style.accentColor}`} />
                          </div>
                          <span className="text-sm text-foreground">{feature.text}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Button
                      className={`w-full ${
                        hoveredNiche === niche.id
                          ? "bg-primary text-primary-foreground neon-glow"
                          : "bg-secondary text-secondary-foreground"
                      } transition-all duration-300`}
                    >
                      {language === "en" ? `Select ${niche.name}` : `اختر ${niche.name}`}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
