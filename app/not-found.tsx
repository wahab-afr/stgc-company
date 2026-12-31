import type { Metadata } from "next"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Page not found | STGC" }

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo className="mb-10 h-20" />
      <p className="font-serif text-7xl font-bold text-brand">404</p>
      <h1 className="mt-4 font-serif text-2xl font-bold">Page not found</h1>
      <Button asChild size="lg" className="mt-8"><a href="/">Back to home</a></Button>
    </main>
  )
}
