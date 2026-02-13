"use client"

import { useState } from "react"
import { MeshBackground } from "@/components/mesh-background"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatCards } from "@/components/stat-cards"
import { RevenueChart, WeeklyChart } from "@/components/analytics-charts"
import { ActivityFeed } from "@/components/activity-feed"
import { TopUsers } from "@/components/top-users"

export default function Page() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="flex min-h-screen">
      <MeshBackground />
      <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6 overflow-auto">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <DashboardHeader />
          <StatCards />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <RevenueChart />
            <WeeklyChart />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <ActivityFeed />
            <TopUsers />
          </div>
        </div>
      </main>
    </div>
  )
}
