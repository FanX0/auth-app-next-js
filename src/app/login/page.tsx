import { redirect } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { getSession } from "@/features/auth/lib/session"

export default async function LoginPage() {
  const user = await getSession()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12 text-gray-950">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </main>
  )
}
