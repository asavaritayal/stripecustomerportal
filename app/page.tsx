"use client"

import { useState } from "react"
import { ModeToolbar } from "@/components/mode-toolbar"
import { PortalView } from "@/components/portal-view"
import { SettingsView } from "@/components/settings-view"

export default function HomePage() {
  const [mode, setMode] = useState<"portal" | "settings">("portal")

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Customer Portal
          </h1>
          <ModeToolbar activeMode={mode} onModeChange={setMode} />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        {mode === "portal" ? <PortalView /> : <SettingsView />}
      </main>
    </div>
  )
}
