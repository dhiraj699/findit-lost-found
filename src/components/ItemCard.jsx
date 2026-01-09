"use client"

import { useState } from "react"
import ItemDetails from "./ItemDetails"

export default function ItemCard({ item }) {
  const [showDetails, setShowDetails] = useState(false)

  const statusColors = {
    lost: "bg-red-50 text-red-700 border-red-200",
    found: "bg-green-50 text-green-700 border-green-200",
    returned: "bg-teal-50 text-teal-700 border-teal-200",
  }

  const getTimeSince = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor((diffMs / (1000 * 60 * 60)) % 24)

    if (diffDays > 0) return `${diffDays}d ago`
    if (diffHours > 0) return `${diffHours}h ago`
    return "Just now"
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover animate-slideUp group">
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {item.imageUrl ? (
            <img
              src={item.imageUrl || "/placeholder.svg"}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">📦</div>
          )}
          <div
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[item.status]}`}
          >
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">{item.name}</h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>

          <div className="space-y-2 mb-4 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <span>📍</span>
              <span className="text-gray-600">{item.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <span>📅</span>
              <span className="text-gray-600">{new Date(item.date).toLocaleDateString()}</span>
            </div>
            {item.foundTime && (
              <div className="flex items-center gap-2 text-teal-700 bg-teal-50 p-2 rounded-lg">
                <span>✓ Found</span>
                <span className="font-medium">{getTimeSince(item.foundTime)}</span>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowDetails(true)}
            className="w-full px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all font-medium text-sm"
          >
            View Details
          </button>
        </div>
      </div>

      {showDetails && <ItemDetails item={item} isOpen={showDetails} onClose={() => setShowDetails(false)} />}
    </>
  )
}
