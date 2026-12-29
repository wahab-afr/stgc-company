import Link from "next/link"
import { DocumentList } from "@/components/dashboard/document-list"
import { NewDocumentCards } from "@/components/dashboard/new-document-cards"
import { Button } from "@/components/ui/button"
import { getDocs } from "@/lib/business"

export default async function DocumentsPage() {
  const docs = await getDocs()
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl font-bold">Invoices & Documents</h1>
      <div className="mb-10"><NewDocumentCards /></div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-serif text-xl font-bold">Recent documents</p>
        <Button asChild variant="outline" size="sm"><Link href="/dashboard/history">View full history ({docs.length})</Link></Button>
      </div>
      {docs.length === 0 && <p className="text-muted-foreground">Nothing here yet. Documents appear as soon as you generate them.</p>}
      <DocumentList docs={docs.slice(0, 5)} />
    </>
  )
}
