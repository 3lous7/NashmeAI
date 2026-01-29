"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardSidebar } from "./dashboard-sidebar";
import {
  Calendar,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AppView } from "@/app/page";

interface ClinicDashboardProps {
  onNavigate: (view: AppView) => void;
}

const stats = [
  { label: "Today's Appointments", value: "12", icon: Calendar, change: "+2", trend: "up" },
  { label: "Active Patients", value: "847", icon: Users, change: "+15", trend: "up" },
  { label: "Messages Today", value: "156", icon: MessageSquare, change: "+34", trend: "up" },
  { label: "Avg Response Time", value: "0.3s", icon: Clock, change: "-0.1s", trend: "up" },
];

const appointments = [
  { id: 1, patient: "Sarah Johnson", time: "09:00 AM", service: "Dental Checkup", status: "confirmed" },
  { id: 2, patient: "Michael Chen", time: "10:30 AM", service: "Root Canal", status: "confirmed" },
  { id: 3, patient: "Emily Davis", time: "11:00 AM", service: "Teeth Whitening", status: "pending" },
  { id: 4, patient: "James Wilson", time: "02:00 PM", service: "Consultation", status: "confirmed" },
  { id: 5, patient: "Lisa Anderson", time: "03:30 PM", service: "Cleaning", status: "cancelled" },
  { id: 6, patient: "Robert Brown", time: "04:00 PM", service: "Filling", status: "confirmed" },
];

const recentConversations = [
  { id: 1, name: "Anna Thompson", message: "Can I reschedule my appointment?", time: "2m ago", unread: true },
  { id: 2, name: "David Lee", message: "What are your hours tomorrow?", time: "15m ago", unread: true },
  { id: 3, name: "Maria Garcia", message: "Thank you for the reminder!", time: "1h ago", unread: false },
  { id: 4, name: "Kevin Smith", message: "Is the dentist available on Saturday?", time: "2h ago", unread: false },
];

const calendarDays = Array.from({ length: 35 }, (_, i) => {
  const day = i - 3;
  return {
    day: day > 0 && day <= 31 ? day : null,
    hasAppointments: [5, 8, 12, 15, 18, 22, 25, 28].includes(day),
    isToday: day === 15,
  };
});

export function ClinicDashboard({ onNavigate }: ClinicDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNavigate={onNavigate}
        nicheType="clinic"
      />

      {/* Main Content */}
      <main className="ml-20 lg:ml-[280px] p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Welcome back, Dr. Smith</h1>
            <p className="text-muted-foreground">Here&apos;s what&apos;s happening at your clinic today</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search patients..." className="pl-9 w-64 bg-secondary border-border" />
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
          {/* Calendar View - Large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Appointment Calendar</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-foreground font-medium">January 2026</span>
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2 mb-6">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-sm text-muted-foreground py-2">
                  {day}
                </div>
              ))}
              {calendarDays.map((item, index) => (
                <div
                  key={`calendar-day-${index}`}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm transition-colors ${
                    item.day === null
                      ? "text-transparent"
                      : item.isToday
                      ? "bg-primary text-primary-foreground font-bold"
                      : item.hasAppointments
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {item.day}
                  {item.hasAppointments && !item.isToday && (
                    <div className="w-1 h-1 rounded-full bg-primary mt-1" />
                  )}
                </div>
              ))}
            </div>

            {/* Today's Schedule */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-4">Today&apos;s Schedule</h3>
              <div className="space-y-3">
                {appointments.slice(0, 4).map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium text-foreground w-20">{apt.time}</div>
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {apt.patient.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium text-foreground">{apt.patient}</div>
                        <div className="text-xs text-muted-foreground">{apt.service}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {apt.status === "confirmed" && (
                        <span className="flex items-center gap-1 text-xs text-green-400">
                          <CheckCircle className="w-3 h-3" />
                          Confirmed
                        </span>
                      )}
                      {apt.status === "pending" && (
                        <span className="flex items-center gap-1 text-xs text-yellow-400">
                          <Clock className="w-3 h-3" />
                          Pending
                        </span>
                      )}
                      {apt.status === "cancelled" && (
                        <span className="flex items-center gap-1 text-xs text-red-400">
                          <XCircle className="w-3 h-3" />
                          Cancelled
                        </span>
                      )}
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Recent Conversations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recent Chats</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {recentConversations.map((conv) => (
                <div
                  key={conv.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {conv.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground truncate">
                        {conv.name}
                      </span>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {conv.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conv.message}</p>
                  </div>
                  {conv.unread && (
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">AI Performance</h2>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Resolution Rate</span>
                  <span className="text-sm font-medium text-foreground">94%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "94%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Booking Completion</span>
                  <span className="text-sm font-medium text-foreground">87%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 rounded-full" style={{ width: "87%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                  <span className="text-sm font-medium text-foreground">4.8/5</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full" style={{ width: "96%" }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h2>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { label: "New Appointment", icon: Calendar },
                { label: "Send Broadcast", icon: MessageSquare },
                { label: "Add Patient", icon: Users },
                { label: "View Reports", icon: TrendingUp },
              ].map((action) => (
                <button
                  key={action.label}
                  type="button"
                  className="flex flex-col items-center gap-3 p-6 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <action.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{action.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
