"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ThemeToggle } from "@/components/theme-toggle"
import { Anchor, Eye, EyeOff, Mail, Lock, Loader2, KeyRound, Shield, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function SignInPage() {
  const [activeTab, setActiveTab] = useState("password")
  const [signupSuccess, setSignupSuccess] = useState<string | null>(null)
  
  // Password login state
  const [showPassword, setShowPassword] = useState(false)
  const [passwordData, setPasswordData] = useState({
    email: "",
    password: "",
  })
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  
  // OTP login state
  const [otpData, setOtpData] = useState({
    email: ""
  })
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [otpMsg, setOtpMsg] = useState<string | null>(null)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [otpCode, setOtpCode] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams?.get("next") || "/admin"

  useEffect(() => {
    // Check if redirected from successful signup
    const message = searchParams?.get("message")
    if (message === "account-created") {
      setSignupSuccess("Account created successfully! You can now sign in.")
    }
  }, [searchParams])

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordLoading(true)
    setPasswordError(null)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordData),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setPasswordError(data?.error || "Failed to sign in")
        setPasswordLoading(false)
        return
      }

      const data = await res.json().catch(() => ({}))
      
      // Store user data in localStorage for client-side access
      if (data.user) {
        localStorage.setItem('currentUserId', data.userId)
        localStorage.setItem('currentUser', JSON.stringify(data.user))
      }
      
      // Debug: Log the redirect data
      console.log('Password Login Success:', { data, redirectUrl: data.role === 'admin' ? '/admin' : `/dashboard/${data.userId}` })
      
      // Small delay to ensure localStorage is set
      setTimeout(() => {
        // Redirect based on user role
        const redirectUrl = data.role === 'admin' ? '/admin' : `/dashboard/${data.userId}`
        router.replace(redirectUrl)
      }, 100)
    } catch (err) {
      setPasswordError("Network error")
      setPasswordLoading(false)
    }
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setSendingOtp(true)
    setOtpError(null)
    setOtpMsg(null)
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: otpData.email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setOtpError(data?.error || "Failed to send OTP")
      } else {
        setOtpMsg("OTP sent to your email. Check your inbox.")
        setOtpSent(true)
      }
    } catch {
      setOtpError("Network error")
    } finally {
      setSendingOtp(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setVerifyingOtp(true)
    setOtpError(null)
    setOtpMsg(null)
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: otpData.email, code: otpCode }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setOtpError(data?.error || "Failed to verify OTP")
      } else {
        // Store user data in localStorage for client-side access
        if (data.user) {
          localStorage.setItem('currentUserId', data.userId)
          localStorage.setItem('currentUser', JSON.stringify(data.user))
        }
        
        // Debug: Log the redirect data
        console.log('OTP Login Success:', { data, redirectUrl: data.role === 'admin' ? '/admin' : `/dashboard/${data.userId}` })
        
        // Small delay to ensure localStorage is set
        setTimeout(() => {
          // Redirect based on user role
          const redirectUrl = data.role === 'admin' ? '/admin' : `/dashboard/${data.userId}`
          router.replace(redirectUrl)
        }, 100)
      }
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
          <CardDescription>Choose your preferred sign-in method</CardDescription>
        </CardHeader>
        <CardContent>
          {signupSuccess && (
            <Alert className="mb-6 border-green-500 text-green-700">
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>{signupSuccess}</AlertDescription>
            </Alert>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="password" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Password
              </TabsTrigger>
              <TabsTrigger value="otp" className="flex items-center gap-2">
                <KeyRound className="h-4 w-4" />
                OTP
              </TabsTrigger>
            </TabsList>

            <TabsContent value="password" className="space-y-6">
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password-email" className="text-sm font-medium">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password-email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="pl-10"
                      value={passwordData.email}
                      onChange={(e) => setPasswordData({ ...passwordData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password-input" className="text-sm font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password-input"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      value={passwordData.password}
                      onChange={(e) => setPasswordData({ ...passwordData, password: e.target.value })}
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

                {passwordError && <p className="text-sm text-destructive">{passwordError}</p>}
                
                <Button type="submit" className="w-full treasure-glow" disabled={passwordLoading}>
                  {passwordLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Set Sail"
                  )}
                </Button>
              </form>

              <div className="text-center">
                <Link href="/auth/forgot-password" className="text-sm text-accent hover:underline">
                  Forgot your password?
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="otp" className="space-y-6">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp-email" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="otp-email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="pl-10"
                        value={otpData.email}
                        onChange={(e) => setOtpData({ ...otpData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {otpError && <p className="text-sm text-destructive">{otpError}</p>}

                  <Button type="submit" className="w-full" disabled={sendingOtp}>
                    {sendingOtp ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending OTP...
                      </>
                    ) : (
                      "Send OTP"
                    )}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="text-center mb-4">
                    <p className="text-sm text-muted-foreground">
                      OTP sent to <strong>{otpData.email}</strong>
                    </p>
                    <Button
                      type="button"
                      variant="link"
                      className="text-xs p-0"
                      onClick={() => setOtpSent(false)}
                    >
                      Use different email?
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="otp-code" className="text-sm font-medium">
                      Enter 6-digit OTP
                    </Label>
                    <Input
                      id="otp-code"
                      type="text"
                      placeholder="123456"
                      className="text-center text-lg font-mono tracking-widest"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      inputMode="numeric"
                      maxLength={6}
                      required
                    />
                  </div>

                  {otpMsg && <p className="text-sm text-accent">{otpMsg}</p>}
                  {otpError && <p className="text-sm text-destructive">{otpError}</p>}

                  <Button type="submit" className="w-full treasure-glow" disabled={verifyingOtp || otpCode.length !== 6}>
                    {verifyingOtp ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify & Sign In"
                    )}
                  </Button>

                  <div className="flex justify-between items-center">
                    <Button
                      type="button"
                      variant="link"
                      className="text-xs"
                      onClick={() => {
                        setOtpSent(false)
                        setOtpCode("")
                        setOtpMsg(null)
                        setOtpError(null)
                      }}
                    >
                      Resend OTP
                    </Button>
                  </div>
                </form>
              )}
            </TabsContent>
          </Tabs>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <a
              href={`/api/auth/google/start?next=${encodeURIComponent(next)}`}
              className="mt-4 w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent/10 transition"
            >
              <span className="mr-2">G</span> Continue with Google
            </a>
          </div>

          <div className="mt-6 text-center">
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
