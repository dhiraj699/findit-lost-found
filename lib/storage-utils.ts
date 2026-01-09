import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage"
import { storage } from "./firebase"

export async function uploadItemImage(file: File, itemId: string): Promise<string> {
  try {
    const timestamp = Date.now()
    const filename = `${itemId}_${timestamp}_${file.name}`
    const storageRef = ref(storage, `found-items/${filename}`)

    const snapshot = await uploadBytes(storageRef, file)
    const downloadURL = await getDownloadURL(snapshot.ref)

    return downloadURL
  } catch (error) {
    console.error("Error uploading image:", error)
    throw error
  }
}

export async function deleteItemImage(imageUrl: string): Promise<void> {
  try {
    const imageRef = ref(storage, imageUrl)
    await deleteObject(imageRef)
  } catch (error) {
    console.error("Error deleting image:", error)
    throw error
  }
}
