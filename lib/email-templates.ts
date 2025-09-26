/**
 * Email template utilities for CityPulse AI Agent
 * Enhanced HTML email templates with professional styling
 */

interface OTPEmailTemplateData {
  code: string
  email: string
  expiresInMinutes?: number
  appName?: string
  appUrl?: string
}

/**
 * Generates a professional HTML email template for OTP verification
 */
export function generateOTPEmailTemplate(data: OTPEmailTemplateData): { html: string; text: string } {
  const {
    code,
    email,
    expiresInMinutes = 10,
    appName = "CityPulse AI Agent",
    appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  } = data

  const currentYear = new Date().getFullYear()

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your ${appName} Verification Code</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
            line-height: 1.6;
            color: #333333;
            background-color: #f8fafc;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px 30px;
            text-align: center;
            color: white;
        }
        
        .header h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .header p {
            font-size: 16px;
            opacity: 0.9;
            margin: 0;
        }
        
        .anchor-icon {
            display: inline-block;
            width: 32px;
            height: 32px;
            margin-bottom: 16px;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
        }
        
        .content {
            padding: 40px 30px;
        }
        
        .greeting {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 24px;
            color: #1e293b;
        }
        
        .message {
            font-size: 16px;
            line-height: 1.7;
            color: #475569;
            margin-bottom: 32px;
        }
        
        .otp-container {
            background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
            border: 2px dashed #cbd5e1;
            border-radius: 12px;
            padding: 32px;
            text-align: center;
            margin: 32px 0;
        }
        
        .otp-label {
            font-size: 14px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 12px;
        }
        
        .otp-code {
            font-size: 36px;
            font-weight: 800;
            color: #1e293b;
            font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
            letter-spacing: 8px;
            margin: 16px 0;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .otp-expiry {
            font-size: 14px;
            color: #dc2626;
            font-weight: 600;
            margin-top: 12px;
        }
        
        .instructions {
            background-color: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 20px;
            border-radius: 0 8px 8px 0;
            margin: 24px 0;
        }
        
        .instructions h3 {
            font-size: 16px;
            font-weight: 600;
            color: #92400e;
            margin-bottom: 8px;
        }
        
        .instructions p {
            font-size: 14px;
            color: #b45309;
            margin: 0;
            line-height: 1.5;
        }
        
        .security-note {
            background-color: #fef2f2;
            border: 1px solid #fecaca;
            border-radius: 8px;
            padding: 16px;
            margin: 24px 0;
        }
        
        .security-note h4 {
            font-size: 14px;
            font-weight: 600;
            color: #dc2626;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
        }
        
        .security-note p {
            font-size: 13px;
            color: #b91c1c;
            margin: 0;
            line-height: 1.4;
        }
        
        .cta-section {
            text-align: center;
            margin: 32px 0;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white !important;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transition: all 0.2s ease;
        }
        
        .cta-button:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
        
        .footer {
            background-color: #f8fafc;
            padding: 30px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }
        
        .footer p {
            font-size: 13px;
            color: #64748b;
            margin: 8px 0;
        }
        
        .footer a {
            color: #667eea;
            text-decoration: none;
        }
        
        .footer a:hover {
            text-decoration: underline;
        }
        
        .social-links {
            margin: 16px 0;
        }
        
        .social-links a {
            display: inline-block;
            margin: 0 8px;
            padding: 8px;
            border-radius: 50%;
            background-color: #e2e8f0;
            width: 36px;
            height: 36px;
            text-align: center;
            line-height: 20px;
            color: #64748b;
            text-decoration: none;
        }
        
        @media (max-width: 600px) {
            .email-container {
                margin: 10px;
                border-radius: 8px;
            }
            
            .header, .content, .footer {
                padding: 24px 20px;
            }
            
            .otp-code {
                font-size: 28px;
                letter-spacing: 4px;
            }
            
            .greeting {
                font-size: 18px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
        <div class="header">
            <svg class="anchor-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1L9 7V9H12V18C12 19.1 11.1 20 10 20S8 19.1 8 18H6C6 20.21 7.79 22 10 22S14 20.21 14 18V9H21Z"/>
            </svg>
            <h1>${appName}</h1>
            <p>Your Mumbai AI Adventure Companion</p>
        </div>
        
        <!-- Content -->
        <div class="content">
            <div class="greeting">Ahoy, Navigator! 🏴‍☠️</div>
            
            <div class="message">
                We received a request to sign you into your <strong>${appName}</strong> account. 
                Use the verification code below to complete your sign-in and continue your Mumbai adventure!
            </div>
            
            <!-- OTP Code Section -->
            <div class="otp-container">
                <div class="otp-label">Your Verification Code</div>
                <div class="otp-code">${code}</div>
                <div class="otp-expiry">⏰ Expires in ${expiresInMinutes} minutes</div>
            </div>
            
            <!-- Instructions -->
            <div class="instructions">
                <h3>📋 How to use this code:</h3>
                <p>
                    1. Return to the ${appName} sign-in page<br>
                    2. Enter this 6-digit code in the OTP verification field<br>
                    3. Click "Verify & Sign In" to access your account
                </p>
            </div>
            
            <!-- Security Note -->
            <div class="security-note">
                <h4>🔒 Security Information</h4>
                <p>
                    • This code is valid for ${expiresInMinutes} minutes only<br>
                    • Never share this code with anyone<br>
                    • If you didn't request this code, please ignore this email<br>
                    • For security concerns, contact our support team
                </p>
            </div>
            
            <!-- CTA -->
            <div class="cta-section">
                <a href="${appUrl}/auth/signin" class="cta-button">
                    Continue to ${appName} →
                </a>
            </div>
            
            <div class="message">
                Ready to explore Mumbai with AI-powered guidance? Your personalized city experience awaits!
            </div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
            <p><strong>${appName}</strong> - Your AI-Powered Mumbai Explorer</p>
            <p>Making every Mumbai journey extraordinary with intelligent insights</p>
            
            <div class="social-links">
                <a href="#" title="Twitter">📱</a>
                <a href="#" title="Facebook">📘</a>
                <a href="#" title="Instagram">📸</a>
                <a href="#" title="LinkedIn">💼</a>
            </div>
            
            <p>
                <a href="${appUrl}/privacy">Privacy Policy</a> • 
                <a href="${appUrl}/terms">Terms of Service</a> • 
                <a href="${appUrl}/support">Support</a>
            </p>
            
            <p>
                This email was sent to <strong>${email}</strong><br>
                If you have questions, contact us at 
                <a href="mailto:support@citypulse.com">support@citypulse.com</a>
            </p>
            
            <p>© ${currentYear} ${appName}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
  `

  // Plain text version for email clients that don't support HTML
  const text = `
🏴‍☠️ ${appName} - Verification Code

Ahoy, Navigator!

We received a request to sign you into your ${appName} account.

Your verification code is: ${code}

⏰ This code will expire in ${expiresInMinutes} minutes.

HOW TO USE:
1. Return to the ${appName} sign-in page
2. Enter this 6-digit code: ${code}
3. Click "Verify & Sign In"

SECURITY REMINDER:
• This code is valid for ${expiresInMinutes} minutes only
• Never share this code with anyone
• If you didn't request this code, please ignore this email

Continue your sign-in: ${appUrl}/auth/signin

Questions? Contact us at support@citypulse.com

---
${appName} - Your AI-Powered Mumbai Explorer
© ${currentYear} All rights reserved.

This email was sent to ${email}
  `.trim()

  return { html, text }
}

/**
 * Generates email template for welcome/signup confirmation
 */
export function generateWelcomeEmailTemplate(data: { email: string; name: string }): { html: string; text: string } {
  const { email, name } = data
  const appName = "CityPulse AI Agent"
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  const currentYear = new Date().getFullYear()

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to ${appName}!</title>
    <style>
        /* Similar styles as OTP template but with welcome-specific colors */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; line-height: 1.6; color: #333; background-color: #f8fafc; }
        .email-container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px 30px; text-align: center; color: white; }
        .header h1 { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
        .content { padding: 40px 30px; }
        .greeting { font-size: 24px; font-weight: 600; margin-bottom: 24px; color: #1e293b; }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>🎉 Welcome Aboard!</h1>
            <p>Your Mumbai adventure begins now</p>
        </div>
        <div class="content">
            <div class="greeting">Hello ${name}! 👋</div>
            <p>Welcome to ${appName}! You've successfully joined our crew of Mumbai explorers.</p>
            <p>Get ready to discover Mumbai like never before with AI-powered insights, real-time updates, and personalized recommendations.</p>
            <div style="text-align: center; margin: 32px 0;">
                <a href="${appUrl}/dashboard" style="display: inline-block; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600;">
                    Start Exploring →
                </a>
            </div>
        </div>
    </div>
</body>
</html>
  `

  const text = `
Welcome to ${appName}!

Hello ${name},

Welcome aboard! You've successfully joined our crew of Mumbai explorers.

Get ready to discover Mumbai like never before with AI-powered insights and personalized recommendations.

Start exploring: ${appUrl}/dashboard

© ${currentYear} ${appName}
  `.trim()

  return { html, text }
}

/**
 * Generates email template for password reset
 */
export function generatePasswordResetEmailTemplate(data: { email: string; resetToken: string }): { html: string; text: string } {
  const { email, resetToken } = data
  const appName = "CityPulse AI Agent"
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  const resetLink = `${appUrl}/auth/reset-password?token=${resetToken}`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your ${appName} Password</title>
</head>
<body>
    <h1>Password Reset Request</h1>
    <p>We received a request to reset your password for ${appName}.</p>
    <p>Click the link below to reset your password:</p>
    <a href="${resetLink}" style="display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">Reset Password</a>
    <p>This link will expire in 1 hour.</p>
    <p>If you didn't request this password reset, please ignore this email.</p>
</body>
</html>
  `

  const text = `
Password Reset Request - ${appName}

We received a request to reset your password.

Reset your password: ${resetLink}

This link will expire in 1 hour.

If you didn't request this password reset, please ignore this email.
  `.trim()

  return { html, text }
}