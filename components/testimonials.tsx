"use client"

import { useContent } from "@/components/content-provider"
import { Quote } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Testimonials() {
  const { testimonials, page } = useContent()
  if (testimonials.length === 0) return null
  return (
    <section className="bg-muted py-24">
      <div className="container mx-auto px-4">
        <SectionHeading left eyebrow={page.testimonialsEyebrow} title={page.testimonialsTitle} text={page.testimonialsText} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delay={(index % 3) * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl bg-card p-7">
                <Quote className="mb-5 size-9 fill-primary text-primary" />
                <blockquote className="mb-7 flex-1 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption className="border-t border-border pt-5">
                  <p className="font-serif font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{[testimonial.role, testimonial.company].filter(Boolean).join(", ")}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
