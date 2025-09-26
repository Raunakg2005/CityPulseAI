"use client"

import { useEffect } from "react"

export function UserInitializer() {
  useEffect(() => {
    // Check if user is authenticated using existing auth system
    const currentUserId = localStorage.getItem('currentUserId')
    const currentUser = localStorage.getItem('currentUser')
    
    // The existing auth system stores currentUserId and currentUser JSON
    if (!currentUserId || !currentUser) {
      // Clear any partial session data
      localStorage.removeItem('currentUserId')
      localStorage.removeItem('currentUser')
      
      console.log('No authenticated user found. Please sign in at /auth/signin')
    }
  }, [])

  return null
}