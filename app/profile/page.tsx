"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isLoading, isAuthenticated } = useAuth()
  
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        // Redirect to signin if not authenticated
        router.push('/auth/signin')
        return
      }
      
      if (user?._id) {
        // Redirect to user's profile
        router.replace(`/profile/${user._id}`)
      }
    }
  }, [isLoading, isAuthenticated, user, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
        <p>Taking you to your profile page...</p>
      </div>
    </div>
  )
}
