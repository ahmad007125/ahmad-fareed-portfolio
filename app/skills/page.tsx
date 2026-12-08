import Footer from "../components/Footer"
import NavigationMenuDemo from "../components/Header"
import SkillCard from "../components/SkillCard"
import ServicesShowcase from "../components/ServicesShowcase"
import { skills } from "../lib/skills"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const partners = [
  "SaaS products",
  "Marketing teams",
  "Brand startups",
  "Design systems",
  "Custom commissions",
  "Agency collaborations",
]

export default function SkillsPage() {
  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <main className="container mx-auto flex flex-col gap-16 lg:px-12 sm:px-8 px-4 py-16 md:gap-20 md:py-20 lg:py-24">
        <section className="space-y-6 text-center md:space-y-8">
          <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
            Capabilities &amp; Services
          </p>
          <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl max-w-4xl mx-auto text-balance">
            A multidisciplinary toolkit across Web Design, Graphic Design &amp; Caricature Art
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
            From product discovery and responsive frontend engineering to brand identity collateral and personalized digital caricatures, I help teams and individuals stand out.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-2 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {partners.map((partner, idx) => (
              <span key={partner} className="inline-flex items-center gap-4">
                <span>{partner}</span>
                {idx < partners.length - 1 && (
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>

        <section>
          <ServicesShowcase mode="expanded" />
        </section>

        <section className="space-y-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
              Core Skill Areas
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground md:text-3xl">
              Technical &amp; Artistic Foundations
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                title={skill.title}
                description={skill.description}
                image={skill.image}
                focusAreas={skill.focusAreas}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border/60 bg-body/60 p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground md:text-3xl">How we can work together</h2>
              <p className="text-sm text-muted-foreground md:text-base">
                Engagements are tailored to your stage and goals—whether a focused sprint, full website launch, brand identity suite, or bespoke caricature artwork.
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Web Design &amp; Frontend: </span>
                  Modern responsive websites, landing pages, redesigns, and production React/Next.js builds.
                </li>
                <li>
                  <span className="font-medium text-foreground">Graphic Design &amp; Branding: </span>
                  Logos, brochures, banners, business cards, custom stickers, and social campaign kits.
                </li>
                <li>
                  <span className="font-medium text-foreground">Custom Caricature &amp; Art: </span>
                  Flat portraits, 3D caricatures, watercolor artwork, and custom character illustrations.
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-border/40 bg-card/50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">Need something specific?</h3>
              <p className="text-sm text-muted-foreground">
                Let&apos;s chat about your vision, timelines, and what success looks like.
              </p>
              <Button asChild className="mt-auto rounded-full px-6">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
