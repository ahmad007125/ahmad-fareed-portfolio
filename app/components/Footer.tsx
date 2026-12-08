import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 bg-body/70">
      <div className="container mx-auto flex flex-col gap-12 md:gap-16 lg:px-12 sm:px-8 px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
              Let&apos;s collaborate
            </p>
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl text-balance">
              Have a website, brand identity, or custom caricature in mind?
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground md:text-base">
              I partner with founders, teams, and individuals to craft digital products, visual branding, and personalized illustration artwork that leave a lasting impression.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-full px-6 py-6">
                <Link href="/contact">Let&apos;s Work Together</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6 py-6">
                <Link href="/portfolio">Explore My Work</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card/50 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/ahmad-fareed.jpg"
                alt="Ahmad Fareed"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">Ahmad Fareed</p>
                <p className="text-xs text-muted-foreground">
                  Web Designer · Graphic Designer · Digital Caricature Artist
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              <a
                href="mailto:ahmadfareedui360@gmail.com"
                className="underline underline-offset-4 hover:text-primary"
              >
                ahmadfareedui360@gmail.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://wa.me/966541515214"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                +966 54 151 5214
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/ahmad-fareed-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.behance.net/ahmadansari41"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Behance
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container mx-auto flex md:flex-row flex-col gap-x-12 gap-y-3 items-center justify-between lg:px-12 sm:px-8 px-4 py-6 md:py-8">
          <nav className="flex flex-wrap gap-4 text-sm text-muted-foreground" aria-label="Footer navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-primary">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-muted-foreground">
            © {currentYear} Ahmad Fareed. Web Design, Graphic Design &amp; Digital Caricature Art.
          </p>
        </div>
      </div>
    </footer>
  )
}
