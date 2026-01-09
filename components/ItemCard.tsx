"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Tag } from "lucide-react"
import { ItemDetails } from "@/components/ItemDetails"
import { MarkAsFoundModal } from "@/components/MarkAsFoundModal"

interface ItemCardProps {
  item: any
  onMarkAsFound?: (id: string, data: any) => void
}

export function ItemCard({ item, onMarkAsFound }: ItemCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [showMarkAsFound, setShowMarkAsFound] = useState(false)
  const isLost = item.status === "lost"

  const handleMarkAsFound = (data: any) => {
    onMarkAsFound?.(item.id, data)
    setShowMarkAsFound(false)
  }

  return (
    <>
      <Card className="overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer">
        {/* Image Placeholder */}
        <div
          className={`h-40 ${isLost ? "bg-gradient-to-br from-red-100 to-red-200 dark:from-red-950/20 dark:to-red-900/20" : "bg-gradient-to-br from-green-100 to-green-200 dark:from-green-950/20 dark:to-green-900/20"} flex items-center justify-center group-hover:scale-105 transition-transform`}
          onClick={() => setShowDetails(true)}
        >
          <div className="text-4xl">{item.emoji || (isLost ? "🔍" : "✓")}</div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="font-semibold text-foreground text-lg line-clamp-2 cursor-pointer hover:text-primary transition-colors"
              onClick={() => setShowDetails(true)}
            >
              {item.itemName}
            </h3>
            <Badge variant={isLost ? "destructive" : "default"} className="flex-shrink-0">
              {isLost ? "Lost" : "Found"}
            </Badge>
          </div>

          {/* Category */}
          {item.category && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Tag className="w-4 h-4" />
              <span>{item.category}</span>
            </div>
          )}

          {/* Location */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="line-clamp-1">{item.lastSeenLocation}</span>
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="w-4 h-4" />
            <span>{item.lostDate}</span>
          </div>

          {/* Notes */}
          {item.notes && <p className="text-sm text-muted-foreground line-clamp-2 italic">{item.notes}</p>}

          {/* Action Buttons */}
          <div className="pt-2 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowDetails(true)} className="flex-1 text-xs">
              View Details
            </Button>
            {isLost && (
              <Button
                size="sm"
                onClick={() => setShowMarkAsFound(true)}
                className="flex-1 text-xs bg-gradient-to-r from-primary to-accent"
              >
                Found It
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Details Modal */}
      <ItemDetails
        item={item}
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        onMarkAsFound={() => {
          setShowDetails(false)
          setShowMarkAsFound(true)
        }}
      />

      {/* Mark as Found Modal */}
      <MarkAsFoundModal
        isOpen={showMarkAsFound}
        onClose={() => setShowMarkAsFound(false)}
        onSubmit={handleMarkAsFound}
        itemName={item.itemName}
      />
    </>
  )
}
