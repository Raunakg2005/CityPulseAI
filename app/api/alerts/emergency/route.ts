import { NextRequest, NextResponse } from 'next/server'
import { emailService, createAccidentAlertFromIncident, EmailRecipient } from '@/lib/services/email-notification'

// Mock user database - in production, this would come from your database
const mockUsers: EmailRecipient[] = [
  {
    email: 'warlord9004@gmail.com',
    name: 'Admin User',
    preferences: {
      severity: ['medium', 'high', 'critical'],
      distance: 5000, // 5km
      emailEnabled: true
    }
  },
  {
    email: 'user1@example.com',
    name: 'John Doe',
    preferences: {
      severity: ['high', 'critical'],
      distance: 3000, // 3km
      emailEnabled: true
    }
  },
  {
    email: 'user2@example.com', 
    name: 'Jane Smith',
    preferences: {
      severity: ['low', 'medium', 'high', 'critical'],
      distance: 10000, // 10km
      emailEnabled: true
    }
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data, recipients } = body

    if (type === 'test') {
      // Send test email
      const { email, name } = data
      const result = await emailService.sendTestEmail(email || 'warlord9004@gmail.com', name || 'Test User')
      
      return NextResponse.json({
        success: result,
        message: result ? 'Test email sent successfully!' : 'Failed to send test email'
      })
    }

    if (type === 'accident') {
      // Send accident alert
      const { incident, alertData } = data
      
      let accidentAlert
      
      if (incident) {
        // Create alert from TomTom traffic incident
        accidentAlert = createAccidentAlertFromIncident(incident)
      } else if (alertData) {
        // Use provided alert data
        accidentAlert = alertData
      } else {
        return NextResponse.json(
          { success: false, message: 'No incident or alert data provided' },
          { status: 400 }
        )
      }

      // Use provided recipients or default mock users
      const targetRecipients = recipients || mockUsers
      
      const results = await emailService.sendBulkAccidentAlerts(accidentAlert, targetRecipients)

      return NextResponse.json({
        success: true,
        message: `Accident alerts sent to ${results.successful} recipients`,
        results: {
          successful: results.successful,
          failed: results.failed,
          total: targetRecipients.length,
          details: results.details
        },
        alert: accidentAlert
      })
    }

    if (type === 'welcome') {
      // Send welcome email to new user
      const { user } = data
      
      if (!user || !user.email || !user.name) {
        return NextResponse.json(
          { success: false, message: 'User data is required (name, email)' },
          { status: 400 }
        )
      }

      const result = await emailService.sendWelcomeEmail(user)

      return NextResponse.json({
        success: result,
        message: result ? 'Welcome email sent successfully!' : 'Failed to send welcome email',
        user: {
          name: user.name,
          email: user.email,
          joinDate: user.joinDate
        }
      })
    }

    if (type === 'status') {
      // Get email service status
      const status = emailService.getStatus()
      const connectionValid = await emailService.verifyConnection()
      
      return NextResponse.json({
        success: true,
        status: {
          ...status,
          connectionValid
        }
      })
    }

    return NextResponse.json(
      { success: false, message: 'Invalid request type' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Emergency alert API error:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to process emergency alert request',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Get email service status and configuration
    const status = emailService.getStatus()
    
    return NextResponse.json({
      success: true,
      service: 'Emergency Alert System',
      version: '1.0.0',
      status,
      endpoints: {
        test: 'POST /api/alerts/emergency - Send test email',
        accident: 'POST /api/alerts/emergency - Send accident alert', 
        status: 'POST /api/alerts/emergency - Get service status'
      },
      configuration: {
        mockUsers: mockUsers.length,
        supportedSeverities: ['low', 'medium', 'high', 'critical'],
        features: [
          'HTML Email Templates',
          'Bulk Email Sending',
          'Preference Filtering',
          'Rate Limiting',
          'Error Handling'
        ]
      }
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to get service status',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}