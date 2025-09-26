"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { Anchor, Eye, EyeOff, Mail, Lock, Loader2, KeyRound } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams?.get("next") || "/admin"

  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [otpMsg, setOtpMsg] = useState<string | null>(null)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [otpCode, setOtpCode] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data?.error || "Failed to sign in")
        setLoading(false)
        return
      }

      router.replace(next)
    } catch (err) {
      setError("Network error")
      setLoading(false)
    }
  }

  const handleSendOtp = async () => {
    setSendingOtp(true)
    setOtpError(null)
    setOtpMsg(null)
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) setOtpError(data?.error || "Failed to send OTP")
      else setOtpMsg("OTP sent to your email. Check your inbox.")
    } catch {
      setOtpError("Network error")
    } finally {
      setSendingOtp(false)
    }
  }

  const handleVerifyOtp = async () => {
    setVerifyingOtp(true)
    setOtpError(null)
    setOtpMsg(null)
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, code: otpCode }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) setOtpError(data?.error || "Failed to verify OTP")
      else router.replace(next)
    } catch {
      setOtpError("Network error")
    } finally {
      setVerifyingOtp(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Anchor className="h-6 w-6 text-accent" />
          <span className="text-lg font-bold">CityPulse</span>
        </Link>
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-md border-2 border-border/50 shadow-xl">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Anchor className="h-8 w-8 text-accent" />
          </div>
          <CardTitle className="text-2xl font-bold font-[var(--font-lucky)]">Welcome Back, Captain!</CardTitle>
          <CardDescription>Sign in to continue your Mumbai adventure</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="pl-10 pr-10"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-8 w-8"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {error ? <p className="text-sm text-destructive">{error}</p> : null}
            <Button type="submit" className="w-full treasure-glow" disabled={loading}>
              {loading ? "Signing in..." : "Set Sail"}
            </Button>
          </form>

          <a
            href={`/api/auth/google/start?next=${encodeURIComponent(next)}`}
            className="mt-6 w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent/10 transition"
          >
            <span className="mr-2">G</span> Continue with Google
          </a>

          <div className="mt-4 border-t border-border/60 pt-4">
            <div className="flex items-center gap-2 mb-2">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Or use OTP</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleSendOtp}
                disabled={sendingOtp || !formData.email}
                className="md:col-span-1 bg-transparent"
              >
                {sendingOtp ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  "Send OTP"
                )}
              </Button>

              <input
                placeholder="Enter 6-digit code"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="md:col-span-2 border rounded-md px-3 py-2 bg-background"
                inputMode="numeric"
                maxLength={6}
              />
            </div>

            {otpMsg ? <p className="text-xs text-accent mt-2">{otpMsg}</p> : null}
            {otpError ? <p className="text-xs text-destructive mt-2">{otpError}</p> : null}

            <Button
              type="button"
              onClick={handleVerifyOtp}
              disabled={verifyingOtp || !formData.email || otpCode.length !== 6}
              className="w-full mt-3"
            >
              {verifyingOtp ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying...
                </>
              ) : (
                "Verify & Sign In"
              )}
            </Button>
          </div>

          <div className="mt-6 text-center space-y-4">
            <Link href="/auth/forgot-password" className="text-sm text-accent hover:underline">
              Forgot your password?
            </Link>

            <div className="text-sm text-muted-foreground">
              New to CityPulse?{" "}
              <Link href="/auth/signup" className="text-accent hover:underline font-medium">
                Join the crew
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
