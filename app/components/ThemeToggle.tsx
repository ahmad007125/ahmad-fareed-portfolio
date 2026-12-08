'use client'

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

type ThemeToggleProps = {
  className?: string
  showLabel?: boolean
}

export default function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border/80 bg-card/70 text-foreground shadow-xs transition duration-150 hover:border-primary/45 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer whitespace-nowrap shrink-0",
        showLabel ? "md:h-12 md:w-12 h-auto md:py-0 py-2 px-4 text-sm font-medium" : "md:h-12 md:w-12 h-10 w-10",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
        )
      ) : (
        <Moon className="h-4 w-4 text-primary/70" aria-hidden="true" />
      )}
      {showLabel && (
        <span>{mounted ? (isDark ? "Light Mode" : "Dark Mode") : "Theme"}</span>
      )}
    </button>
  )
}
