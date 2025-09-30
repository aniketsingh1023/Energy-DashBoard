"use client"

import { Card } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { time: "00:00", solar: 0, wind: 180, battery: 450, grid: 320 },
  { time: "03:00", solar: 0, wind: 220, battery: 380, grid: 280 },
  { time: "06:00", solar: 120, wind: 190, battery: 420, grid: 180 },
  { time: "09:00", solar: 650, wind: 160, battery: 520, grid: 80 },
  { time: "12:00", solar: 890, wind: 140, battery: 680, grid: 40 },
  { time: "15:00", solar: 720, wind: 170, battery: 620, grid: 90 },
  { time: "18:00", solar: 280, wind: 200, battery: 480, grid: 240 },
  { time: "21:00", solar: 0, wind: 210, battery: 410, grid: 310 },
]

export function EnergyCharts() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Energy Generation & Consumption</h3>
        <p className="text-sm text-muted-foreground">Real-time power flow across all sources</p>
      </div>
      <div className="flex items-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-warning" />
          <span className="text-sm text-muted-foreground">Solar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-chart-4" />
          <span className="text-sm text-muted-foreground">Wind</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success" />
          <span className="text-sm text-muted-foreground">Battery</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Grid</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="solar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.70 0.20 85)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.70 0.20 85)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="wind" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.60 0.18 180)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.60 0.18 180)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="battery" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.75 0.18 140)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.75 0.18 140)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="grid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.65 0.22 250)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.65 0.22 250)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
          <XAxis dataKey="time" stroke="oklch(0.65 0 0)" style={{ fontSize: "12px" }} />
          <YAxis stroke="oklch(0.65 0 0)" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(0.16 0 0)",
              border: "1px solid oklch(0.22 0 0)",
              borderRadius: "8px",
              color: "oklch(0.98 0 0)",
            }}
          />
          <Area type="monotone" dataKey="solar" stroke="oklch(0.70 0.20 85)" fill="url(#solar)" strokeWidth={2} />
          <Area type="monotone" dataKey="wind" stroke="oklch(0.60 0.18 180)" fill="url(#wind)" strokeWidth={2} />
          <Area type="monotone" dataKey="battery" stroke="oklch(0.75 0.18 140)" fill="url(#battery)" strokeWidth={2} />
          <Area type="monotone" dataKey="grid" stroke="oklch(0.65 0.22 250)" fill="url(#grid)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
