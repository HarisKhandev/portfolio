import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { contact, serviceOptions } from "@/data/nexstack"

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  email: z.string().trim().email("Invalid email address.").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(1, "Please select a service."),
  subject: z.string().trim().min(1, "Subject is required.").max(200),
  message: z.string().trim().min(1, "Message is required.").max(5000),
  /** Honeypot — must stay empty */
  website: z.string().max(0).optional().default(""),
})

const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 5

type RateBucket = { count: number; resetAt: number }

const rateLimitStore = globalThis as typeof globalThis & {
  __nexstackContactRateLimit?: Map<string, RateBucket>
}

function getRateLimitMap() {
  if (!rateLimitStore.__nexstackContactRateLimit) {
    rateLimitStore.__nexstackContactRateLimit = new Map()
  }
  return rateLimitStore.__nexstackContactRateLimit
}

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return request.headers.get("x-real-ip") || "unknown"
}

function checkRateLimit(ip: string) {
  const map = getRateLimitMap()
  const now = Date.now()
  const existing = map.get(ip)

  if (!existing || now >= existing.resetAt) {
    map.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return { allowed: true as const }
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false as const,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    }
  }

  existing.count += 1
  map.set(ip, existing)
  return { allowed: true as const }
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request)
    const rate = checkRateLimit(ip)
    if (!rate.allowed) {
      return NextResponse.json(
        { message: "Too many requests. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        },
      )
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return NextResponse.json({ message: "Invalid request body." }, { status: 400 })
    }

    // Silent success for bots that fill the honeypot
    if (typeof (body as { website?: unknown }).website === "string" && (body as { website: string }).website) {
      return NextResponse.json({ message: "Inquiry sent successfully." }, { status: 200 })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const first = parsed.error.issues[0]
      return NextResponse.json(
        { message: first?.message || "Invalid form data." },
        { status: 400 },
      )
    }

    const { name, email, phone, company, service, subject, message } = parsed.data

    if (!(serviceOptions as readonly string[]).includes(service)) {
      return NextResponse.json({ message: "Please select a valid service." }, { status: 400 })
    }

    const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID
    const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID
    const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY
    const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY

    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY ||
      !EMAILJS_PRIVATE_KEY
    ) {
      return NextResponse.json(
        {
          message:
            "Email delivery is not configured yet. Please contact us via WhatsApp or email directly.",
        },
        { status: 503 },
      )
    }

    const composedMessage = [
      message,
      "",
      "---",
      `Service: ${service}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
    ]
      .filter(Boolean)
      .join("\n")

    const emailData = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      accessToken: EMAILJS_PRIVATE_KEY,
      template_params: {
        from_name: name,
        from_email: email,
        subject,
        message: composedMessage,
        service,
        phone: phone || "Not provided",
        company: company || "Not provided",
        to_email: contact.email,
        reply_to: email,
      },
    }

    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emailData),
    })

    if (response.ok) {
      return NextResponse.json({ message: "Inquiry sent successfully." }, { status: 200 })
    }

    const errorText = await response.text()
    console.error("EmailJS Error:", errorText)
    return NextResponse.json(
      {
        message:
          "Failed to send your inquiry. Please try again later or contact us via WhatsApp.",
      },
      { status: 500 },
    )
  } catch (error) {
    console.error("Contact API Error:", error)
    return NextResponse.json({ message: "Internal server error." }, { status: 500 })
  }
}
