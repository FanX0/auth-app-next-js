import { redirect } from "next/navigation"
import { LogoutButton } from "@/components/auth/logout-button"
import { Navbar } from "@/components/layout/navbar"
import { PageHeader } from "@/components/shared/page-header"
import { getSession } from "@/features/auth/lib/session"

export default async function DashboardPage() {
  const user = await getSession()

  if (!user) {
    redirect("/login")
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-950">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <PageHeader
              title="Dashboard"
              description={`Welcome back, ${user.name}.`}
            />

            <div className="w-full md:w-auto">
              <LogoutButton />
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">
                User Email
              </p>

              <p className="mt-2 font-semibold">
                {user.email}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">
                Auth Status
              </p>

              <p className="mt-2 font-semibold text-green-700">
                Logged In
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">
                Access
              </p>

              <p className="mt-2 font-semibold">
                Protected Page
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
