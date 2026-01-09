"use client"

import { useContext } from "react"
import { ItemContext } from "@/context/ItemContext"
import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Lightbulb, AlertCircle } from "lucide-react"

export default function Insights() {
  const context = useContext(ItemContext)

  if (!context) {
    return <div>Loading...</div>
  }

  // Category stats
  const categoryData = context.items.reduce((acc: any, item: any) => {
    const existing = acc.find((x: any) => x.name === item.category)
    if (existing) {
      existing.value++
    } else {
      acc.push({ name: item.category, value: 1 })
    }
    return acc
  }, [])

  // Location stats
  const locationData = context.items.reduce((acc: any, item: any) => {
    const existing = acc.find((x: any) => x.name === item.lastSeenLocation)
    if (existing) {
      existing.count++
    } else {
      acc.push({ name: item.lastSeenLocation, count: 1 })
    }
    return acc
  }, [])

  const statusData = [
    { name: "Lost", value: context.items.filter((i) => i.status === "lost").length, fill: "#ef4444" },
    { name: "Found", value: context.items.filter((i) => i.status === "found").length, fill: "#22c55e" },
  ]

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const tips = [
    "Mark valuable items with your contact info to improve chances of recovery",
    "Take photos of items immediately - helps with verification and recognition",
    "Enable location tracking on personal items using bluetooth trackers",
    "Report lost items within 24 hours for best recovery outcomes",
    "Check Lost & Found counters regularly if an item is missing",
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Analytics & Insights</h2>
        <p className="text-muted-foreground mt-1">Smart insights about your lost items</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-0 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Total Items</p>
              <p className="text-3xl font-bold text-foreground mt-2">{context.items.length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400 opacity-20" />
          </div>
        </Card>

        <Card className="p-6 border-0 shadow-sm bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Still Lost</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {context.items.filter((i) => i.status === "lost").length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400 opacity-20" />
          </div>
        </Card>

        <Card className="p-6 border-0 shadow-sm bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Recovery Rate</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {context.items.length > 0
                  ? Math.round((context.items.filter((i) => i.status === "found").length / context.items.length) * 100)
                  : 0}
                %
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400 opacity-20" />
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      {context.items.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Pie Chart */}
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="font-semibold text-foreground mb-4">Items by Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Bar Chart */}
          {categoryData.length > 0 && (
            <Card className="p-6 border-0 shadow-sm">
              <h3 className="font-semibold text-foreground mb-4">Items by Category</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="var(--primary)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          )}
        </div>
      )}

      {/* Prevention Tips */}
      <Card className="p-6 border-0 shadow-sm bg-gradient-to-br from-primary/10 to-accent/10">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-accent" />
          Loss Prevention Tips
        </h3>
        <ul className="space-y-2">
          {tips.map((tip, idx) => (
            <li key={idx} className="flex gap-3 text-sm text-foreground">
              <span className="text-accent font-bold flex-shrink-0">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Top Hotspots */}
      {locationData.length > 0 && (
        <Card className="p-6 border-0 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4">Loss Hotspots</h3>
          <div className="space-y-2">
            {locationData
              .sort((a: any, b: any) => b.count - a.count)
              .slice(0, 5)
              .map((location: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                >
                  <span className="text-sm font-medium">{location.name}</span>
                  <span className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full">
                    {location.count} items
                  </span>
                </div>
              ))}
          </div>
        </Card>
      )}
    </div>
  )
}
