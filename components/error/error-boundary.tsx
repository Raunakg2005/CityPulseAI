"use client"

import React from "react"
import { PirateButton } from "@/components/ui/pirate-button"
import { ParchmentCard } from "@/components/ui/parchment-card"

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[v0] Error caught by boundary:", error, errorInfo)

    // Log to external service in production
    if (process.env.NODE_ENV === "production") {
      // logErrorToService(error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark flex items-center justify-center p-4">
          <ParchmentCard className="max-w-md text-center">
            <div className="w-16 h-16 bg-pirate-red rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">⚠️</span>
            </div>

            <h2 className="font-pirata text-2xl text-pirate-red mb-4">Ship Encountered Rough Waters!</h2>

            <p className="text-ink mb-6">
              Something went wrong during your adventure. Don't worry, even the best pirates face storms!
            </p>

            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="mb-6 text-left">
                <summary className="cursor-pointer text-sm text-gray-600 mb-2">Technical Details (Development)</summary>
                <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto">{this.state.error.stack}</pre>
              </details>
            )}

            <div className="flex flex-col gap-3">
              <PirateButton
                onClick={() => {
                  this.setState({ hasError: false })
                  window.location.reload()
                }}
              >
                Set Sail Again
              </PirateButton>

              <PirateButton
                variant="ghost"
                onClick={() => {
                  this.setState({ hasError: false })
                  window.location.href = "/"
                }}
              >
                Return to Port
              </PirateButton>
            </div>
          </ParchmentCard>
        </div>
      )
    }

    return this.props.children
  }
}
