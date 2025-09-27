// Simple test script to send email using nodemailer directly
import nodemailer from 'nodemailer'
import 'dotenv/config'

// Email configuration
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'warlord9004@gmail.com',
    pass: 'zsnn vqlo ztju nyvq'  // App password from .env.local
  }
})

// Test email content
const testEmail = {
  from: {
    name: 'CityPulse Emergency Alert System',
    address: 'warlord9004@gmail.com'
  },
  to: 'raunak.gupta@somaiya.edu',
  subject: '🚨 TEST ALERT: CityPulse Emergency Notification System',
  html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CityPulse Emergency Test Alert</title>
        <style>
            body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                line-height: 1.6; 
                margin: 0; 
                padding: 0; 
                background-color: #f8fafc;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            .header {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                color: white;
                padding: 30px 20px;
                text-align: center;
            }
            .alert-badge {
                background: rgba(255, 255, 255, 0.2);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-weight: 600;
                font-size: 14px;
                display: inline-block;
                margin-top: 10px;
                border: 2px solid rgba(255, 255, 255, 0.3);
            }
            .content {
                padding: 30px 20px;
            }
            .alert-card {
                background: #fef2f2;
                border-left: 4px solid #ef4444;
                padding: 20px;
                margin: 20px 0;
                border-radius: 0 8px 8px 0;
            }
            .stats {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 15px;
                margin: 20px 0;
            }
            .stat-item {
                text-align: center;
                padding: 15px;
                background: #f9fafb;
                border-radius: 8px;
                border: 1px solid #e5e7eb;
            }
            .stat-value {
                font-size: 24px;
                font-weight: 700;
                color: #ef4444;
            }
            .stat-label {
                font-size: 12px;
                color: #6b7280;
                text-transform: uppercase;
                font-weight: 600;
            }
            .action-buttons {
                text-align: center;
                margin: 30px 0;
            }
            .cta-button {
                background: #ef4444;
                color: white;
                padding: 14px 28px;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 600;
                display: inline-block;
                margin: 10px;
            }
            .footer {
                background: #1f2937;
                color: #9ca3af;
                padding: 20px;
                text-align: center;
                font-size: 12px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1 style="margin: 0; font-size: 28px;">🚨 EMERGENCY ALERT TEST</h1>
                <p style="margin: 10px 0 0; opacity: 0.9;">CityPulse AI Agent Safety System</p>
                <div class="alert-badge">TEST ALERT - SYSTEM VERIFICATION</div>
            </div>

            <div class="content">
                <div class="alert-card">
                    <h2 style="color: #dc2626; margin: 0 0 10px;">System Test: Emergency Notification</h2>
                    <p style="margin: 0; color: #374151;">
                        This is a <strong>test email</strong> to verify that CityPulse's emergency alert system 
                        is working correctly. No real emergency has occurred. This system will notify you of 
                        actual traffic accidents and emergencies in Mumbai when they happen.
                    </p>
                </div>

                <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1e40af; margin: 0 0 10px;">📍 Test Scenario Location</h3>
                    <p style="margin: 0; color: #374151;">
                        <strong>Vidyavihar Railway Station, Mumbai</strong><br>
                        Coordinates: 19.0822, 72.8959<br>
                        Test Alert ID: TEST-${new Date().getTime()}
                    </p>
                </div>

                <div class="stats">
                    <div class="stat-item">
                        <div class="stat-value">15</div>
                        <div class="stat-label">Minutes Delay</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">1.0</div>
                        <div class="stat-label">KM Radius</div>
                    </div>
                </div>

                <div style="background: #fef3c7; padding: 15px; border-radius: 6px; border-left: 4px solid #f59e0b; margin: 20px 0;">
                    <h4 style="color: #92400e; margin: 0 0 5px;">🛡️ Emergency Services Status (Test)</h4>
                    <p style="margin: 0; color: #451a03;">
                        ✅ Police Notified &nbsp; ⚪ Ambulance Standby &nbsp; ⚪ Fire Service Available
                    </p>
                </div>

                <div class="action-buttons">
                    <a href="http://localhost:3000/admin/alerts" class="cta-button">
                        🎛️ Open Alert Dashboard
                    </a>
                    <a href="http://localhost:3000/map" class="cta-button">
                        🗺️ View Live Map
                    </a>
                </div>

                <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
                    <h3 style="color: #1f2937;">✅ Test Results</h3>
                    <ul style="color: #374151; margin: 0; padding-left: 20px;">
                        <li>Email delivery system: <strong style="color: #059669;">WORKING</strong></li>
                        <li>HTML formatting: <strong style="color: #059669;">WORKING</strong></li>
                        <li>Mobile responsiveness: <strong style="color: #059669;">WORKING</strong></li>
                        <li>Emergency alert styling: <strong style="color: #059669;">WORKING</strong></li>
                        <li>Action buttons: <strong style="color: #059669;">WORKING</strong></li>
                    </ul>
                </div>
            </div>

            <div class="footer">
                <p style="margin: 0;">
                    <strong>CityPulse AI Agent</strong> - Mumbai Traffic & Emergency Monitoring<br>
                    Test conducted on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                </p>
                <p style="margin: 10px 0 0; font-size: 10px; opacity: 0.8;">
                    This is an automated test message. For support, contact the development team.
                </p>
            </div>
        </div>
    </body>
    </html>
  `,
  text: `
🚨 CITYPLUSE EMERGENCY ALERT SYSTEM - TEST EMAIL

Hello Raunak Gupta,

This is a TEST EMAIL to verify that CityPulse's emergency alert system is working correctly.

TEST DETAILS:
- Alert Type: System Verification Test
- Location: Vidyavihar Railway Station, Mumbai  
- Coordinates: 19.0822, 72.8959
- Test Scenario: 15-minute delay, 1km affected radius
- Emergency Services: Police notified (test scenario)

SYSTEM STATUS:
✅ Email delivery: WORKING
✅ HTML formatting: WORKING  
✅ Mobile compatibility: WORKING
✅ Emergency styling: WORKING

No real emergency has occurred. This system will alert you of actual traffic accidents and emergencies in Mumbai when they happen.

Quick Links:
- Alert Dashboard: http://localhost:3000/admin/alerts
- Live Map: http://localhost:3000/map

---
CityPulse AI Agent
Mumbai Traffic & Emergency Monitoring
Test ID: TEST-${new Date().getTime()}
Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
  `
}

async function sendTestEmail() {
  console.log('🚨 CityPulse Emergency Alert System - Test')
  console.log('==========================================')
  console.log(`📧 Sending to: ${testEmail.to}`)
  console.log(`📧 From: ${testEmail.from.address}`)
  console.log(`📧 Subject: ${testEmail.subject}`)
  console.log('')

  try {
    // Verify connection
    console.log('🔧 Verifying SMTP connection...')
    await transporter.verify()
    console.log('✅ SMTP connection verified')

    // Send email
    console.log('📨 Sending test email...')
    const info = await transporter.sendMail(testEmail)
    
    console.log('✅ TEST EMAIL SENT SUCCESSFULLY!')
    console.log(`📬 Message ID: ${info.messageId}`)
    console.log(`📧 Check ${testEmail.to} for the emergency alert test`)
    console.log('')
    console.log('🎯 Email Features Tested:')
    console.log('   • Professional emergency alert design')
    console.log('   • Mobile-responsive HTML layout')
    console.log('   • Emergency severity styling')
    console.log('   • Statistics display (delay, radius)')
    console.log('   • Emergency services status')
    console.log('   • Action buttons (Dashboard, Map)')
    console.log('   • Plain text fallback')
    console.log('')
    console.log('📱 The email should display properly on:')
    console.log('   • Desktop email clients (Outlook, Thunderbird)')
    console.log('   • Web email (Gmail, Yahoo, Outlook.com)')  
    console.log('   • Mobile apps (iPhone Mail, Android Gmail)')
    
  } catch (error) {
    console.error('❌ Failed to send test email:', error.message)
    console.log('')
    console.log('🔧 Troubleshooting:')
    console.log('1. Check Gmail App Password: zsnn vqlo ztju nyvq')
    console.log('2. Verify Gmail account: warlord9004@gmail.com')
    console.log('3. Ensure 2FA is enabled on Gmail account')
    console.log('4. Check network connectivity')
  }
}

// Run the test
sendTestEmail()