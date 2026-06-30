import { redirect } from "next/navigation"
import { RegisterForm } from "@/components/auth/register-form"
import { getSession } from "@/features/auth/lib/session"

export default async function RegisterPage() {
  const user = await getSession()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12 text-gray-950">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </main>
  )
}
