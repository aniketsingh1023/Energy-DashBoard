import { Card } from "@/components/ui/card"
import { ArrowDown, ArrowUp, Battery, Sun, Wind, Zap } from "lucide-react"

const metrics = [
  {
    name: "Solar Generation",
    value: "847.2 kW",
    change: "+12.3%",
    trend: "up",
    icon: Sun,
    color: "text-warning",
  },
  {
    name: "Wind Generation",
    value: "234.8 kW",
    change: "-5.2%",
    trend: "down",
    icon: Wind,
    color: "text-chart-4",
  },
  {
    name: "Battery Storage",
    value: "1,245 kWh",
    change: "78% charged",
    trend: "up",
    icon: Battery,
    color: "text-success",
  },
  {
    name: "Grid Import",
    value: "156.4 kW",
    change: "-23.1%",
    trend: "down",
    icon: Zap,
    color: "text-primary",
  },
]

export function EnergyOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.name} className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn("rounded-lg bg-secondary p-2", metric.color)}>
                <metric.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{metric.name}</p>
                <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-sm">
            {metric.trend === "up" ? (
              <ArrowUp className="h-4 w-4 text-success" />
            ) : (
              <ArrowDown className="h-4 w-4 text-destructive" />
            )}
            <span className={metric.trend === "up" ? "text-success" : "text-destructive"}>{metric.change}</span>
            <span className="text-muted-foreground ml-1">vs last hour</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}
