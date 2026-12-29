import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getCompanies } from "@/lib/business"
import { logoOf } from "@/lib/documents"

export default async function CompaniesPage() {
  const companies = await getCompanies()
  return (
    <>
      <div className="mb-2 flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold">My Companies</h1>
        <Button asChild><Link href="/dashboard/companies/new"><Plus /> Add company</Link></Button>
      </div>
      <p className="mb-6 text-sm text-muted-foreground">The companies you issue documents from, with their logo, stamp and signature.</p>
      <ul className="space-y-3">
        {companies.map((c) => (
          <li key={c.id}>
            <Link href={`/dashboard/companies/${c.id}`} className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary">
              <span className="flex h-14 w-36 shrink-0 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {logoOf(c) ? <img src={logoOf(c)} alt="" className="max-h-full max-w-full object-contain" /> : <span className="rounded-lg bg-foreground px-4 py-2 font-serif text-lg font-semibold text-background">{c.short}</span>}
              </span>
              <span className="min-w-0 flex-1 basis-56">
                <span className="block font-medium">{c.name}</span>
                <span className="text-sm text-muted-foreground">{c.address} · {c.trn ? `TRN ${c.trn}` : "No TRN added"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
