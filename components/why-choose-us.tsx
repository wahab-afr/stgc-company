"use client"
/* eslint-disable @next/next/no-img-element */

import { useContent } from "@/components/content-provider"
import { ShieldCheck, Clock, Coins, Headphones } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { sized } from "@/lib/types"

const icons = [ShieldCheck, Clock, Coins, Headphones]

export function WhyChooseUs() {
  const { page } = useContent()
  const features = page.features.map((f, i) => ({ ...f, icon: icons[i % icons.length] }))
  return (
    <section id="why-us" className="scroll-mt-16 overflow-x-clip bg-muted py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <Reveal className="relative">
            <img src={sized(page.whyImage, 1200)} alt="" loading="lazy" className="aspect-[4/5] max-h-[620px] w-full rounded-3xl object-cover" />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-primary px-7 py-5 text-primary-foreground">
              <p className="font-serif text-4xl font-semibold leading-none">{page.whyYears}</p>
              <p className="mt-1.5 text-sm font-medium">{page.whyYearsLabel}</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading left eyebrow={page.whyEyebrow} title={page.whyTitle} text={page.whyText1} />
            <p className="-mt-5 mb-9 max-w-2xl leading-relaxed text-muted-foreground">{page.whyText2}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <Reveal key={index} delay={index * 0.06} className="rounded-2xl bg-card p-6">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-soft text-brand">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="mb-1.5 font-serif text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow={page.modelsEyebrow} title={page.modelsTitle} />
          <div className="grid gap-6 md:grid-cols-3">
            {page.models.map((model, index) => (
              <Reveal key={index} delay={index * 0.08} className="overflow-hidden rounded-3xl bg-card">
                <h3 className="bg-soft px-7 py-5 font-serif text-xl font-semibold">{model.title}</h3>
                <p className="px-7 py-6 leading-relaxed text-muted-foreground">{model.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
