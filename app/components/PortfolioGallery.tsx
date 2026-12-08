'use client'

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Eye, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { portfolioProjects, type PortfolioCategory, type PortfolioProject } from "@/app/lib/portfolio"
import { PortfolioCard } from "./PortfolioCard"
import { Button } from "@/components/ui/button"

type FilterOption = "all" | PortfolioCategory

const filterTabs: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Web Design & Dev" },
  { id: "graphic", label: "Graphic Design" },
  { id: "caricature", label: "Caricature & Art" },
]

type PortfolioGalleryProps = {
  initialCategory?: FilterOption
  limit?: number
  showVisualHighlights?: boolean
}

export default function PortfolioGallery({
  initialCategory = "all",
  limit,
  showVisualHighlights = true,
}: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>(initialCategory)
  const [lightboxProject, setLightboxProject] = useState<PortfolioProject | null>(null)

  useEffect(() => {
    setActiveFilter(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxProject(null)
    }
    if (lightboxProject) {
      window.addEventListener("keydown", onKeyDown)
    }
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxProject])

  const filtered =
    activeFilter === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter)

  const displayedProjects = limit ? filtered.slice(0, limit) : filtered

  const visualSamples = portfolioProjects.filter(
    (p) => p.category === "graphic" || p.category === "caricature"
  )

  return (
    <div className="flex flex-col gap-10">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {filterTabs.map((tab) => {
          const active = activeFilter === tab.id
          const count =
            tab.id === "all"
              ? portfolioProjects.length
              : portfolioProjects.filter((p) => p.category === tab.id).length

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition whitespace-nowrap cursor-pointer sm:text-sm",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border/70 bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "text-xs tabular-nums",
                  active ? "text-primary-foreground/80" : "text-muted-foreground/70"
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Quick Visual Gallery Strip for Graphic & Caricature Art */}
      {showVisualHighlights && (activeFilter === "all" || activeFilter !== "web") && (
        <div className="rounded-3xl border border-border/60 bg-body/60 p-6 md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
                Visual Showcase
              </p>
              <h2 className="mt-1 text-xl font-semibold text-foreground md:text-2xl">
                Branding, Print &amp; Custom Caricature Gallery
              </h2>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Click any piece to inspect full resolution or explore its case study.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visualSamples
              .filter((p) => activeFilter === "all" || p.category === activeFilter)
              .map((item) => (
                <div
                  key={item.slug}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 shadow-sm transition hover:border-primary/40 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxProject(item)}
                    className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                    aria-label={`Preview ${item.title}`}
                  >
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3.5 py-1.5 text-xs font-medium text-foreground shadow">
                        <Eye className="h-3.5 w-3.5 text-primary" />
                        Quick Preview
                      </span>
                    </div>
                  </button>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="text-xs text-primary">
                        {item.category === "graphic" ? "Graphic Design" : "Caricature & Art"} · {item.year}
                      </p>
                      <h3 className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="shrink-0 rounded-full border border-border/70 p-2 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                      aria-label={`Open ${item.title} details`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Case Study Cards */}
      <div className="flex flex-col gap-8 md:gap-10">
        {displayedProjects.map((project, index) => (
          <PortfolioCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-primary">
                  {lightboxProject.industry} · {lightboxProject.year}
                </p>
                <h3 className="text-lg font-semibold text-foreground">
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="rounded-full border border-border p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground cursor-pointer"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full max-h-[60vh] bg-body">
              <Image
                src={lightboxProject.heroImage}
                alt={lightboxProject.title}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-border/60 p-6 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm text-muted-foreground">{lightboxProject.summary}</p>
              <div className="flex shrink-0 gap-2">
                <Button asChild className="rounded-full">
                  <Link href={`/portfolio/${lightboxProject.slug}`}>Full Case Study</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/contact">Commission Similar</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
