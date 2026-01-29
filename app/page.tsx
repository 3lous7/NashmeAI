"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { Footer } from "@/components/landing/footer";
import { NicheSelectionPortal } from "@/components/niche/niche-selection-portal";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { ClinicDashboard } from "@/components/dashboards/clinic-dashboard";
import { RestaurantDashboard } from "@/components/dashboards/restaurant-dashboard";
import { StoreDashboard } from "@/components/dashboards/store-dashboard";
import { AffiliatePortal } from "@/components/affiliate/affiliate-portal";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export type AppView =
  | "landing"
  | "niche-selection"
  | "onboarding"
  | "clinic-dashboard"
  | "restaurant-dashboard"
  | "store-dashboard"
  | "affiliate"
  | "admin";

export type NicheType = "clinic" | "restaurant" | "store" | null;
export type PlanType = "starter" | "professional" | "enterprise" | null;

export default function Home() {
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(null);
  const [selectedNiche, setSelectedNiche] = useState<NicheType>(null);

  const handlePlanSelect = (plan: PlanType) => {
    setSelectedPlan(plan);
    setCurrentView("niche-selection");
  };

  const handleNicheSelect = (niche: NicheType) => {
    setSelectedNiche(niche);
    setCurrentView("onboarding");
  };

  const handleOnboardingComplete = () => {
    if (selectedNiche === "clinic") {
      setCurrentView("clinic-dashboard");
    } else if (selectedNiche === "restaurant") {
      setCurrentView("restaurant-dashboard");
    } else if (selectedNiche === "store") {
      setCurrentView("store-dashboard");
    }
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
  };

  return (
    <AnimatePresence mode="wait">
      {currentView === "landing" && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Header onNavigate={handleNavigate} />
          <main>
            <HeroSection />
            <PricingSection onSelectPlan={handlePlanSelect} />
            <FeaturesSection />
            <TestimonialsSection />
          </main>
          <Footer />
        </motion.div>
      )}

      {currentView === "niche-selection" && (
        <motion.div
          key="niche-selection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <NicheSelectionPortal
            selectedPlan={selectedPlan}
            onSelectNiche={handleNicheSelect}
            onBack={() => setCurrentView("landing")}
          />
        </motion.div>
      )}

      {currentView === "onboarding" && (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4 }}
        >
          <OnboardingWizard
            niche={selectedNiche}
            onComplete={handleOnboardingComplete}
            onBack={() => setCurrentView("niche-selection")}
          />
        </motion.div>
      )}

      {currentView === "clinic-dashboard" && (
        <motion.div
          key="clinic-dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ClinicDashboard onNavigate={handleNavigate} />
        </motion.div>
      )}

      {currentView === "restaurant-dashboard" && (
        <motion.div
          key="restaurant-dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <RestaurantDashboard onNavigate={handleNavigate} />
        </motion.div>
      )}

      {currentView === "store-dashboard" && (
        <motion.div
          key="store-dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <StoreDashboard onNavigate={handleNavigate} />
        </motion.div>
      )}

      {currentView === "affiliate" && (
        <motion.div
          key="affiliate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AffiliatePortal onNavigate={handleNavigate} />
        </motion.div>
      )}

      {currentView === "admin" && (
        <motion.div
          key="admin"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AdminDashboard onNavigate={handleNavigate} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
