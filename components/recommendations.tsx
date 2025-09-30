import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp, Zap, AlertCircle } from "lucide-react"

const recommendations = [
  {
    title: "Reduce Grid Import",
    description: "Solar generation is at peak. Shift energy-intensive tasks to now.",
    impact: "High",
    savings: "₹2,400/day",
    icon: TrendingDown,
    color: "text-success",
  },
  {
    title: "Charge Battery",
    description: "Excess solar capacity available. Charge battery to 95%.",
    impact: "Medium",
    savings: "₹1,200/day",
    icon: TrendingUp,
    color: "text-primary",
  },
  {
    title: "Schedule HVAC",
    description: "Low wind expected at 8 PM. Pre-cool buildings now.",
    impact: "Medium",
    savings: "₹800/day",
    icon: Zap,
    color: "text-warning",
  },
  {
    title: "Maintenance Alert",
    description: "Wind Turbine - North efficiency below threshold.",
    impact: "Low",
    savings: "₹400/day",
    icon: AlertCircle,
    color: "text-destructive",
  },
]

export function Recommendations() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recommendations</h3>
        <p className="text-sm text-muted-foreground">AI-powered optimization insights</p>
      </div>
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="p-4 rounded-lg bg-secondary space-y-3">
            <div className="flex items-start gap-3">
              <rec.icon className={`h-5 w-5 mt-0.5 ${rec.color}`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground">{rec.title}</p>
                  <Badge variant="outline" className="text-xs">
                    {rec.impact}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-success">{rec.savings}</span>
                  <Button size="sm" variant="ghost" className="h-7 text-xs">
                    Apply
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
