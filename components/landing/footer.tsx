"use client";

import { motion } from "framer-motion";
import { Bot, Twitter, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const footerLinksEn = {
  Product: ["Features", "Pricing", "Integrations", "API"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Documentation", "Help Center", "Community", "Status"],
  Legal: ["Privacy", "Terms", "Security"],
};

const footerLinksAr = {
  "المنتج": ["المميزات", "الأسعار", "التكاملات", "API"],
  "الشركة": ["عن نشامى", "المدونة", "الوظائف", "الصحافة"],
  "المصادر": ["التوثيق", "مركز المساعدة", "المجتمع", "الحالة"],
  "قانوني": ["الخصوصية", "الشروط", "الأمان"],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  const { language, isRTL } = useLanguage();
  const footerLinks = language === "en" ? footerLinksEn : footerLinksAr;

  return (
    <footer className="relative py-16 border-t border-border" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <motion.div
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
              </div>
              <span className="text-xl font-bold text-foreground">
                {isRTL ? (
                  <>
                    <span className="text-primary">نشامى</span>.Ai
                  </>
                ) : (
                  <>
                    Nashme<span className="text-primary">.Ai</span>
                  </>
                )}
              </span>
            </motion.div>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              {language === "en"
                ? "Transform your Instagram into a revenue machine with intelligent AI chatbots."
                : "حوّل إنستغرامك إلى آلة أرباح مع روبوتات الدردشة الذكية."
              }
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {language === "en" 
              ? "2026 Nashme.Ai. All rights reserved."
              : "2026 نشامى.Ai. جميع الحقوق محفوظة."
            }
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {language === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {language === "en" ? "Terms of Service" : "شروط الخدمة"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
