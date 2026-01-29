"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bot, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import type { AppView } from "@/app/page";
import { useLanguage } from "@/lib/language-context";

interface HeaderProps {
  onNavigate: (view: AppView) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-primary/30 blur-lg" />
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

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { key: "features", label: t.features },
              { key: "pricing", label: t.pricing },
              { key: "testimonials", label: t.testimonials },
            ].map((item) => (
              <motion.a
                key={item.key}
                href={`#${item.key}`}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-muted-foreground hover:text-foreground flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-semibold">
                {language === "en" ? "AR" : "EN"}
              </span>
            </Button>
            
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => onNavigate("affiliate")}
            >
              {t.affiliates}
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => onNavigate("admin")}
            >
              {t.admin}
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow"
            >
              {t.getStarted}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Language Switcher */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-muted-foreground hover:text-foreground"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-semibold ml-1">
                {language === "en" ? "AR" : "EN"}
              </span>
            </Button>
            
            <button
              type="button"
              className="text-foreground p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-border"
          >
            <nav className="flex flex-col gap-4">
              {[
                { key: "features", label: t.features },
                { key: "pricing", label: t.pricing },
                { key: "testimonials", label: t.testimonials },
              ].map((item) => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button
                variant="ghost"
                className="justify-start text-muted-foreground"
                onClick={() => {
                  onNavigate("affiliate");
                  setIsMenuOpen(false);
                }}
              >
                {t.affiliates}
              </Button>
              <Button
                variant="ghost"
                className="justify-start text-muted-foreground"
                onClick={() => {
                  onNavigate("admin");
                  setIsMenuOpen(false);
                }}
              >
                {t.admin}
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                {t.getStarted}
              </Button>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
