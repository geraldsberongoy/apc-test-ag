"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "./ThemeToggle"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isHome = pathname === "/"

  const navLinks = [
    { name: "About", href: isHome ? "#about" : "/#about" },
    { name: "Skills", href: isHome ? "#skills" : "/#skills" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Leadership", href: isHome ? "#leadership" : "/#leadership" },
    { name: "Contact", href: isHome ? "#contact" : "/#contact" },
  ]

  const activeClass = (path: string) => {
    if (pathname === path) return "text-emerald-500 dark:text-emerald-400 font-semibold"
    return "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium"
  }

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
            <span className="font-bold text-white dark:text-black text-sm">AG</span>
          </div>
          <span className="font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:opacity-80 transition-opacity">
            Gerald S. Berongoy
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm transition-colors duration-200 ${activeClass(link.href)}`}
            >
              {link.name}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile Header Elements */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (with slide-down animation) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md animate-slide-down">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm py-2 border-b border-zinc-200/20 dark:border-zinc-800/20 transition-colors ${activeClass(
                  link.href
                )}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
