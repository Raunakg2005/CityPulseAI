import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Luckiest_Guy } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { RealTimeProvider } from "@/components/real-time-provider"
import { NotificationSystem } from "@/components/notification-system"
import { UserInitializer } from "@/components/user-initializer"
import "./globals.css"
import { Suspense } from "react"

const luckyFont = Luckiest_Guy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lucky",
  display: "swap",
})

export const metadata: Metadata = {
  title: "CityPulse - Your AI Urban Navigator",
  description: "Navigate Mumbai like a Straw Hat Pirate with AI-powered city guidance",
  generator: "v0.app",
  keywords: ["Mumbai", "navigation", "AI", "city guide", "real-time", "urban"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${luckyFont.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <RealTimeProvider>
            <Suspense>{children}</Suspense>
            <NotificationSystem />
          </RealTimeProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
