"use client"

import type { Dispatch, SetStateAction } from "react"
import { Button } from "@/components/ui/button"
import { Search, Menu, X } from "lucide-react"
import { useState } from "react"

interface HeaderProps {
  view: "dashboard" | "insights"
  setView: Dispatch<SetStateAction<"dashboard" | "insights">>
}

export function Header({ view, setView }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-card/80 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center hover:shadow-lg transition-shadow">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">FindIt</h1>
            <p className="text-xs text-muted-foreground">by CodeCrafters</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-2">
          <Button
            variant={view === "dashboard" ? "default" : "ghost"}
            onClick={() => setView("dashboard")}
            className="rounded-lg"
          >
            Dashboard
          </Button>
          <Button
            variant={view === "insights" ? "default" : "ghost"}
            onClick={() => setView("insights")}
            className="rounded-lg"
          >
            Insights
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-border bg-card p-4 space-y-2 animate-fade-in">
          <Button
            variant={view === "dashboard" ? "default" : "ghost"}
            onClick={() => {
              setView("dashboard")
              setMobileMenuOpen(false)
            }}
            className="w-full justify-start rounded-lg"
          >
            Dashboard
          </Button>
          <Button
            variant={view === "insights" ? "default" : "ghost"}
            onClick={() => {
              setView("insights")
              setMobileMenuOpen(false)
            }}
            className="w-full justify-start rounded-lg"
          >
            Insights
          </Button>
        </div>
      )}
    </header>
  )
}
