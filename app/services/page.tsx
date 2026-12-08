import Link from "next/link"
import Footer from "../components/Footer"
import NavigationMenuDemo from "../components/Header"
import ServicesShowcase from "../components/ServicesShowcase"
import { SectionAmbientShapes } from "../components/Svgs"
import { Button } from "@/components/ui/button"

const collaborationFormats = [
  "Web Design & Next.js Builds",
  "Logo & Brand Identity Suites",
  "Print, Brochures & Banners",
  "3D & Watercolor Caricatures",
  "Custom Character Art",
  "Full Creative Retainers",
]

export const metadata = {
  title: "Services | Ahmad Fareed — Web Design, Graphic Design & Caricature Art",
  description:
    "Explore creative services across Web Design & Development, Graphic Design, and Custom Caricature & Digital Art by Ahmad Fareed.",
}

export default function ServicesPage() {
  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <main className="relative overflow-hidden">
        <SectionAmbientShapes variant="rings" />
        <div className="container relative z-10 mx-auto flex flex-col gap-16 lg:px-12 sm:px-8 px-4 py-16 md:gap-20 md:py-20 lg:py-24">
        <section className="space-y-6 text-center md:space-y-7">
          <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
            Services &amp; Capabilities
          </p>
          <h1 className="mx-auto max-w-4xl text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl text-balance">
            Creative services spanning Web Design, Graphic Design, and Custom Caricature Art
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
            From high-converting websites and complete brand identities to personalized 3D, watercolor, and flat portrait illustrations—each project is crafted with intention and polish.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 pt-2 text-xs font-medium text-muted-foreground">
            {collaborationFormats.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span>{item}</span>
                {idx < collaborationFormats.length - 1 && (
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild className="rounded-full px-6 py-6">
              <Link href="/contact">Let&apos;s Work Together</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 py-6">
              <Link href="/portfolio">Explore My Work</Link>
            </Button>
          </div>
        </section>

        <section>
          <ServicesShowcase mode="expanded" />
        </section>

        <section className="rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-8 text-center md:p-12">
          <h2 className="text-2xl font-semibold text-foreground md:text-3xl text-balance">
            Need a tailored creative package?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
            Combine website design with brand identity, marketing graphics, or custom character illustrations into one cohesive project scope.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="rounded-full px-6 py-6">
              <Link href="/contact">Start a Conversation</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 py-6">
              <Link href="/portfolio">Browse Portfolio</Link>
            </Button>
          </div>
        </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
