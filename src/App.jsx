"use client"

import { useState, useContext } from "react"
import { AuthContext } from "./context/AuthContext"
import { ItemProvider } from "./context/ItemContext"
import Dashboard from "./components/Dashboard"
import Insights from "./components/Insights"
import AuthPage from "./components/AuthPage"
import { AuthProvider } from "./context/AuthProvider" // Declared AuthProvider here
import "./App.css"

function AppContent() {
  const { user, logout } = useContext(AuthContext)
  const [view, setView] = useState("dashboard")

  if (!user) {
    return <AuthPage />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FP</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent">
                Found-Project
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setView("dashboard")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    view === "dashboard"
                      ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setView("insights")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    view === "insights"
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  AI Insights
                </button>
              </div>

              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all font-medium text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fadeIn">{view === "dashboard" ? <Dashboard /> : <Insights />}</div>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <ItemProvider>
        <AppContent />
      </ItemProvider>
    </AuthProvider>
  )
}

export default App
