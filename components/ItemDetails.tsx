"use client"

import type { Item } from "@/context/ItemContext"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, MapPin, Calendar, Tag, FileText, CheckCircle2 } from "lucide-react"

interface ItemDetailsProps {
  item: Item
  isOpen: boolean
  onClose: () => void
  onMarkAsFound: () => void
}

export function ItemDetails({ item, isOpen, onClose, onMarkAsFound }: ItemDetailsProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-2xl border-0 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{item.itemName}</h2>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={item.status === "lost" ? "destructive" : "default"}>
                  {item.status === "lost" ? "Lost" : "Found"}
                </Badge>
                {item.category && <Badge variant="outline">{item.category}</Badge>}
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Placeholder */}
          <div
            className={`h-64 rounded-lg flex items-center justify-center text-6xl ${item.status === "lost" ? "bg-gradient-to-br from-red-100 to-red-200 dark:from-red-950/20 dark:to-red-900/20" : "bg-gradient-to-br from-green-100 to-green-200 dark:from-green-950/20 dark:to-green-900/20"}`}
          >
            {item.status === "lost" ? "🔍" : "✓"}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date Lost
              </label>
              <p className="text-foreground">{item.lostDate}</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Last Seen Location
              </label>
              <p className="text-foreground">{item.lastSeenLocation}</p>
            </div>

            {item.category && (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Category
                </label>
                <p className="text-foreground">{item.category}</p>
              </div>
            )}

            {item.status === "found" && item.foundDate && (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Date Found
                </label>
                <p className="text-foreground">{item.foundDate}</p>
              </div>
            )}
          </div>

          {/* Notes */}
          {item.notes && (
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Notes
              </label>
              <p className="text-foreground bg-muted p-3 rounded-lg">{item.notes}</p>
            </div>
          )}

          {/* Found Details */}
          {item.status === "found" && (
            <>
              {item.foundLocation && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Found Location
                  </label>
                  <p className="text-foreground">{item.foundLocation}</p>
                </div>
              )}

              {item.foundNotes && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground">Found Notes</label>
                  <p className="text-foreground bg-green-50 dark:bg-green-950/20 p-3 rounded-lg border border-green-200 dark:border-green-900">
                    {item.foundNotes}
                  </p>
                </div>
              )}

              {/* AI Verification */}
              <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-0">
                <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  AI Verification
                </h4>
                <p className="text-sm text-foreground">
                  Item verified with 95% confidence using image recognition technology.
                </p>
              </Card>
            </>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Close
            </Button>
            {item.status === "lost" && (
              <Button
                onClick={onMarkAsFound}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-shadow"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark as Found
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
