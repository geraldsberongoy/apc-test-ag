"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative p-2 rounded-lg border border-zinc-200/50 dark:border-zinc-800/50 bg-white/20 dark:bg-zinc-900/20 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300 overflow-hidden cursor-pointer"
      aria-label="Toggle Theme"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {/* Sun Icon (displays when resolvedTheme is dark, transitions smoothly) */}
        <Sun className="w-5 h-5 absolute transform transition-all duration-500 ease-out dark:scale-100 dark:rotate-0 scale-0 rotate-90 text-amber-500" />
        
        {/* Moon Icon (displays when resolvedTheme is light, transitions smoothly) */}
        <Moon className="w-5 h-5 absolute transform transition-all duration-500 ease-out dark:scale-0 dark:rotate-90 scale-100 rotate-0 text-violet-600 dark:text-violet-400" />
      </div>
    </button>
  )
}
