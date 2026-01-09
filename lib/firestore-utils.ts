import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, orderBy } from "firebase/firestore"
import { db } from "./firebase"

export interface Item {
  id?: string
  userId?: string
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
  visionResult?: {
    detectedObjects: string[]
    topLabel: string
    confidence: number
    matchesItem: boolean
  }
  createdAt?: number
  updatedAt?: number
}

// Add a new lost item
export async function addLostItem(item: Omit<Item, "id" | "status">, userId?: string): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, "items"), {
      ...item,
      userId,
      status: "lost",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    })
    return docRef.id
  } catch (error) {
    console.error("Error adding item:", error)
    throw error
  }
}

// Get all items for a user
export async function getUserItems(userId?: string): Promise<Item[]> {
  try {
    let q
    if (userId) {
      q = query(collection(db, "items"), where("userId", "==", userId), orderBy("createdAt", "desc"))
    } else {
      q = query(collection(db, "items"), orderBy("createdAt", "desc"))
    }

    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Item[]
  } catch (error) {
    console.error("Error fetching items:", error)
    throw error
  }
}

// Get items by status
export async function getItemsByStatus(status: "lost" | "found"): Promise<Item[]> {
  try {
    const q = query(collection(db, "items"), where("status", "==", status), orderBy("createdAt", "desc"))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Item[]
  } catch (error) {
    console.error("Error fetching items by status:", error)
    throw error
  }
}

// Mark item as found
export async function markItemAsFound(
  itemId: string,
  foundData: {
    foundDate: string
    foundLocation: string
    foundNotes: string
    foundImageURL: string
    visionResult?: any
  },
): Promise<void> {
  try {
    const itemRef = doc(db, "items", itemId)
    await updateDoc(itemRef, {
      status: "found",
      foundDate: foundData.foundDate,
      foundLocation: foundData.foundLocation,
      foundNotes: foundData.foundNotes,
      foundImageURL: foundData.foundImageURL,
      visionResult: foundData.visionResult,
      updatedAt: Date.now(),
    })
  } catch (error) {
    console.error("Error marking item as found:", error)
    throw error
  }
}

// Delete item
export async function deleteItem(itemId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "items", itemId))
  } catch (error) {
    console.error("Error deleting item:", error)
    throw error
  }
}

// Update item
export async function updateItem(itemId: string, updates: Partial<Item>): Promise<void> {
  try {
    const itemRef = doc(db, "items", itemId)
    await updateDoc(itemRef, {
      ...updates,
      updatedAt: Date.now(),
    })
  } catch (error) {
    console.error("Error updating item:", error)
    throw error
  }
}
