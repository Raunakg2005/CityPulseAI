interface AppConfig {
  app: {
    name: string
    version: string
    url: string
    environment: "development" | "production" | "test"
  }
  api: {
    baseUrl: string
    apiKey?: string
    wsUrl: string
    timeout: number
  }
  maps: {
    googleMapsApiKey: string
    googlePlacesApiKey?: string
    defaultLocation: {
      lat: number
      lng: number
      city: string
      country: string
    }
  }
  ai: {
    openaiApiKey?: string
    openaiModel: string
    anthropicApiKey?: string
    groqApiKey?: string
  }
  database: {
    mongoUri?: string
    mongoDbName?: string
    redisUrl?: string
  }
  external: {
    weatherApiKey?: string
    weatherApiUrl: string
    trafficApiKey?: string
    trafficApiUrl: string
    newsApiKey?: string
    newsApiUrl: string
  }
  auth: {
    jwtSecret?: string
    sessionSecret?: string
    adminEmail: string
    adminPassword?: string
  }
  notifications: {
    emailApiKey?: string
    emailFromAddress: string
    pushNotificationApiKey?: string
    smsApiKey?: string
    smsFromNumber?: string
  }
  monitoring: {
    sentryDsn?: string
    googleAnalyticsId?: string
    newRelicLicenseKey?: string
  }
  features: {
    realTimeChat: boolean
    voiceCommands: boolean
    pushNotifications: boolean
    offlineMode: boolean
    analyticsTracking: boolean
  }
  performance: {
    apiRateLimit: number
    chatRateLimit: number
    cacheTtl: {
      events: number
      locations: number
      weather: number
      traffic: number
    }
  }
  debug: {
    api: boolean
    websocket: boolean
    aiAgents: boolean
    logLevel: "error" | "warn" | "info" | "debug"
  }
}

function getEnvVar(key: string, defaultValue?: string): string {
  const value = process.env[key]
  if (!value && !defaultValue) {
    console.warn(`[v0] Environment variable ${key} is not set`)
    return ""
  }
  return value || defaultValue || ""
}

function getEnvBool(key: string, defaultValue = false): boolean {
  const value = process.env[key]
  if (!value) return defaultValue
  return value.toLowerCase() === "true"
}

function getEnvNumber(key: string, defaultValue: number): number {
  const value = process.env[key]
  if (!value) return defaultValue
  const parsed = Number.parseInt(value, 10)
  return isNaN(parsed) ? defaultValue : parsed
}

