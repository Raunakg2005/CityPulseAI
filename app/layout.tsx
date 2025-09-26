import type React from "react"
import type { Metadata } from "next"
import { Pirata_One, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { AuthProvider } from "@/hooks/use-auth"
import "./globals.css"
import { Suspense } from "react"

const pirataOne = Pirata_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pirata",
})

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "CityPulse - Your AI City Navigator",
  description: "Navigate Mumbai like a true pirate with AI-powered city guidance",
  generator: "CityPulse",
  manifest: "/manifest.json",
  themeColor: "#D70000",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${pirataOne.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-parchment text-charcoal min-h-screen">
        <AuthProvider>
          <Suspense>{children}</Suspense>
          <Toaster />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
