/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { sized } from "@/lib/types"
import type { Service } from "@/lib/types"
import { ServiceIcon } from "@/components/service-icon"

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-muted outline-none transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="h-40 overflow-hidden sm:h-48">
        <img src={sized(service.image, 800)} alt={`${service.title} work`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex items-center gap-4 bg-soft px-6 py-4">
        <ServiceIcon name={service.icon} className="size-12 shrink-0" />
        <h3 className="font-serif text-lg font-semibold leading-snug">{service.title}</h3>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
        <ul className="mt-5 hidden flex-1 space-y-2.5 sm:block">
          {service.scope.map((item) => (
            <li key={item.title} className="flex items-start gap-2.5 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              {item.title}
            </li>
          ))}
        </ul>
        <span className="mt-4 flex items-center gap-2 sm:mt-6 text-sm font-semibold text-brand">
          View service details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
