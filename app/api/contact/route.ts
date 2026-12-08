import { NextResponse } from "next/server"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAILJS_API_URL = "https://api.emailjs.com/api/v1.0/email/send"

function stripHeaderBreaks(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim()
}

type ContactPayload = {
  name?: unknown
  email?: unknown
  serviceCategory?: unknown
  subject?: unknown
  message?: unknown
}

async function sendEmailJs({
  serviceId,
  templateId,
  publicKey,
  privateKey,
  templateParams,
}: {
  serviceId: string
  templateId: string
  publicKey: string
  privateKey: string
  templateParams: Record<string, string>
}) {
  const response = await fetch(EMAILJS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: templateParams,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown EmailJS error")
    return { ok: false as const, status: response.status, error: errorText }
  }

  return { ok: true as const }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload

    const rawName = typeof body.name === "string" ? stripHeaderBreaks(body.name) : ""
    const rawEmail = typeof body.email === "string" ? body.email.trim() : ""
    const rawService =
      typeof body.serviceCategory === "string"
        ? stripHeaderBreaks(body.serviceCategory)
        : "General Inquiry"
    const rawSubject = typeof body.subject === "string" ? stripHeaderBreaks(body.subject) : ""
    const rawMessage = typeof body.message === "string" ? body.message.trim() : ""

    if (!rawName || rawName.length < 2 || rawName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (between 2 and 100 characters)." },
        { status: 400 }
      )
    }

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      )
    }

    if (!rawSubject || rawSubject.length < 2 || rawSubject.length > 150) {
      return NextResponse.json(
        { error: "Please enter a brief subject (between 2 and 150 characters)." },
        { status: 400 }
      )
    }

    if (!rawMessage || rawMessage.length < 10 || rawMessage.length > 5000) {
      return NextResponse.json(
        { error: "Please enter your message (at least 10 characters)." },
        { status: 400 }
      )
    }

    const ownerEmail = process.env.CONTACT_TO_EMAIL?.trim() || "ahmadfareedui360@gmail.com"
    const serviceId = process.env.EMAILJS_SERVICE_ID?.trim()
    const templateId = process.env.EMAILJS_TEMPLATE_ID?.trim()
    const autoReplyTemplateId = process.env.EMAILJS_AUTOREPLY_TEMPLATE_ID?.trim()
    const publicKey = process.env.EMAILJS_PUBLIC_KEY?.trim()
    const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim()

    const thankYouMessage = [
      `Hi ${rawName},`,
      ``,
      `Thank you for reaching out! I've received your message and appreciate your interest in working with me.`,
      ``,
      `I'll review your inquiry and get back to you as soon as possible.`,
      ``,
      `Looking forward to connecting with you!`,
      ``,
      `Best regards,`,
      `Ahmad Fareed`,
    ].join("\n")

    // Mode 1: EmailJS (if server environment variables are configured)
    if (serviceId && templateId && publicKey && privateKey) {
      const ownerSend = await sendEmailJs({
        serviceId,
        templateId,
        publicKey,
        privateKey,
        templateParams: {
          to_email: ownerEmail,
          to_name: "Ahmad Fareed",
          from_name: rawName,
          from_email: rawEmail,
          reply_to: rawEmail,
          name: rawName,
          email: rawEmail,
          service_category: rawService || "General Inquiry",
          subject: rawSubject,
          title: rawSubject,
          message: rawMessage,
        },
      })

      if (!ownerSend.ok) {
        return NextResponse.json(
          { error: `EmailJS rejected the request (${ownerSend.error}).` },
          { status: 502 }
        )
      }

      if (autoReplyTemplateId) {
        const visitorSend = await sendEmailJs({
          serviceId,
          templateId: autoReplyTemplateId,
          publicKey,
          privateKey,
          templateParams: {
            to_email: rawEmail,
            email: rawEmail,
            to_name: rawName,
            name: rawName,
            from_name: "Ahmad Fareed",
            from_email: ownerEmail,
            reply_to: ownerEmail,
            subject: "Thank You for Getting in Touch!",
            message: thankYouMessage,
          },
        })

        if (!visitorSend.ok) {
          return NextResponse.json(
            {
              error: `Your message reached Ahmad, but the visitor confirmation email failed (${visitorSend.error}).`,
              partialSuccess: true,
            },
            { status: 502 }
          )
        }
      }

      return NextResponse.json({
        success: true,
        message:
          "Thank you! Your message has been sent and a confirmation email is on its way to your inbox.",
      })
    }

    // Mode 2: Zero-key FormSubmit AJAX delivery to ahmadfareedui360@gmail.com (no API key or custom domain required)
    const formSubmitEndpoint = `https://formsubmit.co/ajax/${encodeURIComponent(ownerEmail)}`
    const requestOrigin = request.headers.get("origin") || request.headers.get("referer") || ""

    const formSubmitPayload = {
      name: rawName,
      email: rawEmail,
      service: rawService || "General Inquiry",
      _subject: `[Portfolio Inquiry] ${rawSubject}`,
      message: rawMessage,
      _replyto: rawEmail,
      _captcha: "false",
      _template: "table",
      _autoresponse: thankYouMessage,
    }

    if (requestOrigin) {
      try {
        const fsResponse = await fetch(formSubmitEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: requestOrigin,
            Referer: requestOrigin,
          },
          body: JSON.stringify(formSubmitPayload),
        })

        if (fsResponse.ok) {
          const fsData = (await fsResponse.json().catch(() => ({}))) as {
            success?: string | boolean
            message?: string
          }
          if (fsData.success === "true" || fsData.success === true) {
            return NextResponse.json({
              success: true,
              message:
                "Thank you! Your message has been sent and a confirmation email is on its way to your inbox.",
            })
          }
          if (fsData.message && /activat/i.test(fsData.message)) {
            return NextResponse.json(
              {
                needsActivation: true,
                error: `Almost ready: FormSubmit sent a one-time confirmation link to ${ownerEmail}. Click "Activate Form" in that email once so all future messages and auto-replies deliver automatically.`,
              },
              { status: 503 }
            )
          }
        }
      } catch {
        // Fall through to browser-side FormSubmit relay when server outbound is blocked/rejected
      }
    }

    return NextResponse.json({
      fallbackToBrowser: true,
      endpoint: formSubmitEndpoint,
      payload: formSubmitPayload,
    })
  } catch {
    return NextResponse.json(
      { error: "Unable to process your inquiry right now. Please try again or reach out via WhatsApp." },
      { status: 500 }
    )
  }
}
