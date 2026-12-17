import Image from "next/image"
import { Download, Github, Mail, MapPin, Phone, Youtube } from "lucide-react"
import { heroData } from "@/lib/data"

export function HeroSection() {
  return (
    <section className="pt-4 pb-10 border-b border-border">
      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {heroData.role}
            </span>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium rounded-full bg-secondary text-foreground border border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {heroData.scholarship}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {heroData.name}
          </h1>

          <p className="text-[15px] leading-relaxed text-muted-foreground text-pretty">
            {heroData.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground/80" />
              Adelaide, SA, Australia
            </span>
            <a
              href="mailto:auth0004@flinders.edu.au"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-muted-foreground/80" />
              auth0004@flinders.edu.au
            </a>
            <a
              href="tel:+61428542612"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-muted-foreground/80" />
              +61 428 542 612
            </a>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2 pt-2">
            <a
              href={heroData.actions.secondary.href}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>
            <a
              href="https://github.com/kungslowjam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card text-foreground hover:bg-secondary transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="https://youtube.com/@KodeMind"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-border bg-card text-foreground hover:bg-secondary transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              YouTube
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden border border-border bg-secondary shadow-xs">
          <Image
            src={heroData.avatarUrl}
            alt={heroData.name}
            fill
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  )
}
