"use client"
/* eslint-disable @next/next/no-img-element */

import { SectionLink } from "@/components/section-link"
import { useContent } from "@/components/content-provider"
import { ArrowRight, Phone } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { telHref } from "@/lib/types"

export function CTASection() {
  const { settings, page } = useContent()
  return (
    <section className="bg-background pb-24">
      <div className="container mx-auto px-4">
        <Reveal className="dark relative rounded-3xl bg-background text-foreground">
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <img src="/brand/site.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          </div>
          <div className="relative max-w-3xl px-7 py-14 md:px-14 md:py-20">
            <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground">{page.ctaEyebrow}</span>
            <h2 className="mt-6 text-balance font-serif text-3xl font-semibold leading-[1.15] md:text-5xl">
              {page.ctaTitle} <span className="text-brand">{page.ctaHighlight}</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85">{page.ctaText}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 rounded-full px-7 text-base font-semibold" asChild>
                <SectionLink href="/#contact">Get a Quote <ArrowRight className="size-5" /></SectionLink>
              </Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full border-white/30 bg-transparent px-7 text-base font-semibold" asChild>
                <a href={telHref(settings.phone)}><Phone className="size-5" /> Call Us Now</a>
              </Button>
            </div>
          </div>
          <img src="/brand/helmet.webp" alt="" loading="lazy" className="absolute -bottom-10 right-8 hidden w-72 drop-shadow-2xl lg:block" />
        </Reveal>
      </div>
    </section>
  )
}
