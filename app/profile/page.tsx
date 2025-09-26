"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const router = useRouter()
  
  useEffect(() => {
    // Get user ID from localStorage (set by existing auth system)
    const currentUserId = localStorage.getItem('currentUserId')
    
    if (!currentUserId) {
      // Redirect to signin if not authenticated
      router.push('/auth/signin')
      return
    }

    // Redirect to user's profile
    router.push(`/profile/${currentUserId}`)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
        <p>Taking you to your profile page...</p>
      </div>
    </div>
  )
}
