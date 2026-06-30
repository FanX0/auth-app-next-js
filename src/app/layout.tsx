import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Auth App",
  description: "A simple authentication practice project built with Next.js.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
