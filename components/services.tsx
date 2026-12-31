"use client"

import { SectionLink } from "@/components/section-link"
import { useContent } from "@/components/content-provider"
import { PhoneCall } from "lucide-react"
import { telHref } from "@/lib/types"
import { Reveal } from "@/components/reveal"
import { ServiceCard } from "@/components/service-card"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"

export function Services() {
  const { services, settings, page } = useContent()
  return (
    <section id="services" className="scroll-mt-16 bg-background py-24">
      <div className="container mx-auto px-4">
        <SectionHeading left eyebrow={page.servicesEyebrow} title={page.servicesTitle} text={page.servicesText} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}><ServiceCard service={service} /></Reveal>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-6 rounded-3xl bg-primary p-8 text-primary-foreground lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            <PhoneCall className="mt-1 size-9 shrink-0" />
            <div>
              <h3 className="text-2xl font-semibold">{page.helpTitle}</h3>
              <p className="mt-2 leading-relaxed">{page.helpText}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={telHref(settings.phone)} className="px-3 py-2 text-center font-semibold underline underline-offset-4">{settings.phone}</a>
            <Button asChild size="lg" className="h-12 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/85">
              <SectionLink href="/#contact">Get a Quote</SectionLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
