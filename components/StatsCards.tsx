"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  items: any[]
}

export function StatsCards({ items }: StatsCardsProps) {
  const lostCount = items.filter((i) => i.status === "lost").length
  const foundCount = items.filter((i) => i.status === "found").length
  const recoveryRate = items.length > 0 ? Math.round((foundCount / items.length) * 100) : 0

  const stats = [
    {
      label: "Lost Items",
      value: lostCount,
      icon: AlertCircle,
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50 dark:bg-red-950/20",
    },
    {
      label: "Items Found",
      value: foundCount,
      icon: CheckCircle2,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/20",
    },
    {
      label: "Recovery Rate",
      value: `${recoveryRate}%`,
      icon: TrendingUp,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/20",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className={`p-6 border-0 shadow-sm hover:shadow-md transition-shadow ${stat.bgColor}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
              </div>
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
