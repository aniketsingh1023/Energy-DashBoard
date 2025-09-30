"use client"

import { cn } from "@/lib/utils"
import { LayoutDashboard, Sun, Wind, Battery, Zap, TrendingUp, Settings, FileText, AlertCircle } from "lucide-react"
import { useState } from "react"

const navigation = [
  { name: "Overview", icon: LayoutDashboard, current: true },
  { name: "Solar Generation", icon: Sun, current: false },
  { name: "Wind Generation", icon: Wind, current: false },
  { name: "Battery Storage", icon: Battery, current: false },
  { name: "Grid Import", icon: Zap, current: false },
  { name: "Analytics", icon: TrendingUp, current: false },
  { name: "Reports", icon: FileText, current: false },
  { name: "Alerts", icon: AlertCircle, current: false },
  { name: "Settings", icon: Settings, current: false },
]

export function DashboardSidebar() {
  const [currentNav, setCurrentNav] = useState("Overview")

  return (
    <aside className="w-64 border-r border-border bg-sidebar">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-sidebar-foreground">EnergyHub</h2>
            <p className="text-xs text-muted-foreground">Rajasthan Campus</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => (
          <button
            key={item.name}
            onClick={() => setCurrentNav(item.name)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              currentNav === item.name
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </button>
        ))}
      </nav>
    </aside>
  )
}
