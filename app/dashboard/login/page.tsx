import { redirect } from "next/navigation"
import { SignIn, SignOutButton } from "@clerk/nextjs"
import { PasswordLogin } from "@/components/dashboard/password-login"
import { Logo } from "@/components/logo"
import { Skyline } from "@/components/skyline"
import { Button } from "@/components/ui/button"
import { clerkAccess } from "@/lib/auth"
import { adminEmails, clerkMode, missingKeys } from "@/lib/clerk-config"

function Box({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 [--form-bar:var(--card)]">
      <h1 className="mb-6 font-serif text-2xl font-semibold">Dashboard sign-in</h1>
      {children}
    </div>
  )
}

async function Login() {
  if (!clerkMode) return <Box><PasswordLogin /></Box>

  const missing = [...missingKeys, ...(adminEmails.length ? [] : ["ADMIN_EMAILS"])]
  if (missing.length) {
    return (
      <Box>
        <p className="text-sm text-muted-foreground">Sign-in is not finished yet. Add these settings, then build and start the app again:</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm wrap-anywhere">{missing.map((name) => <li key={name}>{name}</li>)}</ul>
      </Box>
    )
  }

  const { status, email } = await clerkAccess()
  if (status === "allowed") redirect("/dashboard")
  if (status === "denied") {
    return (
      <Box>
        <p className="text-sm text-muted-foreground wrap-anywhere">{email ?? "This account"} does not have access to this dashboard. Its email must be verified and on the admin list.</p>
        <SignOutButton redirectUrl="/dashboard/login"><Button className="mt-5">Use another account</Button></SignOutButton>
      </Box>
    )
  }
  return <SignIn routing="hash" fallbackRedirectUrl="/dashboard" withSignUp={false} appearance={{ elements: { footerAction: { display: "none" } } }} />
}

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-muted lg:grid-cols-2">
      <div className="dark relative hidden overflow-hidden border-l-[14px] border-primary bg-background text-foreground lg:flex lg:flex-col lg:items-center lg:justify-center">
        <div aria-hidden className="absolute -top-16 right-32 h-72 w-20 rotate-45 rounded-full bg-primary" />
        <div aria-hidden className="absolute -top-10 right-2 h-72 w-20 rotate-45 rounded-full bg-secondary" />
        <Logo light className="h-32" />
        <p className="mt-8 font-serif text-lg font-semibold uppercase text-brand">From foundation to finish</p>
        <Skyline className="absolute inset-x-0 bottom-0 w-full px-10 text-primary" />
      </div>
      <div className="flex flex-col items-center justify-center px-4 py-8">
        <Logo className="mb-8 h-20 lg:hidden" />
        <Login />
      </div>
    </main>
  )
}
