"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AnimatedSection, MagneticButton, StaggerContainer, StaggerItem } from "@/components/motion"
import { contact, getWhatsAppUrl, serviceOptions } from "@/data/nexstack"

type FormState = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
  /** Honeypot — leave empty; bots often fill it */
  website: string
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
  website: "",
}

const fieldClass =
  "rounded-xl input-focus-ring transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary/30"

export function ContactSection() {
  const [formData, setFormData] = useState<FormState>(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const validate = () => {
    const errors: Partial<Record<keyof FormState, string>> = {}
    if (!formData.name.trim()) errors.name = "Full name is required"
    if (!formData.email.trim()) errors.email = "Business email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Enter a valid email address"
    }
    if (!formData.service) errors.service = "Please select a service"
    if (!formData.message.trim()) errors.message = "Project description is required"
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus("idle")
    setErrorMessage("")

    if (!validate()) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          subject: `Project inquiry — ${formData.service}`,
          message: formData.message,
          website: formData.website,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        setSubmitStatus("success")
        setFormData(initialForm)
      } else {
        setSubmitStatus("error")
        setErrorMessage(
          data.message ||
            "Unable to send your inquiry right now. Please try WhatsApp or email us directly.",
        )
      }
    } catch {
      setSubmitStatus("error")
      setErrorMessage(
        "Network error. Please check your connection, or contact us via WhatsApp or email.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-20 lg:py-24 bg-white overflow-hidden">
      <div
        className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Let&apos;s build something that moves your business forward.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Have a business challenge or software idea? Reach out and we can discuss how I can
              help you build the right solution.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14">
          <AnimatedSection variant="fadeLeft">
            <div className="space-y-6">
              <StaggerContainer className="rounded-2xl border border-border bg-soft p-6 space-y-5" speed="fast">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    content: (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {contact.email}
                      </a>
                    ),
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    content: (
                      <a
                        href={`tel:${contact.phone}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {contact.phoneDisplay}
                      </a>
                    ),
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    content: <p className="text-sm text-muted-foreground">{contact.location}</p>,
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <StaggerItem key={item.label}>
                      <div className="flex items-start gap-3 group">
                        <div className="rounded-lg bg-primary/10 p-2.5 transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{item.label}</p>
                          {item.content}
                        </div>
                      </div>
                    </StaggerItem>
                  )
                })}
              </StaggerContainer>

              <MagneticButton className="w-full" strength={0.2}>
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-xl bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold h-12 shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:shadow-xl hover:shadow-[#25D366]/30"
                >
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Contact via WhatsApp
                  </a>
                </Button>
              </MagneticButton>
            </div>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight">
            <div className="relative rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
              {submitStatus === "success" && (
                <Alert className="mb-6 border-green-200 bg-green-50 text-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your inquiry was sent successfully. We&apos;ll get back to you soon.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === "error" && (
                <Alert className="mb-6 border-red-200 bg-red-50 text-red-800">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  aria-hidden="true"
                >
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>
                <StaggerContainer className="space-y-5" speed="fast">
                  <StaggerItem>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Your full name"
                          disabled={isSubmitting}
                          className={fieldClass}
                        />
                        {fieldErrors.name && (
                          <p className="text-xs text-destructive">{fieldErrors.name}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Business Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="you@company.com"
                          disabled={isSubmitting}
                          className={fieldClass}
                        />
                        {fieldErrors.email && (
                          <p className="text-xs text-destructive">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="+92 300 0000000"
                          disabled={isSubmitting}
                          className={fieldClass}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, company: e.target.value }))
                          }
                          placeholder="Your company"
                          disabled={isSubmitting}
                          className={fieldClass}
                        />
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="space-y-2">
                      <Label>Service Required *</Label>
                      <Select
                        value={formData.service}
                        onValueChange={(value) =>
                          setFormData((prev) => ({ ...prev, service: value }))
                        }
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className={`${fieldClass} w-full`}>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldErrors.service && (
                        <p className="text-xs text-destructive">{fieldErrors.service}</p>
                      )}
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="space-y-2">
                      <Label htmlFor="message">Project Description *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, message: e.target.value }))
                        }
                        rows={5}
                        placeholder="Tell us about your business challenge or software idea..."
                        disabled={isSubmitting}
                        className={fieldClass}
                      />
                      {fieldErrors.message && (
                        <p className="text-xs text-destructive">{fieldErrors.message}</p>
                      )}
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <MagneticButton className="w-full" strength={0.18}>
                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full rounded-xl font-semibold h-12 transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Sending Inquiry...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Inquiry
                          </>
                        )}
                      </Button>
                    </MagneticButton>
                  </StaggerItem>
                </StaggerContainer>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
