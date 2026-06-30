"use server"

import { redirect } from "next/navigation"
import { createSession, deleteSession } from "../lib/session"

export async function registerAction(formData: FormData) {
  const name = String(formData.get("name") || "")
  const email = String(formData.get("email") || "")
  const password = String(formData.get("password") || "")

  if (!name.trim() || !email.trim() || !password.trim()) {
    throw new Error("Please fill all fields.")
  }

  await createSession({
    name,
    email,
  })

  redirect("/dashboard")
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "")
  const password = String(formData.get("password") || "")

  if (!email.trim() || !password.trim()) {
    throw new Error("Please fill all fields.")
  }

  const isDemoUser =
    email === "demo@example.com" && password === "password"

  if (!isDemoUser) {
    throw new Error("Invalid demo credentials.")
  }

  await createSession({
    name: "Demo User",
    email,
  })

  redirect("/dashboard")
}

export async function logoutAction() {
  await deleteSession()

  redirect("/login")
}
