"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  FileUp,
  Link,
  MessageSquare,
  Sparkles,
  Check,
  Upload,
  Globe,
  FileText,
} from "lucide-react";
import type { NicheType } from "@/app/page";

interface OnboardingWizardProps {
  niche: NicheType;
  onComplete: () => void;
  onBack: () => void;
}

const nicheConfig = {
  clinic: {
    name: "Clinic",
    steps: [
      {
        title: "Business Details",
        description: "Tell us about your clinic",
        fields: ["Clinic Name", "Services Offered", "Operating Hours"],
      },
      {
        title: "Upload Documents",
        description: "Upload PDFs of your services, pricing, or policies",
        type: "upload",
      },
      {
        title: "Website & Links",
        description: "Add links to your website or booking system",
        type: "links",
      },
      {
        title: "Bot Personality",
        description: "Define how your AI assistant should communicate",
        type: "personality",
      },
    ],
  },
  restaurant: {
    name: "Restaurant",
    steps: [
      {
        title: "Business Details",
        description: "Tell us about your restaurant",
        fields: ["Restaurant Name", "Cuisine Type", "Operating Hours"],
      },
      {
        title: "Upload Menu",
        description: "Upload your menu as PDF or images",
        type: "upload",
      },
      {
        title: "Website & Delivery",
        description: "Add links to your website or delivery platforms",
        type: "links",
      },
      {
        title: "Bot Personality",
        description: "Define how your AI assistant should communicate",
        type: "personality",
      },
    ],
  },
  store: {
    name: "Store",
    steps: [
      {
        title: "Business Details",
        description: "Tell us about your store",
        fields: ["Store Name", "Product Categories", "Shipping Info"],
      },
      {
        title: "Upload Catalog",
        description: "Upload your product catalog as PDF or spreadsheet",
        type: "upload",
      },
      {
        title: "Website & Links",
        description: "Add links to your website or e-commerce platform",
        type: "links",
      },
      {
        title: "Bot Personality",
        description: "Define how your AI assistant should communicate",
        type: "personality",
      },
    ],
  },
};

export function OnboardingWizard({ niche, onComplete, onBack }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    field2: "",
    field3: "",
    uploadedFiles: [] as string[],
    websiteUrl: "",
    additionalLinks: "",
    botTone: "professional",
    botGreeting: "",
    customInstructions: "",
  });

  const config = nicheConfig[niche || "clinic"];
  const steps = config.steps;
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - complete onboarding
      setIsProcessing(true);
      setTimeout(() => {
        onComplete();
      }, 2500);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const handleFileUpload = () => {
    // Simulate file upload
    setFormData({
      ...formData,
      uploadedFiles: [...formData.uploadedFiles, `document_${Date.now()}.pdf`],
    });
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-12 max-w-md w-full text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Training Your AI</h2>
          <p className="text-muted-foreground mb-6">
            Our AI is learning about your business...
          </p>
          <div className="space-y-3">
            {["Analyzing documents", "Building knowledge base", "Configuring responses"].map(
              (step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.5 }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.5 + 0.3 }}
                    className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center"
                  >
                    <Check className="w-3 h-3 text-primary" />
                  </motion.div>
                  <span className="text-sm text-foreground">{step}</span>
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Progress */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            {/* Step Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  {currentStep === 0 && <Building2 className="w-5 h-5 text-primary" />}
                  {currentStep === 1 && <FileUp className="w-5 h-5 text-primary" />}
                  {currentStep === 2 && <Link className="w-5 h-5 text-primary" />}
                  {currentStep === 3 && <MessageSquare className="w-5 h-5 text-primary" />}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{steps[currentStep].title}</h2>
                  <p className="text-sm text-muted-foreground">{steps[currentStep].description}</p>
                </div>
              </div>
            </div>

            {/* Dynamic Form Content */}
            {currentStep === 0 && (
              <div className="space-y-6">
                {steps[0].fields?.map((field, index) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {field}
                    </label>
                    <Input
                      placeholder={`Enter ${field.toLowerCase()}`}
                      className="bg-secondary border-border"
                      value={
                        index === 0
                          ? formData.businessName
                          : index === 1
                          ? formData.field2
                          : formData.field3
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [index === 0 ? "businessName" : index === 1 ? "field2" : "field3"]:
                            e.target.value,
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div
                  onClick={handleFileUpload}
                  onKeyDown={(e) => e.key === "Enter" && handleFileUpload()}
                  role="button"
                  tabIndex={0}
                  className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium mb-2">
                    Drop files here or click to upload
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports PDF, DOC, DOCX, XLS, XLSX (Max 10MB)
                  </p>
                </div>

                {formData.uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Uploaded Files:</p>
                    {formData.uploadedFiles.map((file) => (
                      <div
                        key={file}
                        className="flex items-center gap-3 p-3 bg-secondary rounded-lg"
                      >
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-sm text-foreground">{file}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Website URL
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="https://your-website.com"
                      className="bg-secondary border-border pl-10"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Additional Links
                  </label>
                  <Textarea
                    placeholder="Add any additional links (one per line)"
                    className="bg-secondary border-border min-h-32"
                    value={formData.additionalLinks}
                    onChange={(e) =>
                      setFormData({ ...formData, additionalLinks: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Bot Tone
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "professional", label: "Professional" },
                      { id: "friendly", label: "Friendly" },
                      { id: "casual", label: "Casual" },
                    ].map((tone) => (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, botTone: tone.id })}
                        className={`p-4 rounded-xl text-center transition-all ${
                          formData.botTone === tone.id
                            ? "bg-primary text-primary-foreground ring-2 ring-primary"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {tone.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Custom Greeting Message
                  </label>
                  <Textarea
                    placeholder="Hi! Welcome to [Your Business]. How can I help you today?"
                    className="bg-secondary border-border min-h-24"
                    value={formData.botGreeting}
                    onChange={(e) => setFormData({ ...formData, botGreeting: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Custom Instructions (Optional)
                  </label>
                  <Textarea
                    placeholder="Any specific instructions for how the AI should behave..."
                    className="bg-secondary border-border min-h-24"
                    value={formData.customInstructions}
                    onChange={(e) =>
                      setFormData({ ...formData, customInstructions: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-end mt-8">
              <Button
                onClick={handleNext}
                className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow"
              >
                {currentStep === steps.length - 1 ? "Complete Setup" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Step Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {steps.map((_, index) => (
            <div
              key={`step-indicator-${index}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
