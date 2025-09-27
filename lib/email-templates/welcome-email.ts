export interface NewUser {
  name: string
  email: string
  city?: string
  country?: string
  joinDate: string
  avatar?: string
  referralCode?: string
}

export function generateWelcomeEmailHTML(user: NewUser): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to CityPulse AI Agent!</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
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
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="20" cy="20" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="30" r="1.5" fill="rgba(255,255,255,0.1)"/><circle cx="30" cy="80" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="70" cy="70" r="2" fill="rgba(255,255,255,0.1)"/></svg>') repeat;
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
        .header p {
            margin: 10px 0 0;
            opacity: 0.9;
            font-size: 18px;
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
        .welcome-message h2 {
            color: #0c4a6e;
            margin: 0 0 15px 0;
            font-size: 24px;
        }
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        .feature-card {
            background: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            padding: 25px 20px;
            text-align: center;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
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
        .feature-title {
            font-size: 18px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 8px 0;
        }
        .feature-description {
            color: #6b7280;
            font-size: 14px;
            margin: 0;
        }
        .stats-section {
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
            border: 1px solid #f59e0b;
            border-radius: 12px;
            padding: 25px;
            margin: 30px 0;
            text-align: center;
        }
        .stats-title {
            color: #92400e;
            font-size: 20px;
            font-weight: 600;
            margin: 0 0 15px 0;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
        }
        .stat-item {
            text-align: center;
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
        .action-buttons {
            text-align: center;
            margin: 35px 0;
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
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
        }
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(79, 70, 229, 0.4);
        }
        .cta-button.secondary {
            background: linear-gradient(135deg, #64748b 0%, #475569 100%);
            box-shadow: 0 4px 15px rgba(100, 116, 139, 0.3);
        }
        .user-info {
            background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
            border: 1px solid #10b981;
            border-radius: 12px;
            padding: 20px;
            margin: 25px 0;
        }
        .user-info h3 {
            color: #065f46;
            margin: 0 0 10px 0;
            font-size: 18px;
        }
        .footer {
            background: #1f2937;
            color: #9ca3af;
            padding: 30px 20px;
            text-align: center;
        }
        .footer-links {
            margin: 20px 0;
        }
        .footer-links a {
            color: #60a5fa;
            text-decoration: none;
            margin: 0 15px;
            font-size: 14px;
        }
        .social-icons {
            margin: 15px 0;
        }
        .social-icon {
            display: inline-block;
            margin: 0 8px;
            font-size: 20px;
        }
        @media (max-width: 600px) {
            .content {
                padding: 25px 20px;
            }
            .features-grid {
                grid-template-columns: 1fr;
            }
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            .cta-button {
                display: block;
                margin: 10px 0;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <span class="welcome-icon">🌟</span>
            <h1>Welcome to CityPulse!</h1>
            <p>Your AI-Powered Mumbai Navigator</p>
        </div>

        <!-- Content -->
        <div class="content">
            <div class="welcome-message">
                <h2>🎉 Welcome Aboard, ${user.name}!</h2>
                <p>
                    We're thrilled to have you join the CityPulse community! Your journey through Mumbai just got smarter, 
                    safer, and more exciting. Our AI agent is ready to be your personal guide through the bustling streets 
                    of Mumbai, helping you navigate traffic, discover hidden gems, and stay ahead of city events.
                </p>
            </div>

            <!-- User Info -->
            <div class="user-info">
                <h3>👤 Your Account Details</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Location:</strong> ${user.city ? `${user.city}${user.country ? `, ${user.country}` : ''}` : 'Mumbai, India'}</p>
                <p><strong>Joined:</strong> ${new Date(user.joinDate).toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })}</p>
                ${user.referralCode ? `<p><strong>Referral Code:</strong> <code style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px;">${user.referralCode}</code></p>` : ''}
            </div>

            <!-- Features Grid -->
            <div class="features-grid">
                <div class="feature-card">
                    <span class="feature-icon">🤖</span>
                    <h3 class="feature-title">AI Chat Assistant</h3>
                    <p class="feature-description">Get instant answers about Mumbai traffic, routes, and local insights from our smart AI agent.</p>
                </div>
                <div class="feature-card">
                    <span class="feature-icon">🗺️</span>
                    <h3 class="feature-title">Live Traffic Map</h3>
                    <p class="feature-description">Real-time traffic conditions, road closures, and optimal route suggestions.</p>
                </div>
                <div class="feature-card">
                    <span class="feature-icon">🚨</span>
                    <h3 class="feature-title">Emergency Alerts</h3>
                    <p class="feature-description">Instant notifications about accidents, emergencies, and traffic disruptions near you.</p>
                </div>
                <div class="feature-card">
                    <span class="feature-icon">🎯</span>
                    <h3 class="feature-title">Event Discovery</h3>
                    <p class="feature-description">Stay updated with local events, festivals, and happenings around Mumbai.</p>
                </div>
                <div class="feature-card">
                    <span class="feature-icon">📱</span>
                    <h3 class="feature-title">Mobile Ready</h3>
                    <p class="feature-description">Access CityPulse from any device - desktop, mobile, or tablet.</p>
                </div>
                <div class="feature-card">
                    <span class="feature-icon">🌤️</span>
                    <h3 class="feature-title">Weather Integration</h3>
                    <p class="feature-description">Weather-aware routing and recommendations for the best travel experience.</p>
                </div>
            </div>

            <!-- Stats Section -->
            <div class="stats-section">
                <h3 class="stats-title">🏆 CityPulse Community Stats</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-value">15K+</span>
                        <span class="stat-label">Active Users</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">50K+</span>
                        <span class="stat-label">Routes Optimized</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">99.9%</span>
                        <span class="stat-label">Uptime</span>
                    </div>
                </div>
                <p style="margin: 15px 0 0; color: #92400e; font-size: 14px;">
                    You're now part of Mumbai's smartest navigation community!
                </p>
            </div>

            <!-- Action Buttons -->
            <div class="action-buttons">
                <a href="http://localhost:3000/dashboard" class="cta-button">
                    🚀 Start Exploring
                </a>
                <a href="http://localhost:3000/chat" class="cta-button">
                    💬 Chat with AI
                </a>
                <a href="http://localhost:3000/map" class="cta-button secondary">
                    🗺️ View Live Map
                </a>
            </div>

            <!-- Getting Started Tips -->
            <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 25px; margin: 30px 0;">
                <h3 style="color: #1e293b; margin: 0 0 15px; font-size: 20px;">🎯 Quick Start Tips</h3>
                <ul style="color: #475569; margin: 0; padding-left: 20px;">
                    <li><strong>Set Your Home:</strong> Add your home and work locations for personalized route suggestions</li>
                    <li><strong>Enable Notifications:</strong> Get real-time alerts about traffic and emergencies</li>
                    <li><strong>Try Voice Commands:</strong> Ask our AI agent questions like "What's the traffic to BKC?"</li>
                    <li><strong>Explore Events:</strong> Check out local Mumbai events and plan your visits</li>
                    <li><strong>Share with Friends:</strong> Invite others to join the CityPulse community</li>
                </ul>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 15px; font-size: 16px; color: white;">
                <strong>CityPulse AI Agent</strong><br>
                Your Intelligent Mumbai Navigator
            </p>
            
            <div class="footer-links">
                <a href="http://localhost:3000/dashboard">Dashboard</a>
                <a href="http://localhost:3000/profile">Profile Settings</a>
                <a href="http://localhost:3000/settings">Preferences</a>
                <a href="mailto:support@citypulse.com">Support</a>
            </div>

            <div class="social-icons">
                <span class="social-icon">📱</span>
                <span class="social-icon">🌐</span>
                <span class="social-icon">📧</span>
            </div>

            <p style="margin: 15px 0 0; font-size: 12px; opacity: 0.8;">
                Welcome email sent on ${new Date().toLocaleDateString('en-IN')} | 
                Account ID: ${user.email.split('@')[0].toUpperCase()}-${Date.now().toString().slice(-4)}
            </p>
            
            <p style="margin: 10px 0 0; font-size: 11px; opacity: 0.6;">
                © 2025 CityPulse AI Agent. Empowering Mumbai with intelligent navigation.<br>
                If you have any questions, reply to this email or contact our support team.
            </p>
        </div>
    </div>
</body>
</html>
  `
}

export function generateWelcomeEmailText(user: NewUser): string {
  return `
🌟 WELCOME TO CITYPULSE AI AGENT!

Hello ${user.name},

Welcome to CityPulse - Your AI-Powered Mumbai Navigator!

We're thrilled to have you join our community of smart Mumbai travelers. Your journey through the city just got a lot more intelligent!

👤 YOUR ACCOUNT:
- Email: ${user.email}
- Location: ${user.city ? `${user.city}${user.country ? `, ${user.country}` : ''}` : 'Mumbai, India'}
- Joined: ${new Date(user.joinDate).toLocaleDateString('en-IN')}
${user.referralCode ? `- Referral Code: ${user.referralCode}` : ''}

🚀 WHAT YOU CAN DO NOW:

🤖 AI Chat Assistant
Get instant answers about Mumbai traffic, routes, and local insights

🗺️ Live Traffic Map  
Real-time traffic conditions and optimal route suggestions

🚨 Emergency Alerts
Instant notifications about accidents and traffic disruptions

🎯 Event Discovery
Stay updated with local Mumbai events and festivals

📱 Mobile Ready
Access from any device - desktop, mobile, or tablet

🌤️ Weather Integration
Weather-aware routing for the best travel experience

🏆 COMMUNITY STATS:
- 15K+ Active Users
- 50K+ Routes Optimized Daily
- 99.9% System Uptime

🎯 QUICK START TIPS:
1. Set your home and work locations for personalized suggestions
2. Enable notifications for real-time traffic alerts
3. Try asking our AI: "What's the traffic to BKC?"
4. Explore local Mumbai events and plan visits
5. Share CityPulse with friends and family

QUICK LINKS:
- Start Exploring: http://localhost:3000/dashboard
- Chat with AI: http://localhost:3000/chat  
- View Live Map: http://localhost:3000/map
- Profile Settings: http://localhost:3000/profile

You're now part of Mumbai's smartest navigation community!

Need help? Simply reply to this email or contact support@citypulse.com

Welcome aboard!
The CityPulse Team

---
CityPulse AI Agent - Your Intelligent Mumbai Navigator
Account ID: ${user.email.split('@')[0].toUpperCase()}-${Date.now().toString().slice(-4)}
© 2025 CityPulse AI Agent
  `
}