// Welcome email sender for new user registration
import nodemailer from 'nodemailer'
import 'dotenv/config'

// Email configuration
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'warlord9004@gmail.com',
    pass: 'zsnn vqlo ztju nyvq'
  }
})

// New user data
const newUser = {
  name: 'Raunak Gupta',
  email: 'raunak.gupta@somaiya.edu',
  city: 'Mumbai',
  country: 'India',
  joinDate: new Date().toISOString(),
  referralCode: 'MUMBAI2025'
}

// Welcome email content
const welcomeEmail = {
  from: {
    name: 'CityPulse Team',
    address: 'warlord9004@gmail.com'
  },
  to: newUser.email,
  subject: `🌟 Welcome to CityPulse, ${newUser.name.split(' ')[0]}! Your Mumbai AI Navigator Awaits`,
  html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to CityPulse AI Agent!</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                line-height: 1.6;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background: white;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            }
            .header {
                background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%);
                color: white;
                padding: 40px 20px;
                text-align: center;
                position: relative;
                overflow: hidden;
            }
            .header::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
                background-size: 20px 20px;
                animation: float 20s infinite linear;
            }
            @keyframes float {
                0% { transform: translateX(0) translateY(0); }
                100% { transform: translateX(-100px) translateY(-100px); }
            }
            .welcome-icon {
                font-size: 60px;
                margin-bottom: 10px;
                display: block;
                position: relative;
                z-index: 1;
            }
            .header h1 {
                margin: 0;
                font-size: 32px;
                font-weight: 700;
                position: relative;
                z-index: 1;
            }
            .content {
                padding: 40px 30px;
            }
            .welcome-message {
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                border-left: 4px solid #0ea5e9;
                padding: 25px;
                margin: 25px 0;
                border-radius: 0 12px 12px 0;
            }
            .features-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin: 30px 0;
            }
            .feature-card {
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 12px;
                padding: 25px 20px;
                text-align: center;
                transition: transform 0.2s ease;
                position: relative;
                overflow: hidden;
            }
            .feature-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 3px;
                background: linear-gradient(90deg, #4f46e5, #7c3aed, #db2777);
            }
            .feature-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            }
            .feature-icon {
                font-size: 40px;
                margin-bottom: 15px;
                display: block;
            }
            .cta-button {
                background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
                color: white;
                padding: 16px 32px;
                text-decoration: none;
                border-radius: 12px;
                font-weight: 600;
                display: inline-block;
                margin: 8px;
                transition: transform 0.2s ease;
                box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
            }
            .cta-button:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(79, 70, 229, 0.4);
            }
            .user-info {
                background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
                border: 1px solid #10b981;
                border-radius: 12px;
                padding: 20px;
                margin: 25px 0;
            }
            .stats-section {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                border: 1px solid #f59e0b;
                border-radius: 12px;
                padding: 25px;
                margin: 30px 0;
                text-align: center;
            }
            .stats-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 15px;
                margin: 15px 0;
            }
            .stat-value {
                font-size: 28px;
                font-weight: 700;
                color: #d97706;
                display: block;
            }
            .stat-label {
                font-size: 12px;
                color: #92400e;
                text-transform: uppercase;
                font-weight: 600;
            }
            .footer {
                background: #1f2937;
                color: #9ca3af;
                padding: 30px 20px;
                text-align: center;
            }
            .footer a {
                color: #60a5fa;
                text-decoration: none;
                margin: 0 15px;
            }
            @media (max-width: 600px) {
                .content { padding: 25px 20px; }
                .features-grid { grid-template-columns: 1fr; }
                .stats-grid { grid-template-columns: repeat(2, 1fr); }
                .cta-button { display: block; margin: 10px 0; }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <span class="welcome-icon">🌟</span>
                <h1>Welcome to CityPulse!</h1>
                <p style="margin: 10px 0 0; opacity: 0.9; font-size: 18px;">Your AI-Powered Mumbai Navigator</p>
            </div>

            <div class="content">
                <div class="welcome-message">
                    <h2 style="color: #0c4a6e; margin: 0 0 15px; font-size: 24px;">🎉 Welcome Aboard, ${newUser.name}!</h2>
                    <p>
                        We're thrilled to have you join the CityPulse community! Your journey through Mumbai just got smarter, 
                        safer, and more exciting. Our AI agent is ready to be your personal guide through the bustling streets 
                        of Mumbai, helping you navigate traffic, discover hidden gems, and stay ahead of city events.
                    </p>
                </div>

                <div class="user-info">
                    <h3 style="color: #065f46; margin: 0 0 10px; font-size: 18px;">👤 Your Account Details</h3>
                    <p><strong>Email:</strong> ${newUser.email}</p>
                    <p><strong>Location:</strong> ${newUser.city}, ${newUser.country}</p>
                    <p><strong>Joined:</strong> ${new Date(newUser.joinDate).toLocaleDateString('en-IN', { 
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                    })}</p>
                    <p><strong>Referral Code:</strong> <code style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px;">${newUser.referralCode}</code></p>
                </div>

                <div class="features-grid">
                    <div class="feature-card">
                        <span class="feature-icon">🤖</span>
                        <h3 style="font-size: 18px; font-weight: 600; color: #1f2937; margin: 0 0 8px;">AI Chat Assistant</h3>
                        <p style="color: #6b7280; font-size: 14px; margin: 0;">Get instant answers about Mumbai traffic, routes, and local insights from our smart AI agent.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">🗺️</span>
                        <h3 style="font-size: 18px; font-weight: 600; color: #1f2937; margin: 0 0 8px;">Live Traffic Map</h3>
                        <p style="color: #6b7280; font-size: 14px; margin: 0;">Real-time traffic conditions, road closures, and optimal route suggestions.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">🚨</span>
                        <h3 style="font-size: 18px; font-weight: 600; color: #1f2937; margin: 0 0 8px;">Emergency Alerts</h3>
                        <p style="color: #6b7280; font-size: 14px; margin: 0;">Instant notifications about accidents, emergencies, and traffic disruptions near you.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">🎯</span>
                        <h3 style="font-size: 18px; font-weight: 600; color: #1f2937; margin: 0 0 8px;">Event Discovery</h3>
                        <p style="color: #6b7280; font-size: 14px; margin: 0;">Stay updated with local events, festivals, and happenings around Mumbai.</p>
                    </div>
                </div>

                <div class="stats-section">
                    <h3 style="color: #92400e; font-size: 20px; font-weight: 600; margin: 0 0 15px;">🏆 CityPulse Community</h3>
                    <div class="stats-grid">
                        <div style="text-align: center;">
                            <span class="stat-value">15K+</span>
                            <span class="stat-label">Active Users</span>
                        </div>
                        <div style="text-align: center;">
                            <span class="stat-value">50K+</span>
                            <span class="stat-label">Routes Daily</span>
                        </div>
                        <div style="text-align: center;">
                            <span class="stat-value">99.9%</span>
                            <span class="stat-label">Uptime</span>
                        </div>
                    </div>
                    <p style="margin: 15px 0 0; color: #92400e; font-size: 14px;">You're now part of Mumbai's smartest navigation community!</p>
                </div>

                <div style="text-align: center; margin: 35px 0;">
                    <a href="http://localhost:3000/dashboard" class="cta-button">🚀 Start Exploring</a>
                    <a href="http://localhost:3000/chat" class="cta-button">💬 Chat with AI</a>
                </div>

                <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 25px; margin: 30px 0;">
                    <h3 style="color: #1e293b; margin: 0 0 15px; font-size: 20px;">🎯 Quick Start Tips</h3>
                    <ul style="color: #475569; margin: 0; padding-left: 20px;">
                        <li><strong>Set Your Home:</strong> Add your home and work locations for personalized routes</li>
                        <li><strong>Enable Notifications:</strong> Get real-time alerts about traffic and emergencies</li>
                        <li><strong>Try Voice Commands:</strong> Ask our AI agent "What's the traffic to BKC?"</li>
                        <li><strong>Explore Events:</strong> Check out local Mumbai events and plan your visits</li>
                        <li><strong>Share with Friends:</strong> Invite others using your referral code: <strong>${newUser.referralCode}</strong></li>
                    </ul>
                </div>
            </div>

            <div class="footer">
                <p style="margin: 0 0 15px; font-size: 16px; color: white;">
                    <strong>CityPulse AI Agent</strong><br>Your Intelligent Mumbai Navigator
                </p>
                <div style="margin: 20px 0;">
                    <a href="http://localhost:3000/dashboard">Dashboard</a>
                    <a href="http://localhost:3000/profile">Profile</a>
                    <a href="http://localhost:3000/settings">Settings</a>
                    <a href="mailto:support@citypulse.com">Support</a>
                </div>
                <p style="margin: 15px 0 0; font-size: 12px; opacity: 0.8;">
                    Welcome to CityPulse! Account created on ${new Date().toLocaleDateString('en-IN')}
                </p>
                <p style="margin: 10px 0 0; font-size: 11px; opacity: 0.6;">
                    © 2025 CityPulse AI Agent. Empowering Mumbai with intelligent navigation.
                </p>
            </div>
        </div>
    </body>
    </html>
  `,
  text: `
🌟 WELCOME TO CITYPULSE AI AGENT!

Hello ${newUser.name},

Welcome to CityPulse - Your AI-Powered Mumbai Navigator!

We're thrilled to have you join our community of smart Mumbai travelers. Your journey through the city just got a lot more intelligent!

👤 YOUR ACCOUNT:
- Email: ${newUser.email}
- Location: ${newUser.city}, ${newUser.country}
- Joined: ${new Date(newUser.joinDate).toLocaleDateString('en-IN')}
- Referral Code: ${newUser.referralCode}

🚀 WHAT YOU CAN DO NOW:

🤖 AI Chat Assistant - Get instant answers about Mumbai traffic and routes
🗺️ Live Traffic Map - Real-time traffic conditions and route suggestions  
🚨 Emergency Alerts - Instant notifications about accidents and disruptions
🎯 Event Discovery - Stay updated with local Mumbai events
📱 Mobile Ready - Access from any device
🌤️ Weather Integration - Weather-aware routing recommendations

🏆 COMMUNITY STATS:
- 15K+ Active Users
- 50K+ Routes Optimized Daily  
- 99.9% System Uptime

🎯 QUICK START TIPS:
1. Set your home and work locations for personalized suggestions
2. Enable notifications for real-time traffic alerts
3. Try asking our AI: "What's the traffic to BKC?"
4. Explore local Mumbai events and plan visits
5. Share CityPulse with friends using code: ${newUser.referralCode}

QUICK LINKS:
- Start Exploring: http://localhost:3000/dashboard
- Chat with AI: http://localhost:3000/chat
- View Live Map: http://localhost:3000/map
- Profile Settings: http://localhost:3000/profile

You're now part of Mumbai's smartest navigation community!

Welcome aboard!
The CityPulse Team

---
CityPulse AI Agent - Your Intelligent Mumbai Navigator
© 2025 CityPulse AI Agent
  `
}

async function sendWelcomeEmail() {
  console.log('🌟 CityPulse Welcome Email System')
  console.log('==================================')
  console.log(`📧 Sending welcome email to: ${welcomeEmail.to}`)
  console.log(`👤 New user: ${newUser.name}`)
  console.log(`📍 Location: ${newUser.city}, ${newUser.country}`)
  console.log(`🎫 Referral Code: ${newUser.referralCode}`)
  console.log('')

  try {
    // Verify connection
    console.log('🔧 Verifying SMTP connection...')
    await transporter.verify()
    console.log('✅ SMTP connection verified')

    // Send welcome email
    console.log('📨 Sending welcome email...')
    const info = await transporter.sendMail(welcomeEmail)
    
    console.log('🎉 WELCOME EMAIL SENT SUCCESSFULLY!')
    console.log(`📬 Message ID: ${info.messageId}`)
    console.log(`📧 Welcome email delivered to: ${welcomeEmail.to}`)
    console.log('')
    console.log('🌟 Email Features:')
    console.log('   • Professional welcome design with animations')
    console.log('   • User account details and referral code')
    console.log('   • Interactive feature showcase')
    console.log('   • Community statistics and achievements')
    console.log('   • Quick start guide and tips')
    console.log('   • Mobile-responsive layout')
    console.log('   • Action buttons for immediate engagement')
    console.log('')
    console.log('🚀 Next Steps for User:')
    console.log('   • User can now login to their CityPulse account')
    console.log('   • Start exploring Mumbai with AI-powered navigation')
    console.log('   • Set up notifications and preferences')
    console.log('   • Begin using referral code to invite friends')
    
  } catch (error) {
    console.error('❌ Failed to send welcome email:', error.message)
    console.log('')
    console.log('🔧 Troubleshooting:')
    console.log('1. Check Gmail App Password configuration')
    console.log('2. Verify network connectivity')
    console.log('3. Ensure recipient email is valid')
  }
}

// Send the welcome email
sendWelcomeEmail()