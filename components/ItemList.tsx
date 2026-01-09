"use client"

import { useState, useContext } from "react"
import { ItemCard } from "@/components/ItemCard"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { ItemContext } from "@/context/ItemContext"

interface ItemListProps {
  items: any[]
}

export function ItemList({ items }: ItemListProps) {
  const [filter, setFilter] = useState<"all" | "lost" | "found">("all")
  const [searchTerm, setSearchTerm] = useState("")
  const context = useContext(ItemContext)

  const filteredItems = items.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter
    const matchesSearch =
      item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.lastSeenLocation.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleMarkAsFound = (id: string, data: any) => {
    context?.markAsFound(id, data)
  }

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
      <Card className="p-4 border-0 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by item name or location..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {["all", "lost", "found"].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                onClick={() => setFilter(f as any)}
                className="capitalize"
              >
                {f === "all" ? "All Items" : f === "lost" ? "Lost" : "Found"}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} onMarkAsFound={handleMarkAsFound} />
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center border-0 shadow-sm">
          <p className="text-muted-foreground">No items found. {filter !== "all" && "Try changing filters."}</p>
        </Card>
      )}
    </div>
  )
}
