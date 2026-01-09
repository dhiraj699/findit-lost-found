"use client"

import { useContext, useMemo } from "react"
import { ItemContext } from "../context/ItemContext"

export default function Insights() {
  const { items } = useContext(ItemContext)

  const analytics = useMemo(() => {
    const statusBreakdown = {
      lost: items.filter((i) => i.status === "lost").length,
      found: items.filter((i) => i.status === "found").length,
      returned: items.filter((i) => i.status === "returned").length,
    }

    const categoryBreakdown = {}
    items.forEach((item) => {
      categoryBreakdown[item.category] = (categoryBreakdown[item.category] || 0) + 1
    })

    const locationHotspots = {}
    items.forEach((item) => {
      locationHotspots[item.location] = (locationHotspots[item.location] || 0) + 1
    })

    const recoveryRate =
      items.length > 0
        ? Math.round((statusBreakdown.returned / (statusBreakdown.lost + statusBreakdown.found)) * 100)
        : 0

    return { statusBreakdown, categoryBreakdown, locationHotspots, recoveryRate }
  }, [items])

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Status Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-50 rounded-lg p-6 border border-red-200">
            <p className="text-red-600 font-medium">Lost Items</p>
            <p className="text-4xl font-bold text-red-700 mt-2">{analytics.statusBreakdown.lost}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <p className="text-green-600 font-medium">Found Items</p>
            <p className="text-4xl font-bold text-green-700 mt-2">{analytics.statusBreakdown.found}</p>
          </div>
          <div className="bg-teal-50 rounded-lg p-6 border border-teal-200">
            <p className="text-teal-600 font-medium">Returned</p>
            <p className="text-4xl font-bold text-teal-700 mt-2">{analytics.statusBreakdown.returned}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Items by Category</h2>
        <div className="space-y-3">
          {Object.entries(analytics.categoryBreakdown).map(([category, count]) => (
            <div key={category} className="flex items-center justify-between">
              <span className="text-gray-700 font-medium capitalize">{category}</span>
              <div className="flex items-center gap-3">
                <div className="w-48 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full"
                    style={{ width: `${(count / items.length) * 100}%` }}
                  ></div>
                </div>
                <span className="text-gray-600 font-semibold w-8 text-right">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Hotspot Locations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(analytics.locationHotspots)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([location, count]) => (
              <div key={location} className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <p className="text-orange-700 font-semibold text-lg">{location}</p>
                <p className="text-orange-600 text-sm mt-1">
                  {count} item{count !== 1 ? "s" : ""} lost here
                </p>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-sm border border-purple-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">AI Insights</h2>
        <div className="space-y-4 text-gray-700">
          <p>
            ✓ Recovery Rate: <span className="font-bold text-teal-600">{analytics.recoveryRate}%</span>
          </p>
          <p>
            ✓ Most lost category:{" "}
            <span className="font-bold text-orange-600">
              {Object.entries(analytics.categoryBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
            </span>
          </p>
          <p>
            ✓ Hottest location:{" "}
            <span className="font-bold text-red-600">
              {Object.entries(analytics.locationHotspots).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
