"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"
import { GlassCard } from "./glass-card"

const revenueData = [
  { name: "Jan", revenue: 4200, users: 2400 },
  { name: "Feb", revenue: 3800, users: 1398 },
  { name: "Mar", revenue: 5100, users: 3800 },
  { name: "Apr", revenue: 4700, users: 3908 },
  { name: "May", revenue: 5800, users: 4800 },
  { name: "Jun", revenue: 6200, users: 3800 },
  { name: "Jul", revenue: 7100, users: 4300 },
  { name: "Aug", revenue: 6800, users: 5200 },
  { name: "Sep", revenue: 7400, users: 4900 },
  { name: "Oct", revenue: 8200, users: 5600 },
  { name: "Nov", revenue: 7900, users: 5100 },
  { name: "Dec", revenue: 9200, users: 6200 },
]

const weeklyData = [
  { name: "Mon", value: 320 },
  { name: "Tue", value: 480 },
  { name: "Wed", value: 390 },
  { name: "Thu", value: 520 },
  { name: "Fri", value: 610 },
  { name: "Sat", value: 280 },
  { name: "Sun", value: 190 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null
  return (
    <div className="glass-strong rounded-2xl px-4 py-3 text-sm">
      <p className="font-medium text-foreground mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-muted-foreground">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: p.color }} />
          {p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  )
}

export function RevenueChart() {
  return (
    <GlassCard delay={0.2} className="col-span-1 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">Revenue Overview</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Monthly revenue and user growth</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-muted-foreground">Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-muted-foreground">Users</span>
          </div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(215, 80%, 60%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(215, 80%, 60%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(160, 60%, 50%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(160, 60%, 50%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 20%, 18%)" vertical={false} />
            <XAxis dataKey="name" stroke="hsl(220, 10%, 40%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(220, 10%, 40%)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="hsl(215, 80%, 60%)"
              strokeWidth={2}
              fill="url(#revenueGrad)"
              name="Revenue"
            />
            <Area
              type="monotone"
              dataKey="users"
              stroke="hsl(160, 60%, 50%)"
              strokeWidth={2}
              fill="url(#usersGrad)"
              name="Users"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

export function WeeklyChart() {
  return (
    <GlassCard delay={0.3}>
      <div className="mb-6">
        <h3 className="text-base font-semibold text-foreground">Weekly Activity</h3>
        <p className="text-sm text-muted-foreground mt-0.5">Sessions per day</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 20%, 18%)" vertical={false} />
            <XAxis dataKey="name" stroke="hsl(220, 10%, 40%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(220, 10%, 40%)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              fill="hsl(215, 80%, 60%)"
              radius={[8, 8, 0, 0]}
              name="Sessions"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
