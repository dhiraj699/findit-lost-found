"use client"

import { useState, useContext } from "react"
import { ItemContext } from "../context/ItemContext"

export default function MarkAsFoundModal({ item, isOpen, onClose }) {
  const { updateItem } = useContext(ItemContext)
  const [formData, setFormData] = useState({
    verificationImage: null,
    foundLocation: "",
    foundDate: new Date().toISOString().split("T")[0],
    notes: "",
    status: "found",
  })
  const [loading, setLoading] = useState(false)
  const [verifying, setVerifying] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    setFormData((prev) => ({ ...prev, verificationImage: e.target.files?.[0] }))
  }

  const handleVerifyImage = async () => {
    if (!formData.verificationImage) return
    setVerifying(true)
    try {
      // Simulated AI verification
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert("Image verified successfully!")
    } finally {
      setVerifying(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (updateItem) {
        await updateItem(item.id, {
          status: "found",
          foundLocation: formData.foundLocation,
          foundDate: formData.foundDate,
          notes: formData.notes,
        })
      }
      onClose()
    } catch (err) {
      console.error("Error marking item as found:", err)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scaleIn">
        <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
          <h2 className="text-xl font-bold text-white">Mark as Found</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Verification Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
            />
            {formData.verificationImage && (
              <button
                type="button"
                onClick={handleVerifyImage}
                disabled={verifying}
                className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
              >
                {verifying ? "Verifying..." : "Verify with AI"}
              </button>
            )}
          </div>

          <input
            type="text"
            name="foundLocation"
            placeholder="Where was it found?"
            value={formData.foundLocation}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="date"
            name="foundDate"
            value={formData.foundDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <textarea
            name="notes"
            placeholder="Additional notes..."
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 font-medium"
            >
              {loading ? "Marking..." : "Confirm Found"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
