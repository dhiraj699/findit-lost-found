"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ItemProvider } from "@/context/ItemContext"
import Dashboard from "@/components/Dashboard"
import Insights from "@/components/Insights"
import { Header } from "@/components/Header"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [view, setView] = useState<"dashboard" | "insights">("dashboard")

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (!parsedUser.isAuthenticated) {
      router.push("/")
      return
    }

    setUser(parsedUser)
    setIsLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-gray-100 dark:from-slate-900 dark:via-purple-950 dark:to-slate-800">
      <Header view={view} setView={setView} />

      {/* User Info and Logout Header */}
      <header className="border-b border-border/40 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">{user.name}</h2>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="gap-2 bg-transparent hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/20"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Dashboard or Insights Content */}
      <main className="container mx-auto px-4 py-8">
        <ItemProvider>{view === "dashboard" ? <Dashboard /> : <Insights />}</ItemProvider>
      </main>
    </div>
  )
}
