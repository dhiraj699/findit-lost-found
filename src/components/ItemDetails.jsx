"use client"

import { useState } from "react"
import MarkAsFoundModal from "./MarkAsFoundModal"

export default function ItemDetails({ item, isOpen, onClose }) {
  const [showMarkAsFound, setShowMarkAsFound] = useState(false)

  if (!isOpen || !item) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scaleIn">
          <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
            {item.imageUrl && (
              <img src={item.imageUrl || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            )}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 shadow-lg"
            >
              ✕
            </button>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-3xl font-bold text-gray-900">{item.name}</h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold border ${
                    item.status === "lost"
                      ? "bg-red-50 text-red-700 border-red-200"
                      : item.status === "found"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-teal-50 text-teal-700 border-teal-200"
                  }`}
                >
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="text-lg font-semibold text-gray-900">{item.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="text-lg font-semibold text-gray-900">{item.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="text-lg font-semibold text-gray-900">{new Date(item.date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Reported</p>
                <p className="text-lg font-semibold text-gray-900">
                  {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-all"
              >
                Close
              </button>
              {item.status === "lost" && (
                <button
                  onClick={() => setShowMarkAsFound(true)}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/30 font-medium transition-all"
                >
                  Found It!
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showMarkAsFound && (
        <MarkAsFoundModal item={item} isOpen={showMarkAsFound} onClose={() => setShowMarkAsFound(false)} />
      )}
    </>
  )
}
