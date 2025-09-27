import nodemailer from 'nodemailer'
import { AccidentAlert, generateAccidentAlertEmailHTML, generateAccidentAlertTextEmail } from '../email-templates/accident-alert'
import { NewUser, generateWelcomeEmailHTML, generateWelcomeEmailText } from '../email-templates/welcome-email'

interface EmailConfig {
  host: string
  port: number
  secure: boolean
  auth: {
    user: string
    pass: string
  }
}

interface EmailRecipient {
  email: string
  name: string
  preferences: {
    severity: ('low' | 'medium' | 'high' | 'critical')[]
    distance: number // in meters
    emailEnabled: boolean
    smsEnabled?: boolean
  }
}

class EmailNotificationService {
  private transporter: nodemailer.Transporter
  private defaultConfig: EmailConfig

  constructor() {
    this.defaultConfig = {
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_APP_PASSWORD || ''
      }
    }

    this.transporter = nodemailer.createTransport(this.defaultConfig)
  }

  /**
   * Send accident alert email to a single recipient
   */
  async sendAccidentAlert(alert: AccidentAlert, recipient: EmailRecipient): Promise<boolean> {
    try {
      // Check if recipient wants this severity level
      if (!recipient.preferences.emailEnabled || 
          !recipient.preferences.severity.includes(alert.severity)) {
        console.log(`Skipping alert for ${recipient.email} - preference mismatch`)
        return false
      }

      const htmlContent = generateAccidentAlertEmailHTML(alert, recipient.name)
      const textContent = generateAccidentAlertTextEmail(alert, recipient.name)

      const mailOptions = {
        from: {
          name: 'CityPulse Safety Alert',
          address: process.env.EMAIL_USER || 'noreply@citypulse.com'
        },
        to: {
          name: recipient.name,
          address: recipient.email
        },
        subject: `🚨 ${alert.severity.toUpperCase()} ALERT: Accident Near ${alert.location.address.split(',')[0]}`,
        text: textContent,
        html: htmlContent,
        headers: {
          'X-Priority': alert.severity === 'critical' ? '1' : alert.severity === 'high' ? '2' : '3',
          'X-MSMail-Priority': alert.severity === 'critical' ? 'High' : 'Normal',
          'Importance': alert.severity === 'critical' ? 'high' : 'normal'
        }
      }

      const info = await this.transporter.sendMail(mailOptions)
      console.log(`Accident alert sent successfully to ${recipient.email}. Message ID: ${info.messageId}`)
      
      return true
    } catch (error) {
      console.error(`Failed to send accident alert to ${recipient.email}:`, error)
      return false
    }
  }

  /**
   * Send accident alerts to multiple recipients
   */
  async sendBulkAccidentAlerts(alert: AccidentAlert, recipients: EmailRecipient[]): Promise<{
    successful: number
    failed: number
    details: { email: string; success: boolean; error?: string }[]
  }> {
    const results = {
      successful: 0,
      failed: 0,
      details: [] as { email: string; success: boolean; error?: string }[]
    }

    // Filter recipients based on distance and preferences
    const eligibleRecipients = recipients.filter(recipient => {
      const withinDistance = alert.affectedRadius <= recipient.preferences.distance
      const severityMatch = recipient.preferences.severity.includes(alert.severity)
      const emailEnabled = recipient.preferences.emailEnabled

      return withinDistance && severityMatch && emailEnabled
    })

    console.log(`Sending accident alerts to ${eligibleRecipients.length} eligible recipients out of ${recipients.length} total`)

    // Send emails with rate limiting to avoid spam detection
    for (const recipient of eligibleRecipients) {
      try {
        const success = await this.sendAccidentAlert(alert, recipient)
        
        if (success) {
          results.successful++
          results.details.push({ email: recipient.email, success: true })
        } else {
          results.failed++
          results.details.push({ 
            email: recipient.email, 
            success: false, 
            error: 'Preference or configuration mismatch' 
          })
        }

        // Rate limiting: wait 100ms between emails
        await new Promise(resolve => setTimeout(resolve, 100))
        
      } catch (error) {
        results.failed++
        results.details.push({ 
          email: recipient.email, 
          success: false, 
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    return results
  }

  /**
   * Send welcome email to new user
   */
  async sendWelcomeEmail(user: NewUser): Promise<boolean> {
    try {
      const htmlContent = generateWelcomeEmailHTML(user)
      const textContent = generateWelcomeEmailText(user)

      const mailOptions = {
        from: {
          name: 'CityPulse Team',
          address: process.env.EMAIL_USER || 'welcome@citypulse.com'
        },
        to: {
          name: user.name,
          address: user.email
        },
        subject: `🌟 Welcome to CityPulse, ${user.name.split(' ')[0]}! Your Mumbai AI Navigator Awaits`,
        text: textContent,
        html: htmlContent,
        headers: {
          'X-Priority': '3',
          'X-MSMail-Priority': 'Normal',
          'Importance': 'normal'
        }
      }

      const info = await this.transporter.sendMail(mailOptions)
      console.log(`Welcome email sent successfully to ${user.email}. Message ID: ${info.messageId}`)
      
      return true
    } catch (error) {
      console.error(`Failed to send welcome email to ${user.email}:`, error)
      return false
    }
  }

  /**
   * Send test email to verify configuration
   */
  async sendTestEmail(recipientEmail: string, recipientName: string): Promise<boolean> {
    try {
      const testAlert: AccidentAlert = {
        id: 'test-' + Date.now(),
        title: 'Test Accident Alert System',
        description: 'This is a test email to verify your accident alert system is working correctly. No real accident has occurred.',
        location: {
          address: 'Marine Drive, Mumbai, Maharashtra, India',
          lat: 18.9434,
          lng: 72.8249
        },
        severity: 'medium',
        timestamp: new Date().toISOString(),
        estimatedDelay: 15,
        affectedRadius: 500,
        emergencyServices: {
          police: true,
          ambulance: false,
          fireService: false
        },
        trafficImpact: 'Moderate traffic congestion expected in the area',
        alternativeRoutes: [
          'Take Netaji Subhash Chandra Bose Road instead',
          'Use back roads through Churchgate area'
        ]
      }

      const testRecipient: EmailRecipient = {
        email: recipientEmail,
        name: recipientName,
        preferences: {
          severity: ['low', 'medium', 'high', 'critical'],
          distance: 10000,
          emailEnabled: true
        }
      }

      return await this.sendAccidentAlert(testAlert, testRecipient)
    } catch (error) {
      console.error('Test email failed:', error)
      return false
    }
  }

  /**
   * Verify email configuration
   */
  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify()
      console.log('Email service connection verified successfully')
      return true
    } catch (error) {
      console.error('Email service verification failed:', error)
      return false
    }
  }

  /**
   * Get email service status
   */
  getStatus() {
    return {
      configured: !!(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD),
      host: this.defaultConfig.host,
      port: this.defaultConfig.port,
      user: process.env.EMAIL_USER || 'Not configured'
    }
  }
}

// Singleton instance
export const emailService = new EmailNotificationService()

// Helper function to create accident alert from traffic incident
export function createAccidentAlertFromIncident(incident: any): AccidentAlert {
  // Map TomTom severity to our system
  const severityMap: { [key: string]: AccidentAlert['severity'] } = {
    '0': 'low',
    '1': 'low', 
    '2': 'medium',
    '3': 'high',
    '4': 'critical'
  }

  return {
    id: incident.id || `alert-${Date.now()}`,
    title: incident.description || 'Traffic Accident Detected',
    description: incident.description || 'An accident has been reported in your area. Please exercise caution.',
    location: {
      address: `${incident.from || 'Unknown location'}, Mumbai, Maharashtra, India`,
      lat: incident.geometry?.coordinates?.[1] || 0,
      lng: incident.geometry?.coordinates?.[0] || 0
    },
    severity: severityMap[incident.magnitudeOfDelay?.toString()] || 'medium',
    timestamp: incident.startTime || new Date().toISOString(),
    estimatedDelay: incident.delay || 10,
    affectedRadius: incident.length || 500,
    emergencyServices: {
      police: incident.iconCategory === '0' || incident.iconCategory === '1',
      ambulance: incident.iconCategory === '0',
      fireService: false
    },
    trafficImpact: incident.magnitudeOfDelay > 2 ? 'Severe traffic delays expected' : 'Moderate traffic impact',
    alternativeRoutes: []
  }
}

export type { EmailRecipient, AccidentAlert }
export { EmailNotificationService }