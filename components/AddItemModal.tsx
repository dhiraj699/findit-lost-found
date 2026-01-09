"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { X, AlertCircle } from "lucide-react"

interface AddItemModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (item: any) => void
}

export function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "Accessories",
    lostDate: new Date().toISOString().split("T")[0],
    lastSeenLocation: "",
    notes: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.itemName.trim()) newErrors.itemName = "Item name is required"
    if (!formData.lastSeenLocation.trim()) newErrors.lastSeenLocation = "Location is required"
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    // Simulate network delay
    setTimeout(() => {
      onAdd(formData)
      setFormData({
        itemName: "",
        category: "Accessories",
        lostDate: new Date().toISOString().split("T")[0],
        lastSeenLocation: "",
        notes: "",
      })
      setErrors({})
      setSubmitting(false)
      onClose()
    }, 500)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-md border-0 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Report Lost Item</h2>
            <button
              onClick={onClose}
              disabled={submitting}
              className="p-1 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Item Name *</Label>
              <Input
                value={formData.itemName}
                onChange={(e) => {
                  setFormData({ ...formData, itemName: e.target.value })
                  if (errors.itemName) setErrors({ ...errors, itemName: "" })
                }}
                placeholder="e.g., Blue Water Bottle"
                disabled={submitting}
              />
              {errors.itemName && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.itemName}
                </p>
              )}
            </div>

            <div>
              <Label>Category</Label>
              <select
                className="w-full px-3 py-2 border border-input rounded-lg bg-background disabled:opacity-50"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                disabled={submitting}
              >
                <option>Accessories</option>
                <option>Electronics</option>
                <option>Documents</option>
                <option>Keys</option>
                <option>Clothing</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <Label>Date Lost *</Label>
              <Input
                type="date"
                value={formData.lostDate}
                onChange={(e) => setFormData({ ...formData, lostDate: e.target.value })}
                disabled={submitting}
                required
              />
            </div>

            <div>
              <Label>Last Seen Location *</Label>
              <Input
                value={formData.lastSeenLocation}
                onChange={(e) => {
                  setFormData({ ...formData, lastSeenLocation: e.target.value })
                  if (errors.lastSeenLocation) setErrors({ ...errors, lastSeenLocation: "" })
                }}
                placeholder="e.g., Library"
                disabled={submitting}
              />
              {errors.lastSeenLocation && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.lastSeenLocation}
                </p>
              )}
            </div>

            <div>
              <Label>Additional Notes</Label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground resize-none disabled:opacity-50"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Describe the item in detail..."
                disabled={submitting}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 bg-transparent disabled:opacity-50"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-gradient-to-r from-primary to-accent disabled:opacity-50"
              >
                {submitting ? "Reporting..." : "Report Item"}
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
