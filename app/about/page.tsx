import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import NavigationMenuDemo from "../components/Header"
import Footer from "../components/Footer"

const experience = [
  {
    company: "Gyrate Digital",
    role: "UI/UX Designer & Frontend Developer",
    timeframe: "March 2025 — Present",
    summary:
      "As a UI/UX Designer and Frontend Developer, I delivered responsive and high-performance interfaces under tight deadlines. I designed and built user-friendly experiences using Next.js and Tailwind CSS, ensuring fast, scalable, and consistent performance across all devices.",
  },
  {
    company: "9T5 Pty Ltd",
    role: "Frontend UI developer",
    timeframe: "December 2023 — February 2025",
    summary:
      "As a Frontend Developer, I ensured consistent UI behavior across different browsers and devices within an existing Blade template structure. Using HTML, CSS, and jQuery, I improved layouts and responsiveness to deliver a more stable and user-friendly interface.",
  },
  {
    company: "AppliconSoft",
    role: "UI Developer",
    timeframe: "March 2021 — December 2023",
    summary:
      "As a UI Developer, I built responsive and high-performance interfaces across multiple platforms. Using WordPress, PHP, HTML, CSS, and JavaScript/jQuery, I optimized layouts and front-end code to deliver fast, stable, and user-friendly experiences.",
  },
]

const principles = [
  {
    title: "Clarity first",
    description:
      "Customers should understand the value in seconds. Every interface decision is rooted in helping people achieve their goals quickly and confidently.",
  },
  {
    title: "Collaborate early",
    description:
      "Product, engineering, and stakeholders stay involved from day one. Co-creation fuels better solutions and shortens the feedback loop.",
  },
  {
    title: "Ship and learn",
    description:
      "Design isn’t finished when it’s handed off. I partner through implementation, measurement, and iteration to make sure what we ship moves the needle.",
  },
]

const toolkit = {
  "Web & UI/UX": ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS"],
  "Graphic & Print": ["Adobe Illustrator", "Adobe Photoshop", "InDesign", "Brand Guidelines", "CMYK Print"],
  "Caricature & Art": ["Procreate", "Digital Painting", "Watercolor Brushes", "3D Character Art", "Flat Vectors"],
}

export default function AboutPage() {
  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <main className="container mx-auto flex flex-col gap-16 lg:px-12 sm:px-8 px-4 py-16 md:gap-20 md:py-20 lg:py-24">
        <section className="grid gap-12 md:grid-cols-[1fr_360px] md:items-center">
          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">Nice to meet you</p>
            <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl text-balance">
              Web Designer, Graphic Designer &amp; Digital Caricature Artist crafting digital products and visual stories.
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Over the last four+ years I&apos;ve partnered with SaaS startups, marketing teams, and individual clients to deliver conversion-focused websites, cohesive brand identities, print collateral, and bespoke digital &amp; watercolor caricatures.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4 space-y-1">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Experience</p>
                <p className="text-2xl font-semibold tabular-nums text-foreground">4+ years</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4 space-y-1">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Projects launched</p>
                <p className="text-2xl font-semibold tabular-nums text-foreground">20+</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4 space-y-1">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Core Disciplines</p>
                <p className="text-2xl font-semibold tabular-nums text-foreground">3</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-full px-6 py-6">
                <Link href="/portfolio">Explore My Work</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6 py-6">
                <Link href="/services">View Services</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6 py-6">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 -translate-x-6 -translate-y-6 rounded-3xl bg-primary/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-body/70 shadow-xl">
              <Image
                src="/ahmad-fareed.jpg"
                alt="Ahmad Fareed portrait"
                width={640}
                height={800}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-4 h-max md:sticky top-[100px]">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">Experience snapshot</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              I&apos;ve led and contributed to cross-functional teams across multiple industries. Here are a few of the roles that shaped how I work today.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {experience.map((item) => (
              <div
                key={`${item.company}-${item.timeframe}`}
                className="rounded-2xl border border-border/60 bg-card/50 p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.company}</h3>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {item.timeframe}
                  </span>
                </div>
                <p className="text-sm font-medium text-primary/80">{item.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-12 md:grid-cols-2 md:items-start">
          <div className="space-y-4 h-max md:sticky top-[100px]">
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">How I partner with teams</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Success is a shared outcome. I embed with your team, help facilitate alignment,
              and create the foundations that keep product work moving quickly after launch.
            </p>
          </div>
          <div className="grid gap-4">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-border/60 bg-card/50 p-6 shadow-sm transition hover:border-primary/40 hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold text-foreground">{principle.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{principle.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border/60 bg-body/60 p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-4">
              <h2 className="text-2xl font-semibold text-foreground md:text-3xl">Tooling & collaboration stack</h2>
              <p className="text-sm text-muted-foreground md:text-base">
                I plug into the tools your team already loves. Here are a few you&apos;ll often find in my workflow.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {Object.entries(toolkit).map(([category, tools]) => (
                <div key={category} className="rounded-2xl border border-border/40 bg-card/50 p-4 shadow-sm">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-primary/80">{category}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-8 text-center md:p-12">
          <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
            Let&apos;s build something people will love
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Whether you need a product discovery sprint, a design system refresh, or a partner to ship a new feature, I&apos;m here to help.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="rounded-full px-6 py-6">
              <Link href="/contact">Tell me about your project</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 py-6">
              <Link href="/portfolio">See recent work</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}