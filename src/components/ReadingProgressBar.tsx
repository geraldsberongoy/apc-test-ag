"use client"

import { useEffect, useState } from "react"

export function ReadingProgressBar() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight > 0) {
        const scrolled = (window.scrollY / scrollHeight) * 100
        setWidth(scrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50 bg-zinc-200/50 dark:bg-zinc-800/50 pointer-events-none">
      <div 
        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-75"
        style={{ width: `${width}%` }}
      />
    </div>
  )
}
