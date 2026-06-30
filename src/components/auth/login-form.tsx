import Link from "next/link"
import { loginAction } from "@/features/auth/actions/auth-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  return (
    <form
      action={loginAction}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Login
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Use the demo account to access the dashboard.
        </p>
      </div>

      <div className="mb-5 rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
        <p>
          Email: <span className="font-semibold">demo@example.com</span>
        </p>

        <p>
          Password: <span className="font-semibold">password</span>
        </p>
      </div>

      <div className="space-y-4">
        <Input
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="demo@example.com"
          autoComplete="email"
        />

        <Input
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="password"
          autoComplete="current-password"
        />

        <Button type="submit">
          Login
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        Do not have an account?{" "}
        <Link href="/register" className="font-semibold text-gray-950 underline">
          Register
        </Link>
      </p>
    </form>
  )
}
