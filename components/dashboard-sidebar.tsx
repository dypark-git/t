"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Bell,
  Search,
  ChevronLeft,
  Zap,
  FolderOpen,
  MessageSquare,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Users, label: "Users", id: "users" },
  { icon: FolderOpen, label: "Projects", id: "projects" },
  { icon: MessageSquare, label: "Messages", id: "messages" },
  { icon: Bell, label: "Notifications", id: "notifications" },
  { icon: Settings, label: "Settings", id: "settings" },
]

interface DashboardSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function DashboardSidebar({ activeTab, onTabChange }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="hidden lg:flex flex-col glass-strong rounded-3xl m-3 mr-0 overflow-hidden"
      >
        <div className="flex items-center justify-between p-5">
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-semibold text-foreground tracking-tight">Prism</span>
              </motion.div>
            )}
          </AnimatePresence>
          {collapsed && (
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary mx-auto">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {!collapsed && (
          <div className="px-4 pb-4">
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-muted/50 text-muted-foreground">
              <Search className="w-4 h-4" />
              <span className="text-sm">Search...</span>
            </div>
          </div>
        )}

        <nav className="flex-1 px-3 pb-3">
          <ul className="flex flex-col gap-1" role="list">
            {navItems.map((item) => {
              const isActive = activeTab === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onTabChange(item.id)
                      if (collapsed) setCollapsed(false)
                    }}
                    className={cn(
                      "flex items-center gap-3 w-full rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
                      collapsed && "justify-center px-0",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    )}
                    aria-label={item.label}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <AnimatePresence mode="wait">
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          className="overflow-hidden whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {!collapsed && (
          <div className="p-4 mx-3 mb-3 rounded-2xl bg-primary/10">
            <p className="text-xs font-medium text-foreground">Upgrade to Pro</p>
            <p className="text-xs text-muted-foreground mt-1">Unlock advanced analytics and more</p>
          </div>
        )}

        {collapsed && (
          <div className="flex justify-center pb-4">
            <button
              onClick={() => setCollapsed(false)}
              className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground rotate-180"
              aria-label="Expand sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.aside>

      {/* Mobile Floating Tab Bar */}
      <div className="fixed bottom-4 left-4 right-4 z-50 lg:hidden">
        <div className="glass-strong rounded-3xl px-2 py-2 flex items-center justify-around">
          {navItems.slice(0, 5).map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-2xl transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                )}
                aria-label={item.label}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}
