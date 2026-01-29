"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Users,
  Settings,
  LogOut,
  Sparkles,
  BarChart3,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";
import { useState } from "react";

interface DashboardSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNavigate: (view: AppView) => void;
  nicheType: "clinic" | "restaurant" | "store";
}

const menuItems = {
  clinic: [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "appointments", icon: Calendar, label: "Appointments" },
    { id: "conversations", icon: MessageSquare, label: "Conversations" },
    { id: "patients", icon: Users, label: "Patients" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
  ],
  restaurant: [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "orders", icon: Calendar, label: "Orders" },
    { id: "conversations", icon: MessageSquare, label: "Conversations" },
    { id: "reservations", icon: Users, label: "Reservations" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
  ],
  store: [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "orders", icon: Calendar, label: "Orders" },
    { id: "conversations", icon: MessageSquare, label: "Conversations" },
    { id: "products", icon: Users, label: "Products" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
  ],
};

export function DashboardSidebar({
  activeTab,
  onTabChange,
  onNavigate,
  nicheType,
}: DashboardSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const items = menuItems[nicheType];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 h-screen bg-card border-r border-border flex flex-col z-40"
    >
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg font-bold text-foreground"
            >
              AI-<span className="text-primary">Oasis</span>
            </motion.span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border space-y-2">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <Bell className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Notifications</span>}
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Settings</span>}
        </button>
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <HelpCircle className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Help</span>}
        </button>

        {/* User Profile */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar className="w-10 h-10 flex-shrink-0">
              <AvatarFallback className="bg-primary/20 text-primary">JD</AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">John Doe</p>
                <p className="text-xs text-muted-foreground truncate">Pro Plan</p>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            onClick={() => onNavigate("landing")}
            className="w-full justify-start px-4 text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="ml-3 text-sm font-medium">Sign Out</span>}
          </Button>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        type="button"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </motion.aside>
  );
}
