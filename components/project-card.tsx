import Link from "next/link"
import { ArrowUpRight, Calendar, MapPin } from "lucide-react"
import { sized } from "@/lib/types"
import type { Project } from "@/lib/types"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="dark group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-background text-foreground outline-none transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url('${sized(project.image, 800)}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 via-40% to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
        {project.category}
      </span>
      <span className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full bg-background/80 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <ArrowUpRight className="size-5" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="mb-3 flex gap-4 text-xs text-foreground/80">
          <span className="flex items-center gap-1.5"><Calendar className="size-3.5" />{project.year}</span>
          <span className="flex items-center gap-1.5"><MapPin className="size-3.5" />{project.location}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-foreground/80">{project.description}</p>
        <span className="mt-4 inline-block text-sm font-semibold text-brand">View project details</span>
      </div>
    </Link>
  )
}
