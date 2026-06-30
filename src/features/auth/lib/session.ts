import { cookies } from "next/headers"
import type { SessionUser } from "../types"

const SESSION_COOKIE_NAME = "demo_session"

export async function createSession(user: SessionUser) {
  const cookieStore = await cookies()

  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  })
}

export async function getSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE_NAME)

  if (!session?.value) {
    return null
  }

  try {
    return JSON.parse(session.value) as SessionUser
  } catch {
    return null
  }
}

export async function deleteSession() {
  const cookieStore = await cookies()

  cookieStore.delete(SESSION_COOKIE_NAME)
}
