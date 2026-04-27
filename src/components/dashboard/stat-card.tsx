import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  description?: string
  trend?: {
    value: string
    positive: boolean
  }
  className?: string
}

export function StatCard({ title, value, icon: Icon, description, trend, className }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden border-none shadow-md", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
            <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
            {(description || trend) && (
              <div className="mt-1 flex items-center gap-2">
                {trend && (
                  <span className={cn(
                    "text-xs font-semibold px-1.5 py-0.5 rounded-sm",
                    trend.positive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  )}>
                    {trend.positive ? "+" : "-"}{trend.value}
                  </span>
                )}
                {description && <p className="text-xs text-muted-foreground">{description}</p>}
              </div>
            )}
          </div>
          <div className="bg-primary/5 p-3 rounded-full">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}