"use client"

import { motion } from "framer-motion"
import { Bell, Search, Sun, Moon } from "lucide-react"
import { useState } from "react"

export function DashboardHeader() {
  const [isDark, setIsDark] = useState(true)

  function toggleTheme() {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex items-center justify-between gap-4"
    >
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight text-balance">
          Good evening, Alex
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Here is what is happening across your projects today.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="glass p-2.5 rounded-2xl hover:bg-muted/40 transition-colors text-muted-foreground hidden sm:flex"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>
        <button
          className="glass p-2.5 rounded-2xl hover:bg-muted/40 transition-colors text-muted-foreground relative"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-400" />
        </button>
        <button
          onClick={toggleTheme}
          className="glass p-2.5 rounded-2xl hover:bg-muted/40 transition-colors text-muted-foreground"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="w-9 h-9 rounded-2xl bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground ml-1">
          A
        </div>
      </div>
    </motion.header>
  )
}
