import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { EnergyOverview } from "@/components/energy-overview"
import { EnergyCharts } from "@/components/energy-charts"
import { WeatherForecast } from "@/components/weather-forecast"
import { Recommendations } from "@/components/recommendations"
import { SystemStatus } from "@/components/system-status"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1">
        <DashboardHeader />
        <main className="p-6 space-y-6">
          <EnergyOverview />
          <div className="grid gap-6 lg:grid-cols-2">
            <EnergyCharts />
            <WeatherForecast />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SystemStatus />
            </div>
            <Recommendations />
          </div>
        </main>
      </div>
    </div>
  )
}
