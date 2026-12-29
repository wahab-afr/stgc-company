import Link from "next/link"
import { Plus } from "lucide-react"
import { docIcons } from "@/components/dashboard/doc-icons"
import { docConfig, docTypes } from "@/lib/documents"

/** One shortcut per document type. */
export function NewDocumentCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {docTypes.map((type) => {
        const Icon = docIcons[type]
        return (
          <Link key={type} href={`/dashboard/documents/new?type=${type}`} className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary hover:bg-soft">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Icon className="size-5" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-muted-foreground">Generate</span>
              <span className="block font-semibold leading-snug">{docConfig[type].label}</span>
            </span>
            <Plus className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
          </Link>
        )
      })}
    </div>
  )
}
