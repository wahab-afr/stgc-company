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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      "New enquiry from the STGC website",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Service: ${service || "-"}`,
      "",
      data.get("message"),
    ].join("\n")
    window.open(waHref(settings.whatsapp, message), "_blank", "noopener,noreferrer")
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
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-foreground"
                      >
                        Full Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                        className="h-11 border-input bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="h-11 border-input bg-background"
                      />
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
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+971 XX XXX XXXX"
                        className="h-11 border-input bg-background"
                      />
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
                      id="message"
                      name="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      required
                      className="min-h-64 resize-none border-input bg-background"
                    />
                  </div>

                  <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base font-semibold">
                    Send via WhatsApp
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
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
