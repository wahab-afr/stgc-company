"use client"
/* eslint-disable @next/next/no-img-element */

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useContent } from "@/components/content-provider"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { sized } from "@/lib/types"
import type { Project } from "@/lib/types"

function ProjectItem({ project, dark }: { project: Project; dark: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex h-full flex-col rounded-2xl p-5 outline-none transition-shadow sm:p-6 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary ${
        dark ? "dark bg-background text-foreground" : "bg-muted"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3.5 py-1 text-sm font-semibold ${dark ? "bg-primary text-primary-foreground" : "bg-foreground text-background"}`}>
          {project.year}
        </span>
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          {project.location}
          <ArrowUpRight className="size-4 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
      <h4 className={`mt-4 text-lg font-semibold ${dark ? "text-brand" : ""}`}>{project.title}</h4>
      <p className={`mt-2 line-clamp-3 text-sm leading-relaxed sm:line-clamp-none ${dark ? "text-foreground/90" : "text-muted-foreground"}`}>{project.description}</p>
    </Link>
  )
}

/** Uses the projects that have a key figure called "days". */
function Durations({ projects, title, text }: { projects: Project[]; title: string; text: string }) {
  const rows = projects
    .map((p) => ({ slug: p.slug, title: p.title, days: Number(p.facts.find((f) => /^days?$/i.test(f.label))?.value) }))
    .filter((r) => r.days > 0)
    .sort((a, b) => b.days - a.days)
  if (rows.length < 2) return null
  return (
    <Reveal className="dark relative mt-16 rounded-3xl bg-background px-7 py-10 text-foreground md:px-12">
      <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
      <p className="mt-2 font-medium text-brand">{text}</p>
      <dl className="mt-8 space-y-5 lg:mr-64">
        {rows.map((r) => (
          <div key={r.slug} className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[230px_1fr]">
            <dt>{r.title}</dt>
            <dd className="flex items-center gap-4">
              <span className="flex-1">
                <span className="block h-3 rounded-full bg-primary" style={{ width: `${(r.days / rows[0].days) * 100}%` }} />
              </span>
              <span className="w-7 text-right font-semibold tabular-nums">{r.days}</span>
            </dd>
          </div>
        ))}
      </dl>
      <img src="/brand/helmet.webp" alt="" loading="lazy" className="absolute -bottom-6 right-8 hidden w-56 lg:block" />
    </Reveal>
  )
}

export function Projects() {
  const { projects, page } = useContent()
  const [filter, setFilter] = useState("All")
  const categories = [...new Set(projects.map((p) => p.category))]
  const groups = categories
    .filter((c) => filter === "All" || c === filter)
    .map((c) => ({ category: c, items: projects.filter((p) => p.category === c) }))

  return (
    <section id="projects" className="scroll-mt-16 bg-background py-24">
      <div className="container mx-auto px-4">
        <SectionHeading left eyebrow={page.projectsEyebrow} title={page.projectsTitle} text={page.projectsText} />
        <div className="mb-12 flex flex-wrap gap-3">
          {["All", ...categories].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-soft"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-20">
          {groups.map(({ category, items }) => {
            const years = items.map((p) => p.year).sort()
            const span = years[0] === years[years.length - 1] ? years[0] : `${years[0]} – ${years[years.length - 1]}`
            return (
              <div key={category} className="grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-8">
                <div className="flex flex-col">
                  <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h3 className="text-2xl font-medium md:text-3xl">{category}</h3>
                    <span className="rounded-full bg-soft px-4 py-1 text-sm font-semibold">{span}</span>
                  </div>
                  <div className="relative min-h-60 flex-1">
                    <img src={sized(items[0].image, 1000)} alt="" loading="lazy" className="absolute inset-0 size-full rounded-3xl object-cover" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((project, i) => {
                    const alone = i === items.length - 1 && items.length % 2 === 1
                    return (
                      <Reveal key={project.slug} delay={(i % 2) * 0.06} className={alone ? "sm:col-span-2" : ""}>
                        <ProjectItem project={project} dark={alone} />
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {filter === "All" && <Durations projects={projects} title={page.durationsTitle} text={page.durationsText} />}
        <p className="mt-10 text-sm text-muted-foreground">Images are illustrative and do not document specific projects or company assets.</p>
      </div>
    </section>
  )
}
