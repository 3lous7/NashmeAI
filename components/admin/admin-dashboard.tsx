"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  Server,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  MoreHorizontal,
  ArrowLeft,
  Bot,
  Zap,
  Globe,
  Shield,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CreditCard,
  Building,
  UserCheck,
  Ban,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";

interface AdminDashboardProps {
  onNavigate: (view: AppView) => void;
}

const systemStats = [
  { label: "Total Users", value: "12,847", icon: Users, change: "+234", trend: "up" },
  { label: "Monthly Revenue", value: "$487,230", icon: DollarSign, change: "+18%", trend: "up" },
  { label: "API Requests", value: "2.4M", icon: Zap, change: "+12%", trend: "up" },
  { label: "AI API Cost", value: "$23,456", icon: Cpu, change: "+8%", trend: "up" },
];

const systemHealth = [
  { name: "API Gateway", status: "operational", uptime: 99.99, latency: "45ms" },
  { name: "AI Processing", status: "operational", uptime: 99.95, latency: "320ms" },
  { name: "Database", status: "operational", uptime: 99.99, latency: "12ms" },
  { name: "CDN", status: "operational", uptime: 100, latency: "8ms" },
  { name: "Payment Gateway", status: "degraded", uptime: 99.8, latency: "156ms" },
];

const recentUsers = [
  { id: 1, name: "HealthFirst Clinic", email: "admin@healthfirst.com", plan: "Enterprise", status: "active", mrr: 499, niche: "clinic" },
  { id: 2, name: "Tasty Bites", email: "owner@tastybites.com", plan: "Professional", status: "active", mrr: 149, niche: "restaurant" },
  { id: 3, name: "Fashion Hub", email: "shop@fashionhub.com", plan: "Starter", status: "trial", mrr: 0, niche: "store" },
  { id: 4, name: "Dental Plus", email: "info@dentalplus.com", plan: "Professional", status: "active", mrr: 149, niche: "clinic" },
  { id: 5, name: "Quick Eats", email: "hello@quickeats.com", plan: "Starter", status: "churned", mrr: 0, niche: "restaurant" },
];

const pendingPayouts = [
  { id: 1, affiliate: "John Smith", amount: 2340.50, referrals: 45, method: "PayPal" },
  { id: 2, affiliate: "Sarah Johnson", amount: 1856.25, referrals: 32, method: "Bank Transfer" },
  { id: 3, affiliate: "Mike Chen", amount: 987.00, referrals: 18, method: "PayPal" },
];

const apiUsageByNiche = [
  { niche: "Clinics", requests: 856000, cost: 8560, users: 3421 },
  { niche: "Restaurants", requests: 1234000, cost: 12340, users: 5678 },
  { niche: "Stores", requests: 345000, cost: 3450, users: 3748 },
];

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-400 bg-green-400/10";
      case "degraded":
        return "text-yellow-400 bg-yellow-400/10";
      case "down":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-muted-foreground bg-secondary";
    }
  };

  const getUserStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-400 bg-green-400/10";
      case "trial":
        return "text-blue-400 bg-blue-400/10";
      case "churned":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-muted-foreground bg-secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-1/2 h-1/2 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("landing")}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                Command Center
              </h1>
              <p className="text-muted-foreground">System administration and monitoring</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search users..." className="pl-9 w-64 bg-secondary border-border" />
            </div>
            <Button variant="outline" className="border-border bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview" },
            { id: "users", label: "Users" },
            { id: "payouts", label: "Payouts" },
            { id: "system", label: "System Health" },
          ].map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? "bg-primary text-primary-foreground" : ""}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {systemStats.map((stat, index) => (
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

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* System Health */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">System Health</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs text-green-400">All Systems Operational</span>
              </div>
            </div>

            <div className="space-y-4">
              {systemHealth.map((system) => (
                <div key={system.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getStatusColor(system.status)}`}>
                      {system.status === "operational" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : system.status === "degraded" ? (
                        <AlertTriangle className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{system.name}</div>
                      <div className="text-xs text-muted-foreground">{system.latency} latency</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">{system.uptime}%</div>
                    <div className="text-xs text-muted-foreground">uptime</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recent Users</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-border">
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Business</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Plan</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Niche</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">MRR</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-border/50 last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/20 text-primary text-xs">
                              {user.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm font-medium text-foreground">{user.name}</div>
                            <div className="text-xs text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                          user.plan === "Enterprise"
                            ? "bg-primary/20 text-primary"
                            : user.plan === "Professional"
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-secondary text-muted-foreground"
                        }`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-muted-foreground capitalize">{user.niche}</span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm font-medium text-foreground">
                          ${user.mrr > 0 ? user.mrr : "-"}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getUserStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="w-8 h-8" title="View">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8" title="Ban">
                            <Ban className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* API Usage by Niche */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">API Usage by Niche</h2>
            <div className="space-y-6">
              {apiUsageByNiche.map((niche, index) => (
                <div key={niche.niche}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Building className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">{niche.niche}</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-muted-foreground">{niche.users.toLocaleString()} users</span>
                      <span className="text-muted-foreground">{(niche.requests / 1000).toFixed(0)}K requests</span>
                      <span className="font-medium text-foreground">${niche.cost.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(niche.requests / 1500000) * 100}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pending Payouts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Pending Payouts</h2>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Process All
              </Button>
            </div>

            <div className="space-y-4">
              {pendingPayouts.map((payout) => (
                <div
                  key={payout.id}
                  className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/20 text-primary text-xs">
                        {payout.affiliate.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-foreground">{payout.affiliate}</div>
                      <div className="text-xs text-muted-foreground">
                        {payout.referrals} referrals • {payout.method}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-foreground">${payout.amount.toFixed(2)}</div>
                    <Button variant="ghost" size="sm" className="text-xs text-primary h-6 px-2">
                      Approve
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <div>
                  <div className="text-sm font-medium text-foreground">Total Pending</div>
                  <div className="text-xs text-muted-foreground">$5,183.75 awaiting approval</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Real-time Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="lg:col-span-3 glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Real-time Metrics</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Active Sessions", value: "2,847", icon: Users, color: "text-green-400" },
                { label: "Messages/min", value: "1,234", icon: Bot, color: "text-blue-400" },
                { label: "API Latency", value: "45ms", icon: Clock, color: "text-yellow-400" },
                { label: "Error Rate", value: "0.02%", icon: AlertTriangle, color: "text-green-400" },
                { label: "CPU Usage", value: "34%", icon: Cpu, color: "text-primary" },
              ].map((metric) => (
                <div key={metric.label} className="p-4 bg-secondary/30 rounded-xl text-center">
                  <metric.icon className={`w-6 h-6 ${metric.color} mx-auto mb-2`} />
                  <div className="text-2xl font-bold text-foreground">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
