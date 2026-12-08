'use client'

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Monitor, Palette, Sparkles } from "lucide-react"
import { NextJsHeroBackdrop, CornerCrosshairs } from "./Svgs"

const highlights = [
  { label: "Projects Completed", value: "20+" },
  { label: "Creative Disciplines", value: "3 Core" },
  { label: "Years Experience", value: "4+" },
]

const disciplineCards = [
  {
    title: "Web Design & Development",
    detail: "Modern Websites · UI/UX · Landing Pages · Frontend Dev",
    href: "/services#service-web",
    icon: Monitor,
    preview: "/images/service-web-showcase.jpg",
  },
  {
    title: "Graphic Design",
    detail: "Logos · Brand Identity · Brochures · Banners · Stickers",
    href: "/services#service-graphic",
    icon: Palette,
    preview: "/images/graphic-brand-identity.jpg",
  },
  {
    title: "Custom Caricature & Art",
    detail: "3D Caricatures · Watercolor · Flat Portraits · Characters",
    href: "/services#service-caricature",
    icon: Sparkles,
    preview: "/images/caricature-3d-portrait.jpg",
  },
]

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-border/50 bg-gradient-to-b from-background via-background/95 to-body">
      <NextJsHeroBackdrop />

      <div className="container relative z-10 mx-auto flex flex-col gap-12 lg:px-12 md:px-8 px-4 py-14 md:py-20 lg:py-24">
        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-14 lg:gap-16">
          <div className="flex w-full flex-1 flex-col gap-6 animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary sm:text-sm">
              Web Designer · Graphic Designer · Digital Caricature Artist
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-foreground md:text-5xl lg:text-[3.25rem] lg:leading-[1.1] text-balance">
              Crafting digital products, memorable brand identities, and expressive caricature art.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              I&apos;m Ahmad Fareed—a multidisciplinary creative bridging conversion-focused Web Design &amp; Frontend Engineering, cohesive Graphic Design, and bespoke 3D, Watercolor &amp; Flat Caricature Illustration.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/portfolio"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90 whitespace-nowrap"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card/75 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition hover:border-primary/40 hover:text-primary whitespace-nowrap"
              >
                View Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center px-3 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
              >
                Let&apos;s Work Together
              </Link>
            </div>
            <dl className="grid w-full grid-cols-2 gap-4 pt-2 sm:max-w-lg sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="relative rounded-2xl border border-border/60 bg-card/70 p-4 backdrop-blur-sm shadow-sm"
                >
                  <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex w-full flex-1 justify-center sm:justify-end">
            <div className="relative aspect-[4/5] w-full max-w-full overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-body via-background to-background shadow-2xl sm:max-w-[74%]">
              <CornerCrosshairs className="z-20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),transparent_55%)]" />
              <Image
                src="/ahmad-fareed.jpg"
                alt="Ahmad Fareed — Web Designer, Graphic Designer and Digital Caricature Artist"
                width={640}
                height={800}
                priority
                className="relative z-10 h-full w-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 z-20 rounded-2xl border border-border/50 bg-card/85 p-4 backdrop-blur-md shadow-sm">
                <p className="text-xs font-medium uppercase tracking-wide text-primary">
                  Creative Toolbox
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground">
                  Figma · Next.js · Illustrator · Photoshop · Procreate · 3D Art
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Disciplines Visual Strip */}
        <div className="grid gap-5 pt-4 md:grid-cols-3">
          {disciplineCards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card/70 p-3.5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-body">
                  <Image
                    src={card.preview}
                    alt={card.title}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-primary">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <h2 className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition">
                      {card.title}
                    </h2>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{card.detail}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}