import Link from "next/link"
import { registerAction } from "@/features/auth/actions/auth-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function RegisterForm() {
  return (
    <form
      action={registerAction}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Create account
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Register to access the dashboard.
        </p>
      </div>

      <div className="space-y-4">
        <Input
          id="name"
          name="name"
          label="Name"
          placeholder="Farid Azhari"
          autoComplete="name"
        />

        <Input
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />

        <Input
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Create password"
          autoComplete="new-password"
        />

        <Button type="submit">
          Register
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-gray-950 underline">
          Login
        </Link>
      </p>
    </form>
  )
}
