import NavigationMenuDemo from "../components/Header"
import ContactForm from "../components/ContactForm"
import { Button } from "@/components/ui/button"
import Footer from "../components/Footer"

const faqs = [
  {
    question: "What types of projects do you take on?",
    answer:
      "Web design & Next.js frontend builds, brand identity & print graphic design (logos, brochures, banners, stickers, social kits), and bespoke 3D, watercolor, and flat digital caricatures.",
  },
  {
    question: "How soon can we start?",
    answer:
      "Custom caricatures and graphic design packages often start within days, while full website builds typically book 1–3 weeks ahead.",
  },
  {
    question: "Can I combine web, branding, and custom illustration?",
    answer:
      "Yes! Many clients pair a website redesign with a refreshed logo, social media graphics, or custom character illustrations for a completely cohesive launch.",
  },
]

type ContactPageProps = {
  searchParams: Promise<{ service?: string }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams

  return (
    <div className="bg-background w-full min-h-screen font-[family-name:var(--font-geist-sans)]">
      <NavigationMenuDemo />
      <main className="container mx-auto flex flex-col gap-16 lg:px-12 sm:px-8 px-4 py-16 md:gap-20 md:py-20 lg:py-24">
        <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary/80">
              Let&apos;s Work Together
            </p>
            <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl text-balance">
              Ready to launch a website, elevate your brand, or commission custom art?
            </h1>
            <p className="text-sm text-muted-foreground md:text-base">
              Share a little about your project, timeline, and creative vision. Submit the form below or message me directly on WhatsApp for a quick conversation.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Email</p>
                <a
                  href="mailto:ahmadfareedui360@gmail.com"
                  className="mt-1 block text-base font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
                >
                  ahmadfareedui360@gmail.com
                </a>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">WhatsApp</p>
                <a
                  href="https://wa.me/966541515214"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-base font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
                >
                  +966 54 151 5214
                </a>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/50 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Location</p>
                <p className="mt-1 text-base font-semibold text-foreground">
                  Al Thuqbah, Eastern Saudi Arabia · Remote worldwide
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-full px-6">
                <a href="https://wa.me/966541515214" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6">
                <a href="https://cal.com" target="_blank" rel="noopener noreferrer">
                  Book a 15-min Intro Call
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-border/60 bg-body/60 p-6 md:p-8">
            <h2 className="text-xl font-semibold text-foreground md:text-2xl">Frequently asked</h2>
            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="space-y-2 rounded-2xl border border-border/40 bg-card/50 p-4"
                >
                  <p className="text-sm font-medium text-foreground">{faq.question}</p>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactForm defaultService={params.service} />
      </main>
      <Footer />
    </div>
  )
}
