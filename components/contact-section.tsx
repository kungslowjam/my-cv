"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { contactInfo } from "@/lib/data"

export function ContactSection() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null)

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedValue(value)
      setTimeout(() => setCopiedValue(null), 1800)
    } catch {}
  }

  return (
    <section id="contact" className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 md:gap-8">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground md:pt-1">
          Contact
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contactInfo.map((item) => {
            const Icon = item.icon
            const isEmail = item.href?.startsWith("mailto:")
            const isExternal = item.href?.startsWith("http")
            const isCopied = copiedValue === item.value

            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-border bg-card"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm font-medium text-foreground hover:underline truncate block"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>

                {isEmail ? (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.value)}
                    title="Copy email"
                    aria-label={`Copy ${item.value}`}
                    className="no-print p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                ) : isExternal && item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.label}`}
                    className="no-print p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
