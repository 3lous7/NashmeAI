"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  Users,
  TrendingUp,
  Link2,
  Copy,
  Check,
  ExternalLink,
  Download,
  BarChart3,
  Sparkles,
  ArrowLeft,
  Calendar,
  Wallet,
  RefreshCcw,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";

interface AffiliatePortalProps {
  onNavigate: (view: AppView) => void;
}

const stats = [
  { label: "Total Earnings", value: "$12,847", icon: DollarSign, change: "+23%", trend: "up" },
  { label: "Active Referrals", value: "156", icon: Users, change: "+12", trend: "up" },
  { label: "Conversion Rate", value: "8.4%", icon: TrendingUp, change: "+1.2%", trend: "up" },
  { label: "Pending Payout", value: "$2,340", icon: Wallet, change: "Next: Jan 31", trend: "neutral" },
];

const recentReferrals = [
  { id: 1, name: "HealthFirst Clinic", plan: "Professional", date: "Jan 25, 2026", commission: 44.70, status: "active" },
  { id: 2, name: "Tasty Bites Restaurant", plan: "Starter", date: "Jan 23, 2026", commission: 14.70, status: "active" },
  { id: 3, name: "Fashion Forward Store", plan: "Enterprise", date: "Jan 20, 2026", commission: 149.70, status: "active" },
  { id: 4, name: "Dental Care Plus", plan: "Professional", date: "Jan 18, 2026", commission: 44.70, status: "churned" },
  { id: 5, name: "Quick Eats Delivery", plan: "Starter", date: "Jan 15, 2026", commission: 14.70, status: "active" },
];

const payoutHistory = [
  { id: 1, date: "Jan 15, 2026", amount: 2847.50, method: "PayPal", status: "completed" },
  { id: 2, date: "Dec 15, 2025", amount: 2156.30, method: "Bank Transfer", status: "completed" },
  { id: 3, date: "Nov 15, 2025", amount: 1823.00, method: "PayPal", status: "completed" },
];

const monthlyData = [
  { month: "Aug", earnings: 1200 },
  { month: "Sep", earnings: 1800 },
  { month: "Oct", earnings: 2200 },
  { month: "Nov", earnings: 1823 },
  { month: "Dec", earnings: 2156 },
  { month: "Jan", earnings: 2847 },
];

export function AffiliatePortal({ onNavigate }: AffiliatePortalProps) {
  const [copied, setCopied] = useState(false);
  const affiliateLink = "https://ai-oasis.com/ref/PARTNER2026";

  const handleCopy = () => {
    navigator.clipboard.writeText(affiliateLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const maxEarnings = Math.max(...monthlyData.map(d => d.earnings));

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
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
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Affiliate Dashboard</h1>
              <p className="text-muted-foreground">Track your referrals and earnings</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-border bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Wallet className="w-4 h-4 mr-2" />
              Request Payout
            </Button>
          </div>
        </div>

        {/* Referral Link Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Link2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Your Referral Link</h2>
                <p className="text-sm text-muted-foreground">Earn 30% recurring commission on all referrals</p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <div className="relative flex-1">
                <Input
                  value={affiliateLink}
                  readOnly
                  className="bg-secondary border-border pr-24"
                />
                <Button
                  size="sm"
                  onClick={handleCopy}
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <Button variant="outline" className="border-border bg-transparent" size="icon">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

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
                {stat.trend !== "neutral" && (
                  <span className={`text-sm font-medium flex items-center gap-1 ${
                    stat.trend === "up" ? "text-green-400" : "text-red-400"
                  }`}>
                    <TrendingUp className={`w-4 h-4 ${stat.trend === "down" ? "rotate-180" : ""}`} />
                    {stat.change}
                  </span>
                )}
                {stat.trend === "neutral" && (
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                )}
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Earnings Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Earnings Overview</h2>
              <Button variant="outline" size="sm" className="border-border bg-transparent">
                <Calendar className="w-4 h-4 mr-2" />
                Last 6 months
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Simple Bar Chart */}
            <div className="h-64 flex items-end justify-between gap-4 px-4">
              {monthlyData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.earnings / maxEarnings) * 100}%` }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="w-full bg-primary/80 rounded-t-lg min-h-[20px] relative group cursor-pointer hover:bg-primary transition-colors"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card border border-border rounded px-2 py-1 text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${data.earnings.toLocaleString()}
                    </div>
                  </motion.div>
                  <span className="text-xs text-muted-foreground">{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Payout History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Payout History</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {payoutHistory.map((payout) => (
                <div
                  key={payout.id}
                  className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        ${payout.amount.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted-foreground">{payout.method}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">{payout.date}</div>
                    <div className="text-xs text-green-400">{payout.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Referrals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recent Referrals</h2>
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
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Commission</th>
                    <th className="pb-4 text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReferrals.map((referral) => (
                    <tr key={referral.id} className="border-b border-border/50 last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/20 text-primary text-xs">
                              {referral.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium text-foreground">{referral.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                          referral.plan === "Enterprise"
                            ? "bg-primary/20 text-primary"
                            : referral.plan === "Professional"
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-secondary text-muted-foreground"
                        }`}>
                          {referral.plan}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-muted-foreground">{referral.date}</span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm font-medium text-foreground flex items-center gap-1">
                          <RefreshCcw className="w-3 h-3 text-primary" />
                          ${referral.commission.toFixed(2)}/mo
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                          referral.status === "active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}>
                          {referral.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Marketing Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Marketing Resources</h2>
            <div className="space-y-3">
              {[
                { label: "Brand Guidelines", icon: Sparkles },
                { label: "Social Media Kit", icon: ExternalLink },
                { label: "Email Templates", icon: Copy },
                { label: "Banner Ads", icon: BarChart3 },
              ].map((resource) => (
                <button
                  key={resource.label}
                  type="button"
                  className="w-full flex items-center justify-between p-4 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <resource.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{resource.label}</span>
                  </div>
                  <Download className="w-4 h-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
