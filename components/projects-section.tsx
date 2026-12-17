"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { projects, type ProjectMedia } from "@/lib/data"

const getYouTubeId = (url: string) => {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|watch\?v=|embed\/))([\w-]+)/)
  return match ? match[1] : null
}

const getYouTubeEmbedUrl = (url: string) => {
  const id = getYouTubeId(url)
  return id ? `https://www.youtube.com/embed/${id}` : url
}

const getYouTubeThumbnail = (url: string) => {
  const id = getYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
}

type LightboxState = {
  items: ProjectMedia[]
  index: number
  projectTitle: string
}

export function ProjectsSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const currentMedia = lightbox ? lightbox.items[lightbox.index] : null

  const stepMedia = (delta: number) => {
    if (!lightbox) return
    const nextIndex = (lightbox.index + delta + lightbox.items.length) % lightbox.items.length
    setLightbox({ ...lightbox, index: nextIndex })
  }

  return (
    <section id="projects" className="py-10 border-b border-border">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground">
          Selected Projects
        </h2>
        <span className="no-print text-xs text-muted-foreground">
          Click thumbnails to inspect
        </span>
      </div>

      <div className="space-y-9">
        {projects.map((project, index) => (
          <article
            key={index}
            className="cv-item grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-8"
          >
            <div className="font-mono text-xs text-muted-foreground md:pt-1">
              {project.year}
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <h3 className="text-[15px] font-semibold text-foreground leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {project.description}
                </p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="pt-1.5 space-y-1.5 text-sm text-muted-foreground pl-4 list-disc marker:text-border">
                    {project.highlights.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[11px] font-mono text-muted-foreground bg-secondary rounded border border-border/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.media && project.media.length > 0 && (
                <div className="no-print grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {project.media.map((item, mediaIndex) => {
                    const ytThumb = item.type === "youtube" ? getYouTubeThumbnail(item.src) : null
                    return (
                      <button
                        key={`${project.title}-${mediaIndex}`}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            items: project.media!,
                            index: mediaIndex,
                            projectTitle: project.title,
                          })
                        }
                        className="group relative aspect-[16/10] rounded-lg overflow-hidden border border-border bg-muted/40 hover:border-foreground/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                        title={item.alt}
                      >
                        {item.type === "image" ? (
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 640px) 180px, 45vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : item.type === "video" ? (
                          <video
                            src={item.src}
                            className="w-full h-full object-cover"
                            muted
                            autoPlay
                            loop
                            playsInline
                          />
                        ) : (
                          <>
                            <Image
                              src={ytThumb || ""}
                              alt={item.alt}
                              fill
                              sizes="(min-width: 640px) 180px, 45vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                              <span className="w-8 h-8 rounded-full bg-black/70 flex items-center justify-center">
                                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                              </span>
                            </div>
                          </>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <Dialog open={!!lightbox} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-zinc-950 border border-zinc-800 sm:rounded-xl">
          <DialogTitle className="sr-only">
            {currentMedia?.alt || lightbox?.projectTitle || "Project Media"}
          </DialogTitle>

          <div className="relative w-full h-[65vh] flex items-center justify-center bg-black">
            {currentMedia && (
              <>
                {currentMedia.type === "image" ? (
                  <Image
                    src={currentMedia.src}
                    alt={currentMedia.alt}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                ) : currentMedia.type === "video" ? (
                  <video
                    src={currentMedia.src}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    playsInline
                  />
                ) : (
                  <iframe
                    src={`${getYouTubeEmbedUrl(currentMedia.src)}?autoplay=1`}
                    title={currentMedia.alt}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </>
            )}

            {lightbox && lightbox.items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepMedia(-1)}
                  aria-label="Previous media"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-black/90 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepMedia(1)}
                  aria-label="Next media"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-black/90 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {currentMedia && lightbox && (
            <div className="px-4 py-3 flex items-center justify-between gap-4 bg-zinc-950 border-t border-zinc-800">
              <p className="text-xs sm:text-sm text-zinc-200 truncate">{currentMedia.alt}</p>
              {lightbox.items.length > 1 && (
                <span className="font-mono text-xs text-zinc-400 shrink-0">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
