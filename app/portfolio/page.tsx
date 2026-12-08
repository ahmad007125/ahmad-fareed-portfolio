import { Suspense } from "react"
import Footer from "../components/Footer"
import NavigationMenuDemo from "../components/Header"
import PortfolioGallery from "../components/PortfolioGallery"
import { SectionAmbientShapes } from "../components/Svgs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { PortfolioCategory } from "../lib/portfolio"

type PortfolioPageProps = {
  searchParams: Promise<{ category?: string }>
}

function isValidCategory(val?: string): val is PortfolioCategory {
  return val === "web" || val === "graphic" || val === "caricature"
}

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const params = await searchParams
  const initialCategory = isValidCategory(params.category) ? params.category : "all"

  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <main className="relative overflow-hidden">
        <SectionAmbientShapes variant="default" />
        <div className="container relative z-10 mx-auto flex flex-col gap-16 lg:px-12 sm:px-8 px-4 py-16 md:gap-20 md:py-20 lg:py-24">
        <section className="flex flex-col gap-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
            Portfolio
          </p>
          <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl max-w-4xl mx-auto text-balance">
            Selected work across Web Design, Graphic Design &amp; Caricature Art
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
            Filter by creative discipline to explore conversion-focused digital products, cohesive brand identities, print collateral, and custom caricature illustrations.
          </p>
        </section>

        <Suspense fallback={<div className="py-12 text-center text-sm text-muted-foreground">Loading portfolio...</div>}>
          <PortfolioGallery initialCategory={initialCategory} showVisualHighlights />
        </Suspense>

        <section className="relative rounded-3xl bg-secondary p-8 text-center md:p-12 overflow-hidden border border-primary/30">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl p-1 text-balance">
              Looking for custom web design, branding, or caricature artwork?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base p-1">
              I&apos;d love to walk you through relevant samples, discuss your goals, or craft a custom proposal for your next project.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild className="rounded-full px-6 py-6">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6 py-6">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
