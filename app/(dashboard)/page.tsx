"use client"

import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentMovements } from "@/components/dashboard/recent-movements"
import { LowStockAlerts } from "@/components/dashboard/low-stock-alerts"
import { QuickActions } from "@/components/dashboard/quick-actions"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Vue d&apos;ensemble de votre inventaire
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentMovements />
        <div className="space-y-6">
          <LowStockAlerts />
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
