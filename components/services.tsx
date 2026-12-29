"use client"

import { useContent } from "@/components/content-provider"
import Link from "next/link"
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
        <SectionHeading eyebrow={page.servicesEyebrow} title={page.servicesTitle} text={page.servicesText} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}><ServiceCard service={service} /></Reveal>
          ))}
          <div className="flex flex-col justify-center rounded-3xl bg-primary p-8 text-primary-foreground">
            <PhoneCall className="size-10" />
            <h3 className="mt-6 font-serif text-2xl font-semibold">{page.helpTitle}</h3>
            <p className="mt-3 leading-relaxed">{page.helpText}</p>
            <Button asChild size="lg" className="mt-7 h-12 rounded-full bg-foreground text-base text-background hover:bg-foreground/85">
              <Link href="/#contact">Talk to us</Link>
            </Button>
            <a href={telHref(settings.phone)} className="mt-2 py-2 text-center font-semibold underline underline-offset-4">
              {settings.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
