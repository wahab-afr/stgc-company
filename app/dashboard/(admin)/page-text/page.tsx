import Link from "next/link"
import { savePage } from "@/app/dashboard/actions"
import { ActionForm, Field, ImageField, Rows } from "@/components/dashboard/form"
import { getFreshContent } from "@/lib/content"
import { fingerprint } from "@/lib/fingerprint"
import { cardRules, factRules, modelRules, pageRules } from "@/lib/rules"
import { pageFields } from "@/lib/page-text"

export default async function PageTextPage() {
  const { page } = await getFreshContent()
  return (
    <>
      <h1 className="mb-2 font-serif text-3xl font-bold">Landing Page Text</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        The top section, phone and email are under{" "}
        <Link href="/dashboard/settings" className="text-brand underline">Contact & Homepage</Link>.
      </p>
      <ActionForm action={savePage} base={fingerprint(page)} submit="Save changes">
        {pageFields.map((s) => (
          <section key={s.section} className="space-y-4 rounded-xl border border-border bg-card p-5">
            <h2 className="font-serif text-xl font-bold">{s.section}</h2>
            {s.fields.map(([key]) => (
              <Field key={key} name={key} rule={pageRules[key]} defaultValue={page[key]} area={page[key].length > 70} />
            ))}
          </section>
        ))}
        <ImageField name="whyImage" rule={pageRules.whyImage} defaultValue={page.whyImage} />
        <Rows label="Company facts" name="facts" initial={page.facts} rules={factRules} />
        <Rows label="On site list" name="features" initial={page.features} rules={cardRules} area={["description"]} />
        <Rows label="Contract options" name="models" initial={page.models.map((m) => ({ ...m, headline: m.headline ?? "" }))} rules={modelRules} area={["description"]} />
        <Rows label="Process steps" name="steps" initial={page.steps} rules={cardRules} area={["description"]} />
      </ActionForm>
    </>
  )
}
