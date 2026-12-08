'use client'

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Layers, Palette, Sparkles, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { serviceCategories, type ServiceCategoryId } from "@/app/lib/services"
import {
  WebDesignIllustration,
  GraphicDesignIllustration,
  CaricatureIllustration,
  SubtleDotPattern,
} from "./Svgs"

type ServicesShowcaseProps = {
  mode?: "tabs" | "expanded"
}

const categoryIcons: Record<ServiceCategoryId, React.ReactNode> = {
  web: <Monitor className="h-4 w-4" />,
  graphic: <Palette className="h-4 w-4" />,
  caricature: <Sparkles className="h-4 w-4" />,
}

const categoryVectors: Record<ServiceCategoryId, React.ReactNode> = {
  web: <WebDesignIllustration className="h-14 w-auto" />,
  graphic: <GraphicDesignIllustration className="h-14 w-auto" />,
  caricature: <CaricatureIllustration className="h-14 w-auto" />,
}

export default function ServicesShowcase({ mode = "tabs" }: ServicesShowcaseProps) {
  const [activeId, setActiveId] = useState<ServiceCategoryId>("web")
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const activeCategory =
    serviceCategories.find((cat) => cat.id === activeId) ?? serviceCategories[0]

  const renderCategoryBlock = (category: (typeof serviceCategories)[number]) => (
    <div
      key={category.id}
      id={`service-${category.id}`}
      className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/60 p-6 shadow-sm md:p-10"
    >
      <SubtleDotPattern className="absolute right-4 top-4 h-28 w-28 opacity-40" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_1.25fr] lg:items-start">
        {/* Visual Preview & Discipline Intro */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary">
                {category.index}. Creative Discipline
              </p>
              <h3 className="text-2xl font-semibold text-foreground md:text-3xl">
                {category.name}
              </h3>
            </div>
            <div className="hidden sm:block shrink-0">{categoryVectors[category.id]}</div>
          </div>

          <p className="text-sm text-muted-foreground md:text-base">{category.description}</p>

          {/* Main Showcase Visual */}
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/70 bg-body">
            {!failedImages[category.primaryImage] ? (
              <Image
                src={category.primaryImage}
                alt={`${category.name} showcase`}
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [category.primaryImage]: true }))
                }
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/10 via-background to-accent/20 p-6 text-center">
                {categoryVectors[category.id]}
                <p className="text-sm font-medium text-foreground">{category.name}</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4">
              <p className="text-xs font-medium text-white/90">{category.tagline}</p>
            </div>
          </div>

          {/* Highlight Spec Strip (unboxed clean metadata) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-primary" />
            {category.highlights.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span>{item}</span>
                {idx < category.highlights.length - 1 && (
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild className="rounded-full px-6 py-6">
              <Link href={`/contact?service=${encodeURIComponent(category.name)}`}>
                Let&apos;s Work Together
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 py-6">
              <Link href={`/portfolio?category=${category.id}`}>Explore {category.shortName} Work</Link>
            </Button>
          </div>
        </div>

        {/* Sub-Services Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {category.items.map((sub, idx) => (
            <div
              key={sub.title}
              className="group flex flex-col justify-between gap-3 rounded-2xl border border-border/60 bg-background/80 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium tabular-nums text-primary/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-primary/70 transition group-hover:text-primary" />
                </div>
                <h4 className="text-base font-semibold text-foreground">{sub.title}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">
                  {sub.description}
                </p>
              </div>
              <p className="border-t border-border/50 pt-2.5 text-xs font-medium text-foreground/80">
                Deliverable: <span className="text-muted-foreground">{sub.deliverable}</span>
              </p>
            </div>
          ))}

          {/* Secondary Visual Card when item count is odd (e.g. Graphic Design has 7 items) */}
          {category.items.length % 2 !== 0 && category.secondaryImage && (
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-background/80 min-h-[160px]">
              <Image
                src={category.secondaryImage}
                alt={`${category.name} print and campaign samples`}
                fill
                sizes="(min-width: 1024px) 280px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 flex items-end">
                <p className="text-xs font-medium text-white">
                  Print, Packaging &amp; Multi-Channel Visual Collateral
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  if (mode === "expanded") {
    return <div className="flex flex-col gap-10">{serviceCategories.map(renderCategoryBlock)}</div>
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Interactive Discipline Selector */}
      <div
        role="tablist"
        aria-label="Creative service categories"
        className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-center gap-2 rounded-full border border-border/70 bg-background/80 p-1.5 shadow-sm sm:flex-nowrap"
      >
        {serviceCategories.map((cat) => {
          const isActive = cat.id === activeId
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(cat.id)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition whitespace-nowrap sm:text-sm cursor-pointer",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {categoryIcons[cat.id]}
              <span>{cat.shortName}</span>
            </button>
          )
        })}
      </div>

      {/* Active Service Block */}
      <div className="animate-fade-up" key={activeCategory.id}>
        {renderCategoryBlock(activeCategory)}
      </div>
    </div>
  )
}
