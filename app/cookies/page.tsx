import type { Metadata } from "next"
import { Policy } from "@/components/policy"
import { getContent } from "@/lib/content"

export const metadata: Metadata = { title: "Cookie Policy | STGC", description: "How cookies are used on the STGC website." }

export default async function CookiesPage() {
  const { settings } = await getContent()
  return (
    <Policy
      title="Cookie Policy"
      intro="Cookies are small files that a website saves in your browser."
      sections={[
        { title: "Our public pages", text: "The public pages of this website do not set cookies of their own. Our visitor statistics work without cookies." },
        { title: "Google Maps", text: "The contact section shows a map from Google. Google may set its own cookies when the map loads." },
        { title: "Staff sign-in", text: "Our private staff dashboard uses cookies to keep staff signed in. They are not used for visitors of the public pages." },
        { title: "Your choices", text: "You can block or delete cookies in your browser settings. The public pages keep working without them, except perhaps the map." },
        { title: "Questions", text: <>Write to <a href={`mailto:${settings.email}`} className="text-brand underline">{settings.email}</a>.</> },
      ]}
    />
  )
}
