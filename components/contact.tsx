"use client"

import { useContent } from "@/components/content-provider"
import { useState } from "react"
import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { telHref, waHref } from "@/lib/types"
import { check, type Errors, type Rule } from "@/lib/validate"

const rules: Record<string, Rule> = {
  name: { label: "Full name", kind: "name", required: true, max: 80 },
  email: { label: "Email", kind: "email", required: true, max: 120 },
  phone: { label: "Phone number", kind: "phone" },
  message: { label: "Message", kind: "name", required: true, max: 1000 },
}

function problemWith(field: string, raw: FormDataEntryValue | null) {
  const value = String(raw ?? "").trim()
  const problem = check(value, rules[field])
  if (problem) return problem
  if (field === "name" && value.length < 2) return "Enter your full name."
  if (field === "message" && value.length < 10) return "Tell us a little more about the job (at least 10 characters)."
  return null
}

const inputProps = (field: string, error?: string) => ({
  id: field,
  name: field,
  maxLength: rules[field].max,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${field}-error` : undefined,
})

function Problem({ field, text }: { field: string; text?: string }) {
  return text ? <p id={`${field}-error`} role="alert" className="text-sm text-red-600">{text}</p> : null
}

export function Contact() {
  const { settings, services, page } = useContent()
  const serviceOptions = [...services.map((s) => s.title), "Other"]
  const contactInfo = [
    { icon: Phone, label: "Phone", value: settings.phone, href: telHref(settings.phone) },
    { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { icon: MapPin, label: "Location", value: settings.address, href: "#contact" },
    { icon: Clock, label: "Working Hours", value: settings.hours, href: "#contact" },
  ]
  const [service, setService] = useState("")

  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState("") // the WhatsApp link of the last enquiry

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found: Errors = {}
    for (const field of Object.keys(rules)) {
      const problem = problemWith(field, data.get(field))
      if (problem) found[field] = problem
    }
    setErrors(found)
    setSent("")
    const first = Object.keys(found)[0]
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    const text = (field: string) => String(data.get(field) ?? "").trim()
    const link = waHref(settings.whatsapp, [
      "New enquiry from the STGC website",
      `Name: ${text("name")}`,
      `Email: ${text("email")}`,
      `Phone: ${text("phone") || "-"}`,
      `Service: ${service || "-"}`,
      "",
      text("message"),
    ].join("\n"))
    window.open(link, "_blank", "noopener,noreferrer")
    setSent(link)
  }

  // while typing: clear a message as soon as the field is right
  const handleInput = (e: React.FormEvent<HTMLFormElement>) => {
    const { name, value } = e.target as HTMLInputElement
    if (sent) setSent("")
    if (!errors[name]) return
    const { [name]: _, ...rest } = errors
    const problem = problemWith(name, value)
    setErrors(problem ? { ...rest, [name]: problem } : rest)
  }

  return (
    <section id="contact" className="scroll-mt-16 overflow-x-clip bg-muted py-24">
      <div className="container mx-auto px-4">
        <SectionHeading left eyebrow={page.contactEyebrow} title={page.contactTitle} text={page.contactText} />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full rounded-3xl border-0 bg-card shadow-none">
              <CardContent className="p-6 md:p-8">
                <form noValidate onSubmit={handleSubmit} onInput={handleInput} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-foreground"
                      >
                        Full Name
                      </label>
                      <Input
                        {...inputProps("name", errors.name)}
                        autoComplete="name"
                        placeholder="Your name"
                        className="h-11 border-input bg-background"
                      />
                      <Problem field="name" text={errors.name} />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <Input
                        {...inputProps("email", errors.email)}
                        autoComplete="email"
                        type="email"
                        placeholder="your@email.com"
                        className="h-11 border-input bg-background"
                      />
                      <Problem field="email" text={errors.email} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-foreground"
                      >
                        Phone Number
                      </label>
                      <Input
                        {...inputProps("phone", errors.phone)}
                        autoComplete="tel"
                        type="tel"
                        placeholder="+971 50 123 4567"
                        className="h-11 border-input bg-background"
                      />
                      <Problem field="phone" text={errors.phone} />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="service"
                        className="text-sm font-medium text-foreground"
                      >
                        Service Type
                      </label>
                      <Select value={service} onValueChange={setService}>
                        <SelectTrigger id="service" className="h-11! w-full border-input bg-background">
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
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      {...inputProps("message", errors.message)}
                      placeholder="Tell us about your project..."
                      rows={5}
                      className="min-h-64 resize-none border-input bg-background"
                    />
                    <Problem field="message" text={errors.message} />
                  </div>

                  <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base font-semibold">
                    Send via WhatsApp
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
                  <div role="status">
                    {sent && (
                      <p className="rounded-2xl bg-soft px-5 py-4 text-sm leading-relaxed">
                        <strong>Almost done: now press Send in WhatsApp.</strong> We receive your enquiry only after that.
                        WhatsApp did not open? <a href={sent} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open it again</a> or
                        write to <a href={`mailto:${settings.email}`} className="font-semibold underline">{settings.email}</a>.
                      </p>
                    )}
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    Opens WhatsApp with your details filled in. Prefer email? Write to{" "}
                    <a href={`mailto:${settings.email}`} className="text-brand underline">{settings.email}</a>
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group block"
                >
                  <Card className="h-full rounded-3xl border-0 bg-card shadow-none transition-shadow group-hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-soft">
                        <info.icon className="w-5 h-5 text-brand" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      <p className="break-words font-semibold transition-colors group-hover:text-brand">
                        {info.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden rounded-3xl border-0 bg-card py-0 shadow-none">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-card">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d232576.95198762097!2d54.26543684082034!3d24.35364568883139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e440f723ef2b9%3A0xc7cc2e9341971108!2sAbu%20Dhabi%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1706789012345!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(1) contrast(1.1)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                    title="STGC Location Map"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
