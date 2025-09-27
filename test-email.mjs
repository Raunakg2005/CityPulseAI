// Test script to send emergency alert email
import { emailService } from '../lib/services/email-notification.js'
import { createAccidentAlertFromIncident } from '../lib/services/email-notification.js'

// Create a test accident alert
const testAlert = {
  id: `test-alert-${Date.now()}`,
  title: 'Test Emergency Alert - CityPulse System Check',
  description: 'This is a test emergency alert from CityPulse AI Agent to verify the notification system is working correctly. No real emergency has occurred. This test ensures our accident alert system can reach you when needed.',
  location: {
    address: 'Vidyavihar Railway Station, Mumbai, Maharashtra, India',
    lat: 19.0822,
    lng: 72.8959
  },
  severity: 'medium',
  timestamp: new Date().toISOString(),
  estimatedDelay: 15,
  affectedRadius: 1000,
  emergencyServices: {
    police: true,
    ambulance: false,
    fireService: false
  },
  trafficImpact: 'Test scenario - Moderate traffic impact expected in the Vidyavihar area during peak hours',
  alternativeRoutes: [
    'Take Kurla-Vidyavihar Road via Eastern Express Highway',
    'Use Ghatkopar-Mankhurd Link Road as backup route',
    'Consider Western Line trains as alternative transport'
  ]
}

// Test recipient
const testRecipient = {
  email: 'raunak.gupta@somaiya.edu',
  name: 'Raunak Gupta',
  preferences: {
    severity: ['low', 'medium', 'high', 'critical'],
    distance: 10000, // 10km radius
    emailEnabled: true
  }
}

async function sendTestEmail() {
  console.log('🚨 CityPulse Emergency Alert System - Test Email')
  console.log('================================================')
  console.log(`📧 Sending test alert to: ${testRecipient.email}`)
  console.log(`📍 Test location: ${testAlert.location.address}`)
  console.log(`⚠️  Severity: ${testAlert.severity}`)
  console.log(`🕐 Timestamp: ${new Date().toLocaleString()}`)
  console.log('')

  try {
    // Check email service status first
    console.log('🔧 Checking email service configuration...')
    const status = emailService.getStatus()
    console.log('Configuration:', status)
    
    const isConnected = await emailService.verifyConnection()
    console.log('Connection Status:', isConnected ? '✅ Connected' : '❌ Failed')
    
    if (!isConnected) {
      console.error('❌ Email service connection failed. Please check your SMTP configuration.')
      return
    }

    console.log('\n📨 Sending test emergency alert email...')
    
    const success = await emailService.sendAccidentAlert(testAlert, testRecipient)
    
    if (success) {
      console.log('✅ TEST EMAIL SENT SUCCESSFULLY!')
      console.log(`📬 Check ${testRecipient.email} for the emergency alert`)
      console.log('\n📋 Email Details:')
      console.log(`   • Subject: 🚨 MEDIUM ALERT: Accident Near ${testAlert.location.address.split(',')[0]}`)
      console.log(`   • Content: Professional HTML emergency alert with mobile-responsive design`)
      console.log(`   • Features: Interactive buttons, emergency service status, alternative routes`)
      console.log(`   • Severity Badge: ${testAlert.severity.toUpperCase()} priority styling`)
      console.log('\n🎯 What to expect in the email:')
      console.log('   • 🚨 Emergency alert header with gradient design')
      console.log('   • 📍 Location details with GPS coordinates')
      console.log('   • 🚑 Emergency services dispatch status')
      console.log('   • 📊 Statistics: delay time, affected radius, timestamp')
      console.log('   • 🛣️  Alternative route suggestions')
      console.log('   • 🔗 Quick action buttons (View Map, Dashboard, AI Chat)')
      console.log('   • 📱 Mobile-responsive design with professional styling')
      
    } else {
      console.log('❌ Failed to send test email')
      console.log('Please check the console for detailed error messages')
    }
    
  } catch (error) {
    console.error('💥 Error sending test email:', error)
    console.log('\n🔧 Troubleshooting tips:')
    console.log('1. Check if EMAIL_USER and EMAIL_APP_PASSWORD are set in .env.local')
    console.log('2. Verify Gmail App Password is correct (not regular password)')
    console.log('3. Ensure Gmail account has 2FA enabled and App Password generated')
    console.log('4. Check network connectivity and firewall settings')
  }
}

// Run the test
sendTestEmail()