"use client"

import { useContent } from "@/components/content-provider"
import Link from "next/link"
import { ChevronRight, MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { sized, telHref, waHref } from "@/lib/types"

export function DetailHero({
  image,
  section,
  anchor,
  title,
  text,
  eyebrow,
}: {
  image: string
  section: string
  anchor: string
  title: string
  text: string
  eyebrow: string
}) {
  return (
    <header className="relative overflow-hidden bg-background pt-20">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-16 pt-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="py-2 hover:text-brand">Home</Link>
            <ChevronRight className="size-4" />
            <Link href={anchor} className="py-2 hover:text-brand">{section}</Link>
            <ChevronRight className="size-4" />
            <span aria-current="page" className="text-foreground">{title}</span>
          </nav>
          <span className="inline-block rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">{eyebrow}</span>
          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{text}</p>
        </div>
        <div className="relative">
          <div className="absolute -inset-x-10 -bottom-24 -top-32 -skew-x-[28deg] rounded-[5rem] bg-soft" />
          <div className="relative aspect-[4/3] rounded-3xl bg-cover bg-center" style={{ backgroundImage: `url('${sized(image, 1200)}')` }} />
        </div>
      </div>
    </header>
  )
}

export function QuoteSidebar({ subject }: { subject: string }) {
  const { settings } = useContent()
  const message = `Hello STGC, I would like a quote regarding: ${subject}`
  return (
    <aside className="h-fit dark rounded-3xl bg-background p-7 text-foreground lg:sticky lg:top-28">
      <h2 className="font-serif text-2xl font-semibold">Request a quote</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Tell us your location, timeline and scope. We will arrange a consultation and site visit.
      </p>
      <div className="mt-6 space-y-3">
        <Button asChild size="lg" className="w-full">
          <a href={waHref(settings.whatsapp, message)} target="_blank" rel="noopener noreferrer">
            <MessageCircle /> WhatsApp us
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="w-full bg-transparent">
          <a href={telHref(settings.phone)}><Phone /> {settings.phone}</a>
        </Button>
        <Button asChild variant="link" className="w-full">
          <Link href="/#contact">Or use the enquiry form</Link>
        </Button>
      </div>
    </aside>
  )
}
