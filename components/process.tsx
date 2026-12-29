"use client"

import { useContent } from "@/components/content-provider"
import { MessageSquare, ClipboardList, Hammer, CheckCircle } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const icons = [MessageSquare, ClipboardList, Hammer, CheckCircle]

export function Process() {
  const { page } = useContent()
  const steps = page.steps.map((s, i) => ({ ...s, icon: icons[i % icons.length], number: String(i + 1).padStart(2, "0") }))
  return (
    <section id="process" className="dark scroll-mt-16 bg-background py-24 text-foreground">
      <div className="container mx-auto px-4">
        <SectionHeading left eyebrow={page.processEyebrow} title={page.processTitle} text={page.processText} />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 0.1} className="h-full rounded-3xl bg-card p-7">
                <div className="mb-7 flex items-center justify-between">
                  <span className="rounded-full bg-primary px-4 py-1.5 font-serif text-lg font-semibold text-primary-foreground">{step.number}</span>
                  <step.icon className="size-7 text-brand" />
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
