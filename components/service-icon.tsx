/* eslint-disable @next/next/no-img-element */
import { iconNames } from "@/lib/types"
import type { IconName } from "@/lib/types"

/** Icons from the company profile. They have black lines, so keep them on a light background. */
export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  return <img src={`/brand/icons/${iconNames.includes(name) ? name : "wrench"}.svg`} alt="" className={className} />
}
