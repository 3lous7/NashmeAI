"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardSidebar } from "./dashboard-sidebar";
import {
  UtensilsCrossed,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
  ChefHat,
  Truck,
  DollarSign,
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  Timer,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";

interface RestaurantDashboardProps {
  onNavigate: (view: AppView) => void;
}

const stats = [
  { label: "Active Orders", value: "23", icon: UtensilsCrossed, change: "+5", trend: "up" },
  { label: "Today's Revenue", value: "$2,847", icon: DollarSign, change: "+12%", trend: "up" },
  { label: "Reservations", value: "18", icon: Users, change: "+3", trend: "up" },
  { label: "Avg Prep Time", value: "12min", icon: Clock, change: "-2min", trend: "up" },
];

const activeOrders = [
  { id: "#ORD-2341", customer: "Alex Johnson", items: 4, total: 45.99, status: "preparing", time: "8 min ago" },
  { id: "#ORD-2340", customer: "Maria Garcia", items: 2, total: 28.50, status: "ready", time: "12 min ago" },
  { id: "#ORD-2339", customer: "David Lee", items: 6, total: 72.00, status: "delivering", time: "15 min ago" },
  { id: "#ORD-2338", customer: "Sarah Brown", items: 3, total: 35.25, status: "preparing", time: "18 min ago" },
  { id: "#ORD-2337", customer: "Mike Wilson", items: 1, total: 15.99, status: "ready", time: "22 min ago" },
];

const reservations = [
  { id: 1, name: "Johnson Party", guests: 6, time: "6:00 PM", table: "T-12", status: "confirmed" },
  { id: 2, name: "Business Dinner", guests: 4, time: "7:00 PM", table: "T-8", status: "confirmed" },
  { id: 3, name: "Anniversary", guests: 2, time: "7:30 PM", table: "T-3", status: "pending" },
  { id: 4, name: "Birthday Party", guests: 10, time: "8:00 PM", table: "T-15", status: "confirmed" },
];

const popularItems = [
  { name: "Grilled Salmon", orders: 45, revenue: 1125 },
  { name: "Margherita Pizza", orders: 38, revenue: 570 },
  { name: "Caesar Salad", orders: 32, revenue: 384 },
  { name: "Ribeye Steak", orders: 28, revenue: 980 },
  { name: "Pasta Carbonara", orders: 25, revenue: 450 },
];

export function RestaurantDashboard({ onNavigate }: RestaurantDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "preparing":
        return "text-yellow-400 bg-yellow-400/10";
      case "ready":
        return "text-green-400 bg-green-400/10";
      case "delivering":
        return "text-blue-400 bg-blue-400/10";
      default:
        return "text-muted-foreground bg-secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "preparing":
        return ChefHat;
      case "ready":
        return CheckCircle;
      case "delivering":
        return Truck;
      default:
        return Package;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNavigate={onNavigate}
        nicheType="restaurant"
      />

      {/* Main Content */}
      <main className="ml-20 lg:ml-[280px] p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Restaurant Dashboard</h1>
            <p className="text-muted-foreground">Manage orders, reservations, and your AI assistant</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search orders..." className="pl-9 w-64 bg-secondary border-border" />
            </div>
            <Button variant="outline" className="border-border bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card rounded-xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <span className={`text-sm font-medium flex items-center gap-1 ${
                  stat.trend === "up" ? "text-green-400" : "text-red-400"
                }`}>
                  <TrendingUp className={`w-4 h-4 ${stat.trend === "down" ? "rotate-180" : ""}`} />
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Orders - Large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Active Orders</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {activeOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getStatusColor(order.status)}`}>
                        <StatusIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">{order.id}</span>
                          <span className="text-xs text-muted-foreground">{order.time}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.customer} • {order.items} items
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-bold text-foreground">${order.total.toFixed(2)}</div>
                        <div className={`text-xs capitalize ${getStatusColor(order.status).split(" ")[0]}`}>
                          {order.status}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Today's Reservations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Reservations</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {reservations.map((res) => (
                <div
                  key={res.id}
                  className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{res.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {res.guests} guests • {res.table}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">{res.time}</div>
                    <div className={`text-xs ${
                      res.status === "confirmed" ? "text-green-400" : "text-yellow-400"
                    }`}>
                      {res.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Popular Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Top Selling Items</h2>
            <div className="space-y-4">
              {popularItems.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-muted-foreground w-6">
                      {index + 1}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-foreground">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.orders} orders</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-primary">${item.revenue}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Chat Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">AI Assistant Performance</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-secondary/30 rounded-xl">
                <div className="text-3xl font-bold text-foreground mb-2">156</div>
                <div className="text-sm text-muted-foreground">Orders via AI</div>
                <div className="text-xs text-green-400 mt-1">+23% vs last week</div>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-xl">
                <div className="text-3xl font-bold text-foreground mb-2">89%</div>
                <div className="text-sm text-muted-foreground">Order Accuracy</div>
                <div className="text-xs text-green-400 mt-1">+5% vs last week</div>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-xl">
                <div className="text-3xl font-bold text-foreground mb-2">4.9</div>
                <div className="text-sm text-muted-foreground">Customer Rating</div>
                <div className="text-xs text-green-400 mt-1">+0.2 vs last week</div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
