"use client"

import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Eye } from "lucide-react"
import { GlassCard } from "./glass-card"

const stats = [
  {
    label: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    trend: "up" as const,
    icon: DollarSign,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  {
    label: "Active Users",
    value: "12,847",
    change: "+8.2%",
    trend: "up" as const,
    icon: Users,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    label: "Page Views",
    value: "284K",
    change: "+23.1%",
    trend: "up" as const,
    icon: Eye,
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
  },
  {
    label: "Bounce Rate",
    value: "24.3%",
    change: "-3.2%",
    trend: "down" as const,
    icon: Activity,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <GlassCard key={stat.label} delay={i * 0.05} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
            <div className={`p-2.5 rounded-2xl ${stat.bgColor}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</p>
            <div className="flex items-center gap-1.5 mt-1">
              {stat.trend === "up" ? (
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span className="text-xs font-medium text-emerald-400">{stat.change}</span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
