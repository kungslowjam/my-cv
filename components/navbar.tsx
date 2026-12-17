"use client"

import { useState, useEffect } from "react"
import { Download, Menu, Moon, Printer, Sun, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { heroData, navLinks } from "@/lib/data"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("cv-theme", next ? "dark" : "light")
    } catch {}
  }

  return (
    <header
      className={cn(
        "no-print fixed top-0 inset-x-0 z-50 transition-all duration-200",
        isScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-background/70 backdrop-blur-sm border-b border-transparent",
      )}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity"
        >
          KA<span className="text-muted-foreground font-normal">.cv</span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => window.print()}
            title="Print / Save as PDF"
            aria-label="Print CV"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <a
            href={heroData.actions.secondary.href}
            download
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-foreground text-background hover:opacity-90 rounded-md transition-opacity"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle theme"
            aria-label="Toggle dark mode"
            className="inline-flex items-center justify-center w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors cursor-pointer"
          >
            {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="max-w-4xl mx-auto px-5 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
