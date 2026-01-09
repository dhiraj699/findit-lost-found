"use client"

import { useContext, useState } from "react"
import { ItemContext } from "@/context/ItemContext"
import { StatsCards } from "@/components/StatsCards"
import { ItemList } from "@/components/ItemList"
import { AddItemModal } from "@/components/AddItemModal"
import { Button } from "@/components/ui/button"
import { Plus, AlertCircle, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function Dashboard() {
  const context = useContext(ItemContext)
  const [showAddModal, setShowAddModal] = useState(false)

  if (!context) {
    return <div>Loading...</div>
  }

  if (context.error) {
    return (
      <Card className="p-6 border-0 shadow-sm bg-red-50 dark:bg-red-950/20 flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-red-600" />
        <div>
          <h3 className="font-semibold text-red-600">Error Loading Items</h3>
          <p className="text-sm text-red-500">{context.error}</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600 p-8 shadow-xl">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))]" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              <h2 className="text-3xl font-bold text-white">Dashboard</h2>
            </div>
            <p className="text-purple-100 max-w-md">
              Manage your lost and found items with ease. Track, report, and recover items efficiently.
            </p>
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            className="gap-2 bg-white text-purple-600 hover:bg-purple-50 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto font-semibold"
          >
            <Plus className="w-5 h-5" />
            Report Lost Item
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards items={context.items} />

      {/* Items List */}
      <ItemList items={context.items} />

      {/* Add Item Modal */}
      {showAddModal && (
        <AddItemModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onAdd={context.addItem} />
      )}
    </div>
  )
}
