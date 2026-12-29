import type { Metadata } from "next"
import { ClerkProvider } from "@clerk/nextjs"
import { clerkReady } from "@/lib/clerk-config"

export const metadata: Metadata = { title: "STGC Dashboard", robots: { index: false, follow: false } }

// same colours as the dashboard
const appearance = {
  variables: {
    colorPrimary: "#faa51a", colorPrimaryForeground: "#14191d", colorBackground: "#ffffff", colorForeground: "#14191d",
    colorMutedForeground: "#545a5f", colorNeutral: "#14191d", colorInput: "#ffffff", colorInputForeground: "#14191d", colorDanger: "#c0281c",
  },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!clerkReady) return children
  return (
    <ClerkProvider appearance={appearance} signInUrl="/dashboard/login" afterSignOutUrl="/dashboard/login" telemetry={false}>
      {children}
    </ClerkProvider>
  )
}
