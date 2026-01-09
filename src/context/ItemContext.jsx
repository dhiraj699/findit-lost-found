"use client"

import { createContext, useState, useEffect } from "react"

export const ItemContext = createContext()

export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("lostFoundItems")
      if (saved) return JSON.parse(saved)
    } catch (err) {
      console.error("Error loading from localStorage:", err)
    }

    return [
      {
        id: "1",
        name: "iPhone 14 Pro",
        description: "Silver iPhone 14 Pro with blue case",
        category: "electronics",
        location: "Central Park",
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        status: "lost",
        createdAt: new Date().toISOString(),
        foundTime: null,
        imageUrl: "/placeholder.jpg",
      },
      {
        id: "2",
        name: "Black Wallet",
        description: "Leather wallet with ID cards",
        category: "accessories",
        location: "Coffee Shop Main St",
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        status: "found",
        createdAt: new Date().toISOString(),
        foundTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        imageUrl: "/placeholder.jpg",
      },
      {
        id: "3",
        name: "House Keys",
        description: "Silver keys with blue keychain",
        category: "accessories",
        location: "Bus Station",
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        status: "returned",
        createdAt: new Date().toISOString(),
        foundTime: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
        imageUrl: "/placeholder.jpg",
      },
    ]
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem("lostFoundItems", JSON.stringify(items))
  }, [items])

  const addItem = async (newItem) => {
    const item = {
      ...newItem,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      foundTime: null,
      imageUrl: "/placeholder.jpg",
    }
    setItems((prev) => [item, ...prev])
  }

  const updateItem = async (id, updates) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  const deleteItem = async (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <ItemContext.Provider value={{ items, loading, addItem, updateItem, deleteItem }}>{children}</ItemContext.Provider>
  )
}
