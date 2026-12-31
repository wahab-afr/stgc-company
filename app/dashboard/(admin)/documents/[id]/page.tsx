import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DocumentViewer } from "@/components/dashboard/document-viewer"
import { getCompanies, getDoc } from "@/lib/business"
import { documentName, logoOf } from "@/lib/documents"

type Props = { params: Promise<{ id: string }> }

// browsers suggest this title as the file name when printing to PDF
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = await getDoc((await params).id)
  return doc ? { title: documentName(doc) } : {}
}

export default async function DocumentPage({ params }: Props) {
  const doc = await getDoc((await params).id)
  if (!doc) notFound()
  const company = (await getCompanies()).find((c) => c.id === doc.companyId)
  const images = { logo: logoOf(company), stamp: company?.stamp ?? "", signature: company?.signature ?? "" }
  return <DocumentViewer doc={doc} images={images} />
}
