import type { Metadata } from "next"
import { Policy } from "@/components/policy"
import { getContent } from "@/lib/content"

export const metadata: Metadata = { title: "Privacy Policy | STGC", description: "How STGC handles the details you share through this website." }

export default async function PrivacyPage() {
  const { settings } = await getContent()
  return (
    <Policy
      title="Privacy Policy"
      intro="This page explains which details we receive when you use this website, and what we do with them."
      sections={[
        { title: "Details you send us", text: "The contact form asks for your name, email, phone number, the service you need and a message. The form does not store them on this website. It opens WhatsApp with your message filled in, and we receive it only when you press Send there. We also receive the details you give us by phone or email." },
        { title: "How we use them", text: "We use your details to answer your enquiry, prepare a quote, arrange a site visit and carry out the work you order. We do not sell them." },
        { title: "Visitor statistics", text: "We use Vercel Web Analytics to count visits and see which pages are read. It does not use cookies. Our hosting provider also processes technical data, such as your IP address, to deliver the website and keep it secure." },
        { title: "Other services", text: "WhatsApp messages are handled by WhatsApp, and the map in the contact section is loaded from Google Maps. These companies process data under their own privacy policies." },
        { title: "Your choices", text: <>You can ask us what we hold about you, or ask us to correct or delete it. Write to <a href={`mailto:${settings.email}`} className="text-brand underline">{settings.email}</a>. We may need to keep some records, such as invoices, where the law requires it.</> },
      ]}
    />
  )
}
