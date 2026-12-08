'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import NavigationMenuDemo from "./components/Header"
import HeroSection from "./components/HeroSection"
import { PortfolioCard } from "./components/PortfolioCard"
import ServicesShowcase from "./components/ServicesShowcase"
import Link from "next/link"
import Image from "next/image"
import { portfolioProjects, type PortfolioCategory } from "./lib/portfolio"
import Footer from "./components/Footer"
import { cn } from "@/lib/utils"
import { SectionAmbientShapes, CornerCrosshairs } from "./components/Svgs"

const process = [
  {
    step: "01",
    title: "Discover & Concept",
    description:
      "Whether framing a SaaS product flow, a brand identity, or a custom caricature, we align on goals, audience, and creative direction first.",
  },
  {
    step: "02",
    title: "Design & Illustrate",
    description:
      "Translate ideas into interactive Figma prototypes, print-ready graphic systems, or expressive digital and watercolor portraits.",
  },
  {
    step: "03",
    title: "Build & Deliver",
    description:
      "Ship fast, responsive React/Next.js builds or crisp final art packages—tested across screens, print formats, and real user touchpoints.",
  },
]

const categoryFilters: { id: "all" | PortfolioCategory; label: string }[] = [
  { id: "all", label: "Featured Mix" },
  { id: "web", label: "Web Design & Dev" },
  { id: "graphic", label: "Graphic Design" },
  { id: "caricature", label: "Caricature & Digital Art" },
]

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | PortfolioCategory>("all")

  const displayedProjects =
    selectedCategory === "all"
      ? [
          portfolioProjects.find((p) => p.slug === "landsy-real-estate-platform"),
          portfolioProjects.find((p) => p.slug === "aurora-brand-identity"),
          portfolioProjects.find((p) => p.slug === "studio-3d-character-portraits"),
        ].filter((p): p is NonNullable<typeof p> => Boolean(p))
      : portfolioProjects.filter((p) => p.category === selectedCategory).slice(0, 3)

  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <HeroSection />

      {/* Services Showcase Section */}
      <section className="relative overflow-hidden bg-body/60 border-b border-border/50">
        <SectionAmbientShapes variant="rings" />
        <div className="container relative z-10 mx-auto flex flex-col gap-10 lg:px-12 sm:px-8 px-4 py-16 md:gap-12 md:py-20 lg:py-24">
          <div className="flex flex-col items-center text-center">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
              Creative Services
            </p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold text-foreground md:text-4xl text-balance">
              Three core disciplines, tailored to elevate your brand and product
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Explore specialized services across Web Design &amp; Development, Graphic Design, and Custom Caricature &amp; Digital Art.
            </p>
          </div>

          <ServicesShowcase mode="tabs" />

          <div className="flex justify-center">
            <Button asChild variant="outline" className="rounded-full px-7">
              <Link href="/services">View All Services &amp; Deliverables</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categorized Featured Portfolio Section */}
      <section className="container mx-auto flex flex-col gap-10 lg:px-12 sm:px-8 px-4 py-16 md:gap-14 md:py-20 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
            Selected Portfolio
          </p>
          <h2 className="mt-2 max-w-2xl mx-auto text-3xl font-semibold text-foreground md:text-4xl text-balance">
            Websites, Brand Systems &amp; Custom Caricature Art
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base mx-auto">
            Browse projects across each discipline to see how strategy, visual storytelling, and craft come together.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {categoryFilters.map((filter) => {
              const active = selectedCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedCategory(filter.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-medium transition whitespace-nowrap cursor-pointer sm:text-sm",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/70 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-8 items-center">
          <div className="flex w-full flex-col gap-8 md:gap-10">
            {displayedProjects.map((project, index) => (
              <PortfolioCard key={project.slug} project={project} index={index} />
            ))}
          </div>
          <Button asChild className="w-max rounded-full px-7">
            <Link href="/portfolio">Explore My Work</Link>
          </Button>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative overflow-hidden bg-body/60 border-y border-border/50">
        <SectionAmbientShapes variant="default" />
        <div className="container relative z-10 mx-auto flex flex-col gap-12 lg:px-12 sm:px-8 px-4 py-16 md:gap-16 md:py-20 lg:py-24">
          <div className="flex flex-col items-center text-center">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
              Process
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-foreground md:text-4xl text-balance">
              A collaborative, insight-driven approach
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
              Every engagement—whether a web application, brand kit, or custom portrait—follows a clear, transparent path from idea to final delivery.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {process.map((step) => (
              <div
                key={step.title}
                className="relative flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/75 p-6 text-left shadow-sm backdrop-blur-sm transition hover:border-primary/40 hover:shadow-md"
              >
                <CornerCrosshairs />
                <span className="text-xs font-semibold uppercase tracking-widest text-primary tabular-nums">
                  {step.step}
                </span>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <SectionAmbientShapes variant="rings" />
        <div className="container relative z-10 mx-auto flex flex-col items-center gap-10 lg:px-12 sm:px-8 px-4 py-16 text-center md:flex-row md:items-center md:justify-between md:text-left lg:py-20">
          <div className="flex flex-col gap-4 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary">
              About Ahmad
            </p>
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl text-balance">
              Web Designer, Graphic Designer &amp; Digital Caricature Artist
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              I partner with founders, creative agencies, and individual clients to translate ideas into high-performing digital products, cohesive brand graphics, and expressive custom portrait art.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
              <Button asChild className="rounded-full px-6 py-6">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6 py-6">
                <Link href="/about">More About Me</Link>
              </Button>
            </div>
          </div>
          <div className="relative shrink-0">
            <Image
              src="/ahmad-fareed.jpg"
              alt="Ahmad Fareed"
              width={220}
              height={220}
              className="rounded-3xl border border-primary/30 object-cover object-top shadow-xl"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
