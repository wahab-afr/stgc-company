/* eslint-disable @next/next/no-img-element */

/** The STGC logo with the company name. Use "light" on black backgrounds. */
export function Logo({ light, className = "h-12" }: { light?: boolean; className?: string }) {
  return (
    <img
      src={light ? "/brand/logo-light.svg" : "/brand/logo.svg"}
      alt="STGC - Syed Wahab Shah Transport & General Contracting LLC"
      width={285}
      height={88}
      className={`w-auto max-w-none ${className}`}
    />
  )
}
