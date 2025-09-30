import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react"

const systems = [
  {
    name: "Solar Array - Block A",
    status: "operational",
    capacity: "450 kW",
    current: "423 kW",
    efficiency: "94%",
    lastUpdate: "2 min ago",
  },
  {
    name: "Solar Array - Block B",
    status: "operational",
    capacity: "450 kW",
    current: "424 kW",
    efficiency: "94%",
    lastUpdate: "2 min ago",
  },
  {
    name: "Wind Turbine - North",
    status: "warning",
    capacity: "150 kW",
    current: "118 kW",
    efficiency: "79%",
    lastUpdate: "1 min ago",
  },
  {
    name: "Wind Turbine - South",
    status: "operational",
    capacity: "150 kW",
    current: "117 kW",
    efficiency: "78%",
    lastUpdate: "1 min ago",
  },
  {
    name: "Battery Bank - Primary",
    status: "operational",
    capacity: "1,600 kWh",
    current: "1,245 kWh",
    efficiency: "78%",
    lastUpdate: "30 sec ago",
  },
  {
    name: "Grid Connection",
    status: "operational",
    capacity: "2,000 kW",
    current: "156 kW",
    efficiency: "8%",
    lastUpdate: "1 min ago",
  },
]

export function SystemStatus() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">System Status</h3>
        <p className="text-sm text-muted-foreground">Real-time monitoring of all energy sources</p>
      </div>
      <div className="space-y-3">
        {systems.map((system, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-accent transition-colors"
          >
            <div className="flex items-center gap-4">
              {system.status === "operational" && <CheckCircle2 className="h-5 w-5 text-success" />}
              {system.status === "warning" && <AlertTriangle className="h-5 w-5 text-warning" />}
              {system.status === "error" && <XCircle className="h-5 w-5 text-destructive" />}
              <div>
                <p className="text-sm font-medium text-foreground">{system.name}</p>
                <p className="text-xs text-muted-foreground">{system.lastUpdate}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{system.current}</p>
                <p className="text-xs text-muted-foreground">of {system.capacity}</p>
              </div>
              <div className="text-right min-w-[60px]">
                <Badge variant={system.status === "operational" ? "default" : "destructive"}>{system.efficiency}</Badge>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
