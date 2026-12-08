'use client'

// import { useState } from "react"
// import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
import { Calendar, MessageCircle, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CornerCrosshairs } from "./Svgs"

type ContactFormProps = React.ComponentProps<"div"> & {
  defaultService?: string
}

/*
const serviceOptions = [
  "Web Design & Development",
  "Graphic Design",
  "Custom Caricature & Digital Art",
  "Combined Web & Branding Package",
  "General Inquiry",
]
*/

export default function ContactForm({
  className,
  defaultService,
  ...props
}: ContactFormProps) {
  const whatsappMessage = defaultService
    ? `https://wa.me/966541515214?text=${encodeURIComponent(
        `Hi Ahmad, I'd like to discuss a ${defaultService} project.`
      )}`
    : "https://wa.me/966541515214"

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="relative overflow-hidden border border-border/70 bg-background/95 p-0 shadow-sm">
        <CornerCrosshairs />
        <CardContent className="relative z-10 grid gap-0 p-0 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Direct WhatsApp & Book a Call Panel */}
          <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Direct Consultation
              </p>
              <h2 className="text-2xl font-semibold text-foreground md:text-3xl text-balance">
                Start a conversation on WhatsApp or book a discovery call
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {defaultService
                  ? `Interested in ${defaultService}? Message me directly on WhatsApp for quick estimates and ideas, or schedule a 15-minute intro call to walk through your goals.`
                  : "Message me directly on WhatsApp for quick questions, timelines, and custom quotes—or schedule a 15-minute intro call to discuss your website, branding, or caricature commission."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-card/70 p-5 transition hover:border-primary/40 hover:shadow-md">
                <div className="space-y-1.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#1CA350] dark:text-[#25D366]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">Chat on WhatsApp</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Fastest response for project quotes, caricature commissions, and creative briefs.
                  </p>
                </div>
                <Button asChild className="w-full rounded-full">
                  <a href={whatsappMessage} target="_blank" rel="noopener noreferrer">
                    Message +966 54 151 5214
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-card/70 p-5 transition hover:border-primary/40 hover:shadow-md">
                <div className="space-y-1.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">Book a 15-Min Call</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Pick a convenient time slot to align on scope, deliverables, and launch timeline.
                  </p>
                </div>
                <Button asChild variant="outline" className="w-full rounded-full">
                  <a href="https://cal.com" target="_blank" rel="noopener noreferrer">
                    Schedule Intro Call
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/*
            ==================== Contact Form (Temporarily Commented Out) ====================
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-2 text-left">
                <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
                  Tell me about your project
                </h2>
                <p className="text-sm text-muted-foreground">
                  Share a few details about your website, branding, or custom caricature request.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" name="name" type="text" placeholder="Alex Rivera" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="you@company.com" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" type="text" placeholder="Project inquiry" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Project Details / Message</Label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your goals..."
                  required
                  className="min-h-[140px] w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground"
                />
              </div>
              <Button type="submit" className="w-full rounded-full sm:w-max sm:px-8">
                Send Message
              </Button>
            </form>
            ================================================================================
            */}
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-border/60 bg-body/60 p-6 md:p-8 lg:border-l lg:border-t-0">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary">
                Availability
              </p>
              <h3 className="text-2xl font-semibold text-foreground">
                Currently welcoming new projects &amp; commissions
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Based in Al Thuqbah, Eastern Saudi Arabia, collaborating remotely with teams and individuals across MENA, Europe, North America, and worldwide.
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/60 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Popular Engagements
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
                <li>· Modern Websites, Landing Pages &amp; Next.js Apps</li>
                <li>· Logo Design, Brand Identity &amp; Stationery</li>
                <li>· Brochures, Banners, Stickers &amp; Social Kits</li>
                <li>· 3D, Watercolor &amp; Flat Digital Caricatures</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
