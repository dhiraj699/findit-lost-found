"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Upload, Check } from "lucide-react"

interface MarkAsFoundModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  itemName: string
}

export function MarkAsFoundModal({ isOpen, onClose, onSubmit, itemName }: MarkAsFoundModalProps) {
  const [formData, setFormData] = useState({
    foundDate: new Date().toISOString().split("T")[0],
    foundLocation: "",
    foundNotes: "",
  })
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [verified, setVerified] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    // Simulate image upload
    setTimeout(() => {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
        setUploading(false)
        // Auto-verify after upload
        handleVerify()
      }
      reader.readAsDataURL(file)
    }, 1000)
  }

  const handleVerify = async () => {
    setVerifying(true)
    // Simulate AI verification
    setTimeout(() => {
      setVerifying(false)
      setVerified(true)
    }, 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!verified) return

    onSubmit({
      ...formData,
      foundImageURL: uploadedImage,
    })

    // Reset
    setFormData({
      foundDate: new Date().toISOString().split("T")[0],
      foundLocation: "",
      foundNotes: "",
    })
    setUploadedImage(null)
    setVerified(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-md border-0 shadow-2xl">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Mark as Found</h2>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-muted-foreground">Reporting found item: {itemName}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Image Upload */}
            <div>
              <Label className="block mb-2">Upload Photo *</Label>
              {!uploadedImage ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted transition-colors"
                >
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setUploadedImage(null)
                      setVerified(false)
                    }}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground p-1 rounded hover:opacity-90"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Verification Status */}
                  {verifying && (
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                        <p className="text-xs">AI Verifying...</p>
                      </div>
                    </div>
                  )}

                  {verified && (
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Verified
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Date Found */}
            <div>
              <Label>Date Found *</Label>
              <Input
                type="date"
                value={formData.foundDate}
                onChange={(e) => setFormData({ ...formData, foundDate: e.target.value })}
                required
              />
            </div>

            {/* Location Found */}
            <div>
              <Label>Location Found *</Label>
              <Input
                value={formData.foundLocation}
                onChange={(e) => setFormData({ ...formData, foundLocation: e.target.value })}
                placeholder="Where was it found?"
                required
              />
            </div>

            {/* Additional Notes */}
            <div>
              <Label>Additional Notes</Label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground resize-none"
                rows={3}
                value={formData.foundNotes}
                onChange={(e) => setFormData({ ...formData, foundNotes: e.target.value })}
                placeholder="Any additional information..."
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!verified || uploading || verifying}
                className="flex-1 bg-gradient-to-r from-primary to-accent disabled:opacity-50"
              >
                {uploading || verifying ? "Processing..." : "Confirm Found"}
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
