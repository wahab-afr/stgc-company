import { money } from "@/lib/documents"

export type Month = { key: string; short: string; long: string; fils: number; count: number }

const compact = (fils: number) => (fils / 100).toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 })

/** Invoice totals per month: orange columns on black, like the chart in the company profile. */
export function MonthChart({ months }: { months: Month[] }) {
  const top = Math.max(...months.map((m) => m.fils), 1)
  return (
    <ul className="flex h-56 items-stretch gap-2 border-b border-border">
      {months.map((m) => {
        const details = `${m.count} ${m.count === 1 ? "invoice" : "invoices"}`
        return (
          <li key={m.key} tabIndex={0} aria-label={`${m.long}: AED ${money(m.fils)}, ${details}`} className="group relative flex flex-1 flex-col items-center justify-end rounded-t-lg outline-none hover:bg-card focus-visible:bg-card">
            <span className="mb-1.5 text-xs font-medium">{m.fils ? compact(m.fils) : "0"}</span>
            <span className="w-6 rounded-t bg-primary transition-[filter] group-hover:brightness-110" style={{ height: `${(m.fils / top) * 72}%` }} />
            <span className="absolute -bottom-7 text-xs text-muted-foreground">{m.short}</span>
            <span aria-hidden className="pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg border border-border bg-popover px-3 py-2 text-center shadow-lg group-hover:block group-focus-visible:block group-first:left-0 group-last:right-0">
              <span className="block text-sm font-semibold">AED {money(m.fils)}</span>
              <span className="block text-xs text-muted-foreground">{m.long} · {details}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
