"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export function GlassCard({ children, className, hover = true, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        delay,
      }}
      whileHover={hover ? { y: -2, boxShadow: "0 20px 50px rgba(0,0,0,0.15)" } : undefined}
      className={cn(
        "glass rounded-3xl p-6 transition-colors",
        className
      )}
    >
      {children}
    </motion.div>
  )
}
