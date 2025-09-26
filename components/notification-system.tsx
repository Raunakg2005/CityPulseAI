"use client"

import { useEffect } from "react"
import { useRealTime } from "./real-time-provider"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { X, AlertTriangle, Info, CheckCircle, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const notificationIcons = {
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
  success: CheckCircle,
}

const notificationStyles = {
  info: "border-blue-200 bg-blue-50 text-blue-800",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-800",
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-green-200 bg-green-50 text-green-800",
}

export function NotificationSystem() {
  const { notifications, clearNotification } = useRealTime()

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [])

  // Show browser notifications for critical alerts
  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.type === "error" && "Notification" in window && Notification.permission === "granted") {
        new Notification(notification.title, {
          body: notification.message,
          icon: "/favicon.ico",
          tag: notification.id,
        })
      }
    })
  }, [notifications])

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => {
        const Icon = notificationIcons[notification.type]
        return (
          <Alert
            key={notification.id}
            className={cn(
              "relative pr-12 shadow-lg border-l-4 animate-in slide-in-from-right-full",
              notificationStyles[notification.type],
            )}
          >
            <Icon className="h-4 w-4" />
            <AlertTitle className="text-sm font-medium">{notification.title}</AlertTitle>
            <AlertDescription className="text-sm">{notification.message}</AlertDescription>
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 h-6 w-6 p-0 hover:bg-black/10"
              onClick={() => clearNotification(notification.id)}
            >
              <X className="h-3 w-3" />
            </Button>
          </Alert>
        )
      })}
    </div>
  )
}
