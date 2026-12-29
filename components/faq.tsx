"use client"

import { useContent } from "@/components/content-provider"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "@/components/section-heading"

export function FAQ() {
  const { faqs, page } = useContent()
  if (faqs.length === 0) return null
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto grid gap-x-16 px-4 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading left eyebrow={page.faqEyebrow} title={page.faqTitle} />
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={String(i)} className="rounded-2xl border-0 bg-muted px-6 data-[state=open]:bg-soft">
              <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">{faq.q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-foreground/80">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
