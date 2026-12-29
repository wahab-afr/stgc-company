export function SectionHeading({ eyebrow, title, text, left }: { eyebrow: string; title: string; text?: string; left?: boolean }) {
  return (
    <div className={left ? "mb-10 max-w-3xl" : "mx-auto mb-14 max-w-3xl text-center"}>
      <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground">{eyebrow}</span>
      <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.15] tracking-tight md:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  )
}
