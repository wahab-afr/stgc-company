/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { ArrowRight, Briefcase, FileText, FolderKanban, HandCoins, HelpCircle, MessageSquareQuote, Plus, Receipt, Wallet } from "lucide-react"
import { DocumentList } from "@/components/dashboard/document-list"
import { MonthChart, type Month } from "@/components/dashboard/month-chart"
import { NewDocumentCards } from "@/components/dashboard/new-document-cards"
import { Button } from "@/components/ui/button"
import { getDocs } from "@/lib/business"
import { getContent } from "@/lib/content"
import { money, totals, type Doc, type DocType } from "@/lib/documents"

const sum = (docs: Doc[]) => docs.reduce((all, d) => all + totals(d).total, 0)

/** The last six months, oldest first. Months are written as 2026-12. */
function lastMonths(today: string, invoices: Doc[]): Month[] {
  const [year, month] = today.split("-").map(Number)
  return Array.from({ length: 6 }, (_, i) => {
    const date = new Date(Date.UTC(year, month - 6 + i, 1))
    const key = date.toISOString().slice(0, 7)
    const name = (style: "short" | "long") => date.toLocaleDateString("en-GB", { month: style, timeZone: "UTC" })
    const docs = invoices.filter((d) => d.date.startsWith(key))
    return { key, short: name("short"), long: `${name("long")} ${date.getUTCFullYear()}`, fils: sum(docs), count: docs.length }
  })
}

export default async function Overview() {
  const [{ projects, services, testimonials, faqs }, docs] = await Promise.all([getContent(), getDocs()])
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dubai" })
  const ofType = (type: DocType) => docs.filter((d) => d.type === type)
  const thisMonth = (list: Doc[]) => list.filter((d) => d.date.startsWith(today.slice(0, 7)))
  const invoices = ofType("invoice")
  const receipts = ofType("receipt")
  const months = lastMonths(today, invoices)

  const tiles = [
    { label: "Invoiced this month", value: `AED ${money(sum(thisMonth(invoices)))}`, icon: Wallet, href: "/dashboard/history?type=invoice" },
    { label: "Received this month", value: `AED ${money(sum(thisMonth(receipts)))}`, icon: HandCoins, href: "/dashboard/history?type=receipt" },
    { label: "Invoices in total", value: invoices.length, icon: Receipt, href: "/dashboard/history?type=invoice" },
    { label: "All documents", value: docs.length, icon: FileText, href: "/dashboard/history" },
  ]
  const website = [
    { label: "Projects", count: projects.length, icon: FolderKanban, href: "/dashboard/projects" },
    { label: "Services", count: services.length, icon: Briefcase, href: "/dashboard/services" },
    { label: "Testimonials", count: testimonials.length, icon: MessageSquareQuote, href: "/dashboard/content" },
    { label: "FAQs", count: faqs.length, icon: HelpCircle, href: "/dashboard/content" },
  ]

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-primary px-6 py-7 text-primary-foreground md:px-9">
        <div aria-hidden className="absolute -top-10 right-40 hidden h-64 w-24 rotate-45 rounded-full bg-white/20 md:block" />
        <div aria-hidden className="absolute -top-4 right-4 hidden h-64 w-24 rotate-45 rounded-full bg-white/20 md:block" />
        <div className="relative md:pr-64">
          <p className="text-sm font-medium">{new Date(`${today}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold">Overview</h1>
          <p className="mt-1.5">Your invoices, payments and website in one place.</p>
          <Button asChild size="lg" className="mt-5 bg-foreground text-background hover:bg-foreground/85"><Link href="/dashboard/documents/new?type=invoice"><Plus /> New invoice</Link></Button>
        </div>
        <img src="/brand/helmet.webp" alt="" className="absolute bottom-3 right-10 hidden w-52 drop-shadow-xl md:block" />
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary">
            <span className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
              {t.label}
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-soft text-brand"><t.icon className="size-4.5" /></span>
            </span>
            <span className="mt-2 block text-2xl font-semibold tracking-tight wrap-anywhere">{t.value}</span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <section className="dark rounded-2xl bg-background p-6 text-foreground">
          <h2 className="font-serif text-lg font-semibold">Invoiced per month</h2>
          <p className="mb-6 text-sm text-brand">Last six months, AED, all companies</p>
          <div className="pb-7"><MonthChart months={months} /></div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-serif text-lg font-semibold">On your website</h2>
          <ul className="mt-3 divide-y divide-border">
            {website.map((w) => (
              <li key={w.label}>
                <Link href={w.href} className="group flex items-center gap-3 py-3.5">
                  <w.icon className="size-5 text-brand" />
                  <span className="flex-1 group-hover:underline">{w.label}</span>
                  <span className="font-semibold tabular-nums">{w.count}</span>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section>
        <h2 className="mb-3 font-serif text-lg font-semibold">Generate a document</h2>
        <NewDocumentCards />
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-serif text-lg font-semibold">Recent documents</h2>
          <Button asChild variant="outline" size="sm"><Link href="/dashboard/history">View all</Link></Button>
        </div>
        {docs.length === 0 && <p className="text-muted-foreground">Nothing here yet. Documents appear as soon as you generate them.</p>}
        <DocumentList docs={docs.slice(0, 4)} />
      </section>
    </div>
  )
}
