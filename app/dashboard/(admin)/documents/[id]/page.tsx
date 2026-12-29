import { notFound } from "next/navigation"
import { DocumentViewer } from "@/components/dashboard/document-viewer"
import { getCompanies, getDoc } from "@/lib/business"
import { logoOf } from "@/lib/documents"

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const doc = await getDoc((await params).id)
  if (!doc) notFound()
  const company = (await getCompanies()).find((c) => c.id === doc.companyId)
  const images = { logo: logoOf(company), stamp: company?.stamp ?? "", signature: company?.signature ?? "" }
  return <DocumentViewer doc={doc} images={images} />
}
