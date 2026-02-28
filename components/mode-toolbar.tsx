"use client"

import { LayoutDashboard, Settings } from "lucide-react"

type Mode = "portal" | "settings"

interface ModeToolbarProps {
  activeMode: Mode
  onModeChange: (mode: Mode) => void
}

export function ModeToolbar({ activeMode, onModeChange }: ModeToolbarProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
      <button
        onClick={() => onModeChange("portal")}
        className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
          activeMode === "portal"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={activeMode === "portal"}
      >
        <LayoutDashboard className="h-4 w-4" />
        Portal
      </button>
      <button
        onClick={() => onModeChange("settings")}
        className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
          activeMode === "settings"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={activeMode === "settings"}
      >
        <Settings className="h-4 w-4" />
        Settings
      </button>
    </div>
  )
}
