"use client"
/* eslint-disable @next/next/no-img-element */

import { SectionLink } from "@/components/section-link"
import { useContent } from "@/components/content-provider"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { sized } from "@/lib/types"

const heroSizes = (url: string) =>
  url === "/brand/hero.webp" ? "/brand/hero-640.webp 640w, /brand/hero-800.webp 800w, /brand/hero-960.webp 960w, /brand/hero.webp 1400w"
  : sized(url, 640) !== url ? [640, 960, 1400].map((w) => `${sized(url, w)} ${w}w`).join(", ")
  : undefined

export function Hero() {
  const { settings } = useContent()
  const still = useReducedMotion()
  // the profile picture has a clear background; an uploaded photo gets a frame instead
  const cutout = settings.heroImage.startsWith("/brand/")
  // only moves, never hidden: the text and picture must show before JavaScript has loaded
  const enter = (delay: number) => ({
    initial: { y: still ? 0 : 24 },
    animate: { y: 0 },
    transition: { duration: 0.6, delay },
  })
  return (
    <section className="relative overflow-hidden bg-background pt-20">
      <div className="container relative mx-auto grid items-center gap-x-8 gap-y-4 px-4 pb-14 pt-10 lg:min-h-[640px] lg:grid-cols-[1fr_1.05fr] lg:pb-20">
        <div className="relative z-10">
          <motion.div {...enter(0)} className="mb-7 flex flex-wrap gap-2 text-sm font-semibold">
            <span className="rounded-full bg-primary px-5 py-2 text-primary-foreground">{settings.heroBadge}</span>
            <span className="rounded-full bg-muted px-5 py-2">Transport & contracting</span>
          </motion.div>

          <motion.h1 {...enter(0.08)} className="mb-6 font-serif text-4xl font-semibold leading-[1.32] tracking-tight sm:text-5xl sm:leading-[1.32] xl:text-[3.2rem] xl:leading-[1.32]">
            {settings.heroTitle}{" "}
            {settings.heroHighlight && (
              <span className={`rounded-xl bg-primary box-decoration-clone px-3 [padding-block:0] text-primary-foreground ${settings.heroHighlight.length <= 14 ? "whitespace-nowrap" : ""}`}>{settings.heroHighlight}</span>
            )}{" "}
            {settings.heroTitleEnd}
          </motion.h1>

          <motion.p {...enter(0.16)} className="mb-9 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {settings.heroText}
          </motion.p>

          <motion.div {...enter(0.24)} className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-12 rounded-full px-7 text-base font-semibold" asChild>
              <SectionLink href="/#contact">Get a Quote <ArrowRight className="size-5" /></SectionLink>
            </Button>
            <Button size="lg" variant="outline" className="h-12 rounded-full border-foreground/20 px-7 text-base font-semibold" asChild>
              <SectionLink href="/#services">Our Services</SectionLink>
            </Button>
          </motion.div>
        </div>

        <div className="relative">
          <svg viewBox="450 0 510 540" preserveAspectRatio="none" aria-hidden className="absolute -inset-x-6 -top-36 h-[calc(100%+15rem)] w-[calc(100%+3rem)] fill-soft lg:-right-24 lg:w-[calc(100%+7.5rem)]">
            <path d="M479.6 0H765L657.4 135.6C568.5 241.6 414.2 138.8 479.6 0Z" />
            <path d="M935.8 540H627L737.2 401.5C836.5 283 1009 398 935.8 540Z" />
          </svg>
          <img
            src={sized(settings.heroImage, 1400)}
            srcSet={heroSizes(settings.heroImage)}
            sizes="(min-width: 1024px) 50vw, 100vw"
            width={1400}
            height={1077}
            alt="STGC engineers, trucks and heavy equipment"
            fetchPriority="high"
            className={cutout ? "relative h-auto w-full" : "relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"}
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.dl {...enter(0.35)} className="dark grid grid-cols-2 gap-y-8 rounded-3xl bg-background px-6 py-8 text-foreground md:flex md:justify-around md:px-10">
          {settings.stats.map((stat, index) => (
            <div key={index} className="flex flex-col-reverse justify-end text-center">
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-serif text-3xl font-semibold text-brand md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
