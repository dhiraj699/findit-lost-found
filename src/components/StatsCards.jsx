export default function StatsCards({ items }) {
  const lostCount = items.filter((i) => i.status === "lost").length
  const foundCount = items.filter((i) => i.status === "found").length
  const returnedCount = items.filter((i) => i.status === "returned").length
  const recoveryRate = items.length > 0 ? Math.round((returnedCount / (lostCount + foundCount)) * 100) : 0

  const stats = [
    {
      label: "Lost Items",
      value: lostCount,
      icon: "📍",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
    },
    {
      label: "Found Items",
      value: foundCount,
      icon: "✓",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Returned",
      value: returnedCount,
      icon: "🎯",
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      label: "Recovery Rate",
      value: `${recoveryRate}%`,
      icon: "📊",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={`${stat.bgColor} rounded-xl p-6 border border-gray-100 card-hover animate-slideUp`}
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mt-2`}>
                {stat.value}
              </p>
            </div>
            <span className="text-4xl opacity-50">{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
