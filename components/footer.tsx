import { footerData } from "@/lib/data"

export function Footer() {
  return (
    <footer className="no-print border-t border-border">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} {footerData.copyrightName}</p>
        <p className="font-mono text-[11px]">Built with Next.js · Print-ready CV</p>
      </div>
    </footer>
  )
}
