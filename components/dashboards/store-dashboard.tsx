"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardSidebar } from "./dashboard-sidebar";
import {
  ShoppingBag,
  Users,
  MessageSquare,
  TrendingUp,
  Package,
  DollarSign,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  ShoppingCart,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";

interface StoreDashboardProps {
  onNavigate: (view: AppView) => void;
}

const stats = [
  { label: "Today's Sales", value: "$4,523", icon: DollarSign, change: "+18%", trend: "up" },
  { label: "Orders", value: "67", icon: ShoppingBag, change: "+12", trend: "up" },
  { label: "Active Carts", value: "34", icon: ShoppingCart, change: "+8", trend: "up" },
  { label: "Conversion Rate", value: "4.2%", icon: TrendingUp, change: "+0.5%", trend: "up" },
];

const recentOrders = [
  { id: "#INV-8834", customer: "Emma Wilson", items: 3, total: 189.99, status: "processing", time: "5 min ago" },
  { id: "#INV-8833", customer: "James Brown", items: 1, total: 59.00, status: "shipped", time: "15 min ago" },
  { id: "#INV-8832", customer: "Sofia Martinez", items: 5, total: 342.50, status: "delivered", time: "1 hour ago" },
  { id: "#INV-8831", customer: "Liam Johnson", items: 2, total: 124.00, status: "processing", time: "2 hours ago" },
  { id: "#INV-8830", customer: "Olivia Davis", items: 4, total: 256.75, status: "shipped", time: "3 hours ago" },
];

const topProducts = [
  { name: "Wireless Earbuds Pro", sold: 156, revenue: 7800, stock: 45, image: "WE" },
  { name: "Smart Watch Series X", sold: 89, revenue: 17800, stock: 23, image: "SW" },
  { name: "Premium Leather Bag", sold: 67, revenue: 8375, stock: 12, image: "LB" },
  { name: "Organic Skincare Set", sold: 54, revenue: 4320, stock: 67, image: "SS" },
];

const recentChats = [
  { id: 1, name: "Rachel Green", message: "Do you have this in blue?", time: "Just now", product: "Wireless Earbuds" },
  { id: 2, name: "Tom Hardy", message: "When will this be restocked?", time: "5m ago", product: "Smart Watch" },
  { id: 3, name: "Lisa Ray", message: "Can I get a discount code?", time: "12m ago", product: "Leather Bag" },
];

export function StoreDashboard({ onNavigate }: StoreDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "text-yellow-400 bg-yellow-400/10";
      case "shipped":
        return "text-blue-400 bg-blue-400/10";
      case "delivered":
        return "text-green-400 bg-green-400/10";
      default:
        return "text-muted-foreground bg-secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNavigate={onNavigate}
        nicheType="store"
      />

      {/* Main Content */}
      <main className="ml-20 lg:ml-[280px] p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Store Dashboard</h1>
            <p className="text-muted-foreground">Track sales, inventory, and customer interactions</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-9 w-64 bg-secondary border-border" />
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
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-border">
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Order ID</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Customer</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Items</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Total</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground" />
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border/50 last:border-0">
                      <td className="py-4">
                        <span className="text-sm font-medium text-foreground">{order.id}</span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/20 text-primary text-xs">
                              {order.customer.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm font-medium text-foreground">{order.customer}</div>
                            <div className="text-xs text-muted-foreground">{order.time}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-muted-foreground">{order.items} items</span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm font-medium text-foreground">${order.total.toFixed(2)}</span>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* AI Conversations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Live AI Chats</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-muted-foreground">3 active</span>
              </div>
            </div>

            <div className="space-y-4">
              {recentChats.map((chat) => (
                <div
                  key={chat.id}
                  className="p-4 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {chat.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-foreground">{chat.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{chat.message}</p>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <Package className="w-3 h-3" />
                    {chat.product}
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4 border-border bg-transparent">
              View All Conversations
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>

          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Top Products</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                Manage Inventory
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {topProducts.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center gap-4 p-4 bg-secondary/30 rounded-xl"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                    {product.image}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground mb-1">{product.name}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{product.sold} sold</span>
                      <span className="text-primary font-medium">${product.revenue}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            product.stock < 20 ? "bg-red-400" : product.stock < 50 ? "bg-yellow-400" : "bg-green-400"
                          }`}
                          style={{ width: `${Math.min(product.stock, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{product.stock} left</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Conversion Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">AI Conversion Funnel</h2>
            <div className="space-y-4">
              {[
                { label: "Chat Started", value: 1234, percent: 100, icon: MessageSquare },
                { label: "Product Viewed", value: 856, percent: 69, icon: Eye },
                { label: "Added to Cart", value: 423, percent: 34, icon: ShoppingCart },
                { label: "Completed Purchase", value: 156, percent: 13, icon: CreditCard },
              ].map((step, index) => (
                <div key={step.label}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <step.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{step.label}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{step.value}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${step.percent}%` }}
                      transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
