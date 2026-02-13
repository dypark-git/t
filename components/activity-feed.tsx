"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { UserPlus, CreditCard, FileText, ShieldCheck, Star } from "lucide-react"

const activities = [
  {
    icon: UserPlus,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    user: "Sarah Chen",
    action: "joined the team",
    time: "2 minutes ago",
  },
  {
    icon: CreditCard,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    user: "James Rodriguez",
    action: "upgraded to Pro plan",
    time: "15 minutes ago",
  },
  {
    icon: FileText,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    user: "Aisha Patel",
    action: 'submitted report "Q4 Analytics"',
    time: "1 hour ago",
  },
  {
    icon: ShieldCheck,
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
    user: "System",
    action: "security audit completed",
    time: "3 hours ago",
  },
  {
    icon: Star,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    user: "Michael Kim",
    action: "left a 5-star review",
    time: "5 hours ago",
  },
]

export function ActivityFeed() {
  return (
    <GlassCard delay={0.35} className="lg:col-span-2">
      <h3 className="text-base font-semibold text-foreground mb-1">Recent Activity</h3>
      <p className="text-sm text-muted-foreground mb-5">Latest actions across your workspace</p>
      <ul className="flex flex-col gap-3" role="list">
        {activities.map((activity, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.06, type: "spring", stiffness: 300, damping: 30 }}
            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-muted/30 transition-colors"
          >
            <div className={`p-2.5 rounded-2xl ${activity.bgColor} flex-shrink-0`}>
              <activity.icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </GlassCard>
  )
}
