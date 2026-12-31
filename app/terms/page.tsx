import type { Metadata } from "next"
import { Policy } from "@/components/policy"
import { getContent } from "@/lib/content"

export const metadata: Metadata = { title: "Terms of Service | STGC", description: "The terms for using the STGC website." }

export default async function TermsPage() {
  const { settings } = await getContent()
  return (
    <Policy
      title="Terms of Service"
      intro="These terms cover the use of this website. Work that we carry out is covered by the quotation or contract agreed for it."
      sections={[
        { title: "Information on this website", text: "We describe our services and projects as accurately as we can, but details may change. Images are illustrative and do not document specific projects or company assets." },
        { title: "Quotes and orders", text: "Nothing on this website is a binding offer. Prices, dates and scope are agreed only in a written quotation, purchase order or contract." },
        { title: "Using the website", text: "Please use the website lawfully. Do not try to disrupt it, gain access to private areas or send false enquiries." },
        { title: "Content", text: "The texts, logo and images on this website may not be copied for commercial use without our permission." },
        { title: "Links to other services", text: "The website links to services such as WhatsApp and Google Maps. We do not control them, and their own terms apply." },
        { title: "Questions", text: <>Write to <a href={`mailto:${settings.email}`} className="text-brand underline">{settings.email}</a>.</> },
      ]}
    />
  )
}
