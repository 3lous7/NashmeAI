"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Calendar,
  ShoppingCart,
  BarChart3,
  Zap,
  Shield,
  MessageSquare,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Smart AI Conversations",
    description:
      "Natural language processing that understands context and intent, providing human-like responses.",
  },
  {
    icon: Calendar,
    title: "Automated Scheduling",
    description:
      "Let customers book appointments directly through Instagram DMs with real-time availability.",
  },
  {
    icon: ShoppingCart,
    title: "Seamless Ordering",
    description:
      "Accept orders, manage carts, and process payments without leaving the chat interface.",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description:
      "Track conversations, conversion rates, and customer insights with detailed dashboards.",
  },
  {
    icon: Zap,
    title: "Instant Responses",
    description:
      "Sub-second response times ensure customers never wait, improving satisfaction and conversions.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption and compliance with GDPR, HIPAA, and other data protection standards.",
  },
  {
    icon: MessageSquare,
    title: "Multi-language Support",
    description:
      "Communicate with customers in 100+ languages with automatic translation.",
  },
  {
    icon: Globe,
    title: "24/7 Availability",
    description:
      "Your AI assistant never sleeps, capturing leads and serving customers around the clock.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-primary font-medium">Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to automate your customer engagement and drive growth.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group glass-card rounded-xl p-6 hover:ring-1 hover:ring-primary/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
