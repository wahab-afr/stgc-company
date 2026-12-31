"use client"
/* eslint-disable @next/next/no-img-element */

import { useContent } from "@/components/content-provider"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { sized } from "@/lib/types"

const optionStyles = ["bg-card", "bg-primary text-primary-foreground", "dark bg-background text-foreground"]

export function WhyChooseUs() {
  const { page } = useContent()
  const values = page.valuesText.split(",").map((v) => v.trim()).filter(Boolean)
  return (
    <>
      <section id="why-us" className="scroll-mt-16 bg-background pb-24">
        <div className="container mx-auto grid items-stretch gap-10 px-4 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <SectionHeading left eyebrow={page.whyEyebrow} title={page.whyTitle} text={page.whyText1} />
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {page.facts.map((fact, i) => (
                <Reveal key={i} delay={i * 0.05} className="rounded-2xl bg-muted px-4 py-4 sm:px-6 sm:py-5">
                  <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-semibold sm:text-xl">{fact.value}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal className="dark mt-4 rounded-2xl bg-background p-7 text-foreground">
              <h3 className="text-xl font-semibold text-brand">{page.leadershipTitle}</h3>
              <p className="mt-2.5 leading-relaxed text-foreground/90">{page.whyText2}</p>
            </Reveal>
          </div>
          <Reveal className="relative min-h-80">
            <img src={sized(page.whyImage, 1200)} alt="STGC site engineering and supervision" loading="lazy" className="absolute inset-0 size-full rounded-3xl object-cover" />
          </Reveal>
        </div>
      </section>

      <section id="vision" className="scroll-mt-16 bg-background pb-24">
        <div className="container mx-auto px-4">
          <SectionHeading left eyebrow={page.visionEyebrow} title={page.visionTitle} />
          <div className="grid gap-6 lg:grid-cols-[1.65fr_1fr]">
            <div className="flex flex-col gap-6">
              <Reveal className="dark overflow-hidden rounded-3xl bg-background text-foreground">
                <img src="/brand/sign.webp" alt="STGC sign at the office entrance" loading="lazy" className="h-56 w-full object-cover md:h-72" />
                <p className="px-7 py-7 text-lg leading-relaxed md:text-xl">{page.visionText}</p>
              </Reveal>
              <Reveal className="overflow-hidden rounded-3xl bg-muted">
                <h3 className="dark rounded-3xl bg-background px-7 py-4 text-lg font-semibold text-foreground">{page.valuesTitle}</h3>
                <ul className="grid grid-cols-2 gap-3 p-5 md:grid-cols-4">
                  {values.map((value) => (
                    <li key={value} className="rounded-full bg-card px-3 py-2.5 text-center text-sm font-semibold">{value}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.08} className="overflow-hidden rounded-3xl bg-muted">
              <h3 className="rounded-3xl bg-primary px-7 py-5 text-xl font-semibold text-primary-foreground">{page.featuresTitle}</h3>
              <ol className="space-y-7 p-7">
                {page.features.map((feature, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-soft text-sm font-semibold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-semibold">{feature.title}</h4>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{feature.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contract-options" className="scroll-mt-16 bg-muted py-24">
        <div className="container mx-auto px-4">
          <SectionHeading left eyebrow={page.modelsEyebrow} title={page.modelsTitle} />
          <div className="grid gap-6 md:grid-cols-3">
            {page.models.map((model, i) => (
              <Reveal key={i} delay={i * 0.08} className={`rounded-3xl p-5 pb-9 ${optionStyles[i % 3]}`}>
                <p className={`rounded-full px-4 py-2 text-center font-semibold text-[#14191d] ${i % 3 === 0 ? "bg-soft" : "bg-white"}`}>{model.title}</p>
                {model.headline && <h3 className="mt-8 px-2 text-2xl font-semibold">{model.headline}</h3>}
                <p className={`px-2 leading-relaxed ${model.headline ? "mt-3" : "mt-8"}`}>{model.description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="dark relative mt-6 overflow-hidden rounded-3xl bg-background text-foreground">
            <img src="/brand/truck.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
            <div className="relative max-w-3xl px-7 py-12 md:px-10">
              <h3 className="text-2xl font-semibold md:text-3xl">{page.supportTitle}</h3>
              <p className="mt-3 text-lg leading-relaxed">{page.supportText}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
