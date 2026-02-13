"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"

const users = [
  { name: "Olivia Martin", email: "olivia@example.com", amount: "$4,295", initials: "OM", color: "bg-blue-500" },
  { name: "Jackson Lee", email: "jackson@example.com", amount: "$3,820", initials: "JL", color: "bg-emerald-500" },
  { name: "Isabella Nguyen", email: "isabella@example.com", amount: "$2,940", initials: "IN", color: "bg-violet-500" },
  { name: "William Kim", email: "william@example.com", amount: "$2,108", initials: "WK", color: "bg-amber-500" },
  { name: "Sofia Davis", email: "sofia@example.com", amount: "$1,750", initials: "SD", color: "bg-rose-500" },
]

export function TopUsers() {
  return (
    <GlassCard delay={0.4}>
      <h3 className="text-base font-semibold text-foreground mb-1">Top Users</h3>
      <p className="text-sm text-muted-foreground mb-5">Highest spending this month</p>
      <ul className="flex flex-col gap-3" role="list">
        {users.map((user, i) => (
          <motion.li
            key={user.name}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 + i * 0.06, type: "spring", stiffness: 300, damping: 30 }}
            className="flex items-center gap-3 p-2 rounded-2xl hover:bg-muted/30 transition-colors"
          >
            <div className={`w-9 h-9 rounded-xl ${user.color} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
              {user.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
            <span className="text-sm font-semibold text-foreground">{user.amount}</span>
          </motion.li>
        ))}
      </ul>
    </GlassCard>
  )
}
