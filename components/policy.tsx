import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

/** Page layout for the privacy, terms and cookie pages. */
export function Policy({ title, intro, sections }: { title: string; intro: string; sections: { title: string; text: React.ReactNode }[] }) {
  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-3xl px-4 pb-24 pt-36">
        <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: 31 December 2026</p>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
        {sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="font-serif text-2xl font-semibold">{s.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