export const config: AppConfig = {
  app: {
    name: getEnvVar("NEXT_PUBLIC_APP_NAME", "CityPulse AI Agent"),
    version: getEnvVar("NEXT_PUBLIC_APP_VERSION", "1.0.0"),
    url: getEnvVar("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
    environment: getEnvVar("NODE_ENV", "development") as AppConfig["app"]["environment"],
  },

  api: {
    baseUrl: getEnvVar("NEXT_PUBLIC_API_URL", "http://localhost:5000/api"),
    apiKey: getEnvVar("NEXT_PUBLIC_API_KEY"),
    wsUrl: getEnvVar("NEXT_PUBLIC_WS_URL", "ws://localhost:5000/ws"),
    timeout: getEnvNumber("API_TIMEOUT", 30000),
  },

  maps: {
    googleMapsApiKey: getEnvVar("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY"),
    googlePlacesApiKey: getEnvVar("NEXT_PUBLIC_GOOGLE_PLACES_API_KEY"),
    defaultLocation: {
      lat: getEnvNumber("NEXT_PUBLIC_DEFAULT_LAT", 19.076),
      lng: getEnvNumber("NEXT_PUBLIC_DEFAULT_LNG", 72.8777),
      city: getEnvVar("NEXT_PUBLIC_DEFAULT_CITY", "Mumbai"),
      country: getEnvVar("NEXT_PUBLIC_DEFAULT_COUNTRY", "India"),
    },
  },

  ai: {
    openaiApiKey: getEnvVar("OPENAI_API_KEY"),
    openaiModel: getEnvVar("NEXT_PUBLIC_OPENAI_MODEL", "gpt-4"),
    anthropicApiKey: getEnvVar("ANTHROPIC_API_KEY"),
    groqApiKey: getEnvVar("GROQ_API_KEY"),
  },

  database: {
    mongoUri: getEnvVar("MONGODB_URI"),
    mongoDbName: getEnvVar("MONGODB_DB_NAME", "citypulse"),
    redisUrl: getEnvVar("REDIS_URL"),
  },

  external: {
    weatherApiKey: getEnvVar("WEATHER_API_KEY"),
    weatherApiUrl: getEnvVar("WEATHER_API_URL", "https://api.openweathermap.org/data/2.5"),
    trafficApiKey: getEnvVar("TRAFFIC_API_KEY"),
    trafficApiUrl: getEnvVar("TRAFFIC_API_URL", "https://api.tomtom.com/traffic/services/4"),
    newsApiKey: getEnvVar("NEWS_API_KEY"),
    newsApiUrl: getEnvVar("NEWS_API_URL", "https://newsapi.org/v2"),
  },

  auth: {
    jwtSecret: getEnvVar("JWT_SECRET"),
    sessionSecret: getEnvVar("SESSION_SECRET"),
    adminEmail: getEnvVar("ADMIN_EMAIL", "admin@citypulse.com"),
    adminPassword: getEnvVar("ADMIN_PASSWORD"),
  },

  notifications: {
    emailApiKey: getEnvVar("EMAIL_SERVICE_API_KEY"),
    emailFromAddress: getEnvVar("EMAIL_FROM_ADDRESS", "noreply@citypulse.com"),
    pushNotificationApiKey: getEnvVar("PUSH_NOTIFICATION_API_KEY"),
    smsApiKey: getEnvVar("SMS_API_KEY"),
    smsFromNumber: getEnvVar("SMS_FROM_NUMBER"),
  },

  monitoring: {
    sentryDsn: getEnvVar("SENTRY_DSN"),
    googleAnalyticsId: getEnvVar("GOOGLE_ANALYTICS_ID"),
    newRelicLicenseKey: getEnvVar("NEW_RELIC_LICENSE_KEY"),
  },

  features: {
    realTimeChat: getEnvBool("FEATURE_REAL_TIME_CHAT", true),
    voiceCommands: getEnvBool("FEATURE_VOICE_COMMANDS", false),
    pushNotifications: getEnvBool("FEATURE_PUSH_NOTIFICATIONS", true),
    offlineMode: getEnvBool("FEATURE_OFFLINE_MODE", false),
    analyticsTracking: getEnvBool("FEATURE_ANALYTICS_TRACKING", true),
  },

  performance: {
    apiRateLimit: getEnvNumber("API_RATE_LIMIT", 100),
    chatRateLimit: getEnvNumber("CHAT_RATE_LIMIT", 20),
    cacheTtl: {
      events: getEnvNumber("CACHE_TTL_EVENTS", 300),
      locations: getEnvNumber("CACHE_TTL_LOCATIONS", 3600),
      weather: getEnvNumber("CACHE_TTL_WEATHER", 600),
      traffic: getEnvNumber("CACHE_TTL_TRAFFIC", 60),
    },
  },

  debug: {
    api: getEnvBool("DEBUG_API", false),
    websocket: getEnvBool("DEBUG_WEBSOCKET", false),
    aiAgents: getEnvBool("DEBUG_AI_AGENTS", false),
    logLevel: getEnvVar("LOG_LEVEL", "info") as AppConfig["debug"]["logLevel"],
  },
}

// Validation function to check required environment variables
export function validateConfig(): { isValid: boolean; missingVars: string[] } {
  const requiredVars = ["NEXT_PUBLIC_GOOGLE_MAPS_API_KEY"]

  const missingVars = requiredVars.filter((varName) => !getEnvVar(varName))

  if (missingVars.length > 0) {
    console.error("[v0] Missing required environment variables:", missingVars)
  }

  return {
    isValid: missingVars.length === 0,
    missingVars,
  }
}

// Helper function to get configuration for specific features
export function getFeatureConfig(feature: keyof AppConfig["features"]): boolean {
  return config.features[feature]
}

// Helper function to check if we're in development mode
export function isDevelopment(): boolean {
  return config.app.environment === "development"
}

// Helper function to check if we're in production mode
export function isProduction(): boolean {
  return config.app.environment === "production"
}

// Export the config as default
export default config
