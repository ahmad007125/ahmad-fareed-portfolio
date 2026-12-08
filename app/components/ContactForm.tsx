'use client'

import { useState } from "react"
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type ContactFormProps = React.ComponentProps<"div"> & {
  defaultService?: string
}

const serviceOptions = [
  "Web Design & Development",
  "Graphic Design",
  "Custom Caricature & Digital Art",
  "Combined Web & Branding Package",
  "General Inquiry",
]

type FormErrors = {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function ContactForm({
  className,
  defaultService,
  ...props
}: ContactFormProps) {
  const initialService =
    defaultService && serviceOptions.includes(defaultService)
      ? defaultService
      : serviceOptions[0]

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [serviceCategory, setServiceCategory] = useState(initialService)
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error"
    message: string
    missingConfig?: boolean
  } | null>(null)

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedSubject = subject.trim()
    const trimmedMessage = message.trim()

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters)."
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (trimmedSubject.length < 2) {
      nextErrors.subject = "Please enter a short subject for your inquiry."
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = "Please share a few details (at least 10 characters)."
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    setSubmitStatus(null)
    if (!validate()) return

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          serviceCategory,
          subject: subject.trim(),
          message: message.trim(),
        }),
      })

      const data = (await response.json()) as {
        success?: boolean
        message?: string
        error?: string
        needsActivation?: boolean
        fallbackToBrowser?: boolean
        endpoint?: string
        payload?: Record<string, string>
      }

      if (data.fallbackToBrowser && data.endpoint && data.payload) {
        const fsRes = await fetch(data.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data.payload),
        })

        const fsData = (await fsRes.json().catch(() => ({}))) as {
          success?: string | boolean
          message?: string
        }

        if (!fsRes.ok || (fsData.success !== "true" && fsData.success !== true)) {
          const isActivation = Boolean(fsData.message && /activat/i.test(fsData.message))
          setSubmitStatus({
            type: "error",
            message: isActivation
              ? "Almost ready: FormSubmit just sent a one-time activation link to ahmadfareedui360@gmail.com. Open that email and click 'Activate Form' once—after that, all messages and thank-you replies deliver automatically."
              : fsData.message ||
                "Unable to deliver your message right now. Please try again or message me on WhatsApp.",
          })
          return
        }

        setSubmitStatus({
          type: "success",
          message:
            "Thank you! Your message has been sent and a confirmation email is on its way to your inbox.",
        })
        setName("")
        setEmail("")
        setSubject("")
        setMessage("")
        setErrors({})
        return
      }

      if (!response.ok || !data.success) {
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Something went wrong sending your message. Please try again.",
        })
        return
      }

      setSubmitStatus({
        type: "success",
        message:
          data.message ||
          "Message sent! Check your inbox for a confirmation email.",
      })
      setName("")
      setEmail("")
      setSubject("")
      setMessage("")
      setErrors({})
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your message. Please check your connection or message me on WhatsApp.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border border-border/70 bg-background/95 p-0 shadow-sm">
        <CardContent className="grid gap-0 p-0 lg:grid-cols-[1.3fr_0.9fr]">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6 md:p-8">
            <div className="flex flex-col gap-2 text-left">
              <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
                Tell me about your project
              </h2>
              <p className="text-sm text-muted-foreground">
                Share a few details about your website, branding, or custom caricature request. You&apos;ll receive an automatic confirmation email right away.
              </p>
            </div>

            {submitStatus && (
              <div
                role={submitStatus.type === "error" ? "alert" : "status"}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 text-sm",
                  submitStatus.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                    : "border-destructive/40 bg-destructive/10 text-foreground"
                )}
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                )}
                <p className="font-medium leading-relaxed">{submitStatus.message}</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name)}
                  required
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.email)}
                  required
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="serviceCategory">Service Discipline</Label>
                <select
                  id="serviceCategory"
                  name="serviceCategory"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  disabled={isSubmitting}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-[color,box-shadow] focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Landing page redesign / Custom caricature..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.subject)}
                  required
                />
                {errors.subject && (
                  <p className="text-xs text-destructive">{errors.subject}</p>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="message">Project Details / Message</Label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your goals, timeline, style preferences, or anything else helpful..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                required
                className="min-h-[140px] w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
              />
              {errors.message && (
                <p className="text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full sm:w-max sm:px-8 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground">
                Prefer instant chat?{" "}
                <a
                  href="https://wa.me/966541515214"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Message on WhatsApp
                </a>
              </p>
            </div>
          </form>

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
