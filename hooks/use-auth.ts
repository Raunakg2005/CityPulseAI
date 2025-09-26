"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export interface AuthUser {
  _id: string
  email: string
  name: string
}

export interface UseAuthReturn {
  user: AuthUser | null
  isLoading: boolean
  isAuthenticated: boolean
  logout: () => void
  checkAuth: () => AuthUser | null
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  const checkAuth = (): AuthUser | null => {
    // Only run on client side
    if (typeof window === 'undefined') return null
    
    try {
      const userId = localStorage.getItem('currentUserId')
      const userEmail = localStorage.getItem('userEmail')
      const userStr = localStorage.getItem('currentUser')
      
      if (!userId || !userEmail) {
        return null
      }

      let userData: any = {}
      if (userStr) {
        try {
          userData = JSON.parse(userStr)
        } catch (e) {
          // Ignore parse errors, use fallback
        }
      }

      return {
        _id: userId,
        email: userEmail,
        name: userData.name || userEmail.split('@')[0] || 'User'
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      return null
    }
  }

  useEffect(() => {
    // Set client flag to prevent hydration issues
    setIsClient(true)
    
    const authUser = checkAuth()
    setUser(authUser)
    setIsLoading(false)
  }, [])

  const logout = () => {
    // Clear all auth-related localStorage items
    localStorage.removeItem('currentUserId')
    localStorage.removeItem('currentUser') 
    localStorage.removeItem('userEmail')
    localStorage.removeItem('token')
    
    setUser(null)
    
    // Redirect to signin
    router.push('/auth/signin')
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    logout,
    checkAuth
  }
}

// Higher-order component for protected routes
export function withAuth<T extends {}>(Component: React.ComponentType<T>) {
  return function AuthenticatedComponent(props: T) {
    const { isAuthenticated, isLoading } = useAuth()
    const [mounted, setMounted] = useState(false)
    const router = useRouter()

    useEffect(() => {
      setMounted(true)
    }, [])

    useEffect(() => {
      if (mounted && !isLoading && !isAuthenticated) {
        router.push('/auth/signin')
      }
    }, [isAuthenticated, isLoading, router, mounted])

    // Prevent hydration mismatch
    if (!mounted) {
      return React.createElement(
        'div',
        { className: 'min-h-screen bg-gradient-to-br from-background via-background to-accent/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center' },
        React.createElement(
          'div',
          { className: 'text-center' },
          React.createElement('div', { className: 'animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4' }),
          React.createElement('p', { className: 'text-foreground' }, 'Loading...')
        )
      )
    }

    if (isLoading) {
      return React.createElement(
        'div',
        { className: 'min-h-screen bg-gradient-to-br from-background via-background to-accent/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center' },
        React.createElement(
          'div',
          { className: 'text-center' },
          React.createElement('div', { className: 'animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4' }),
          React.createElement('p', { className: 'text-foreground' }, 'Authenticating...')
        )
      )
    }

    if (!isAuthenticated) {
      return null // Will redirect via useEffect
    }

    return React.createElement(Component as React.ComponentType<T>, props)
  }
}