"use client"

import { createContext, useState, useEffect, type ReactNode } from "react"

export interface Item {
  id: string
  itemName: string
  category: string
  lostDate: string
  lastSeenLocation: string
  notes: string
  status: "lost" | "found"
  foundDate?: string
  foundLocation?: string
  foundNotes?: string
  foundImageURL?: string
}

interface ItemContextType {
  items: Item[]
  addItem: (item: Omit<Item, "id" | "status">) => void
  markAsFound: (id: string, foundData: any) => void
  loading: boolean
  error: string | null
}

export const ItemContext = createContext<ItemContextType | undefined>(undefined)

export function ItemProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load initial data from localStorage (fallback for Firebase)
  useEffect(() => {
    try {
      const stored = localStorage.getItem("findIt_items")
      if (stored) {
        setItems(JSON.parse(stored))
      } else {
        // Default sample data
        setItems([
          {
            id: "1",
            itemName: "Blue Water Bottle",
            category: "Accessories",
            lostDate: "2026-01-02",
            lastSeenLocation: "Library",
            notes: "Stainless steel with hiking sticker",
            status: "lost",
          },
          {
            id: "2",
            itemName: "Black Laptop Backpack",
            category: "Accessories",
            lostDate: "2026-01-01",
            lastSeenLocation: "Cafeteria",
            notes: "Contains important documents",
            status: "lost",
          },
          {
            id: "3",
            itemName: "Silver iPhone 13",
            category: "Electronics",
            lostDate: "2025-12-28",
            lastSeenLocation: "Gym",
            notes: "With blue protective case",
            status: "found",
            foundDate: "2025-12-30",
            foundLocation: "Lost & Found Counter",
            foundNotes: "Found by facility staff",
          },
        ])
      }
    } catch (err) {
      console.error("Error loading items:", err)
      setError("Failed to load items")
    } finally {
      setLoading(false)
    }
  }, [])

  // Save to localStorage whenever items change
  const saveItems = (newItems: Item[]) => {
    try {
      localStorage.setItem("findIt_items", JSON.stringify(newItems))
      setItems(newItems)
    } catch (err) {
      console.error("Error saving items:", err)
      setError("Failed to save items")
    }
  }

  const addItem = (item: Omit<Item, "id" | "status">) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      status: "lost",
    }
    saveItems([newItem, ...items])
  }

  const markAsFound = (id: string, foundData: any) => {
    const updated = items.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "found" as const,
            foundDate: foundData.foundDate,
            foundLocation: foundData.foundLocation,
            foundNotes: foundData.foundNotes,
            foundImageURL: foundData.foundImageURL,
          }
        : item,
    )
    saveItems(updated)
  }

  return <ItemContext.Provider value={{ items, addItem, markAsFound, loading, error }}>{children}</ItemContext.Provider>
}
