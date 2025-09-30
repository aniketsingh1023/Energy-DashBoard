import { Card } from "@/components/ui/card"
import { Cloud, CloudRain, Sun, Wind } from "lucide-react"

const forecast = [
  { time: "Now", temp: 32, condition: "sunny", wind: 12, solar: 95, icon: Sun },
  { time: "14:00", temp: 34, condition: "sunny", wind: 15, solar: 92, icon: Sun },
  { time: "16:00", temp: 33, condition: "partly-cloudy", wind: 18, solar: 75, icon: Cloud },
  { time: "18:00", temp: 30, condition: "cloudy", wind: 20, solar: 45, icon: Cloud },
  { time: "20:00", temp: 27, condition: "rain", wind: 22, solar: 10, icon: CloudRain },
]

export function WeatherForecast() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Weather Forecast</h3>
        <p className="text-sm text-muted-foreground">Impact on renewable generation</p>
      </div>
      <div className="space-y-4">
        {forecast.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary">
            <div className="flex items-center gap-4">
              <item.icon className="h-8 w-8 text-warning" />
              <div>
                <p className="text-sm font-medium text-foreground">{item.time}</p>
                <p className="text-xs text-muted-foreground">{item.condition}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{item.temp}°C</p>
                <p className="text-xs text-muted-foreground">Temperature</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Wind className="h-3 w-3 text-chart-4" />
                  <p className="text-sm font-medium text-foreground">{item.wind} km/h</p>
                </div>
                <p className="text-xs text-muted-foreground">Wind Speed</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-warning">{item.solar}%</p>
                <p className="text-xs text-muted-foreground">Solar Potential</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
