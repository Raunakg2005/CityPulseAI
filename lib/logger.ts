import { config } from "./config"

type LogLevel = "error" | "warn" | "info" | "debug"

interface LogEntry {
  level: LogLevel
  message: string
  timestamp: string
  context?: any
  component?: string
}

class Logger {
  private logLevel: LogLevel
  private isDevelopment: boolean

  constructor() {
    this.logLevel = config.debug.logLevel
    this.isDevelopment = config.app.environment === "development"
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: Record<LogLevel, number> = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3,
    }

    return levels[level] <= levels[this.logLevel]
  }

  private formatMessage(level: LogLevel, message: string, context?: any, component?: string): string {
    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`
    const componentPrefix = component ? ` [${component}]` : ""
    const contextSuffix = context ? ` ${JSON.stringify(context)}` : ""

    return `${prefix}${componentPrefix} ${message}${contextSuffix}`
  }

  private log(level: LogLevel, message: string, context?: any, component?: string) {
    if (!this.shouldLog(level)) return

    const formattedMessage = this.formatMessage(level, message, context, component)

    // In development, use console methods for better formatting
    if (this.isDevelopment) {
      switch (level) {
        case "error":
          console.error(formattedMessage)
          break
        case "warn":
          console.warn(formattedMessage)
          break
        case "info":
          console.info(formattedMessage)
          break
        case "debug":
          console.debug(formattedMessage)
          break
      }
    } else {
      // In production, use console.log for all levels
      console.log(formattedMessage)
    }

    // Send to external logging service if configured
    if (config.monitoring.sentryDsn && level === "error") {
      // TODO: Integrate with Sentry or other error tracking service
    }
  }

  error(message: string, context?: any, component?: string) {
    this.log("error", message, context, component)
  }

  warn(message: string, context?: any, component?: string) {
    this.log("warn", message, context, component)
  }

  info(message: string, context?: any, component?: string) {
    this.log("info", message, context, component)
  }

  debug(message: string, context?: any, component?: string) {
    this.log("debug", message, context, component)
  }

  // Specialized logging methods for different parts of the app
  api(message: string, context?: any) {
    if (config.debug.api) {
      this.debug(message, context, "API")
    }
  }

  websocket(message: string, context?: any) {
    if (config.debug.websocket) {
      this.debug(message, context, "WebSocket")
    }
  }

  aiAgent(message: string, context?: any) {
    if (config.debug.aiAgents) {
      this.debug(message, context, "AI-Agent")
    }
  }

  chat(message: string, context?: any) {
    this.debug(message, context, "Chat")
  }

  map(message: string, context?: any) {
    this.debug(message, context, "Map")
  }

  admin(message: string, context?: any) {
    this.info(message, context, "Admin")
  }
}

// Create singleton instance
export const logger = new Logger()

// Export for use in components
export default logger
