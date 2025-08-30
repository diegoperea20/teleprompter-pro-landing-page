import type React from "react"
import type { Metadata } from "next"
import { Nunito_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito-sans",
})

export const metadata: Metadata = {
  title: "Teleprompter Pro - Invisible Screen Share Teleprompter",
  description:
    "Professional desktop teleprompter that stays invisible during screen sharing. Perfect for presentations, video calls, and content creation.",
    creator: "diego ivan perea montealegre , Diego Ivan Perea Montealegre",
    icons: {
      icon: "./icon.ico",
    },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${nunitoSans.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
