export interface AccidentAlert {
  id: string
  title: string
  description: string
  location: {
    address: string
    lat: number
    lng: number
  }
  severity: 'low' | 'medium' | 'high' | 'critical'
  timestamp: string
  estimatedDelay: number // in minutes
  affectedRadius: number // in meters
  emergencyServices: {
    police: boolean
    ambulance: boolean
    fireService: boolean
  }
  trafficImpact: string
  alternativeRoutes?: string[]
}

export function generateAccidentAlertEmailHTML(alert: AccidentAlert, recipientName: string): string {
  const severityColors = {
    low: '#10B981',
    medium: '#F59E0B', 
    high: '#EF4444',
    critical: '#DC2626'
  }

  const severityBg = {
    low: '#ECFDF5',
    medium: '#FFFBEB',
    high: '#FEF2F2', 
    critical: '#FEE2E2'
  }

  const color = severityColors[alert.severity]
  const bgColor = severityBg[alert.severity]

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🚨 Emergency Alert: Accident Nearby</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background-color: #f8fafc;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 700;
        }
        .alert-badge {
            background-color: ${bgColor};
            color: ${color};
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 14px;
            display: inline-block;
            margin-top: 10px;
            border: 2px solid ${color};
        }
        .content {
            padding: 30px 20px;
        }
        .incident-card {
            background-color: #fef2f2;
            border-left: 4px solid #ef4444;
            padding: 20px;
            margin: 20px 0;
            border-radius: 0 8px 8px 0;
        }
        .incident-title {
            font-size: 18px;
            font-weight: 600;
            color: #dc2626;
            margin: 0 0 10px 0;
        }
        .incident-details {
            color: #374151;
            margin: 0;
        }
        .location-section {
            background-color: #f3f4f6;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .location-title {
            font-size: 16px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 10px 0;
            display: flex;
            align-items: center;
        }
        .icon {
            margin-right: 8px;
        }
        .emergency-services {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            margin: 15px 0;
        }
        .service-badge {
            background-color: #dbeafe;
            color: #1d4ed8;
            padding: 6px 12px;
            border-radius: 16px;
            font-size: 12px;
            font-weight: 600;
        }
        .service-active {
            background-color: #dc2626;
            color: white;
        }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
            margin: 20px 0;
        }
        .stat-item {
            text-align: center;
            padding: 15px;
            background-color: #f9fafb;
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
        .action-section {
            background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
            color: white;
            padding: 25px 20px;
            text-align: center;
        }
        .cta-button {
            background-color: #ef4444;
            color: white;
            padding: 14px 28px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            display: inline-block;
            margin: 15px 10px 5px;
            transition: background-color 0.3s ease;
        }
        .cta-button:hover {
            background-color: #dc2626;
        }
        .footer {
            background-color: #1f2937;
            color: #9ca3af;
            padding: 20px;
            text-align: center;
            font-size: 12px;
        }
        .footer a {
            color: #60a5fa;
            text-decoration: none;
        }
        .alternatives {
            background-color: #eff6ff;
            border: 1px solid #bfdbfe;
            border-radius: 8px;
            padding: 15px;
            margin: 15px 0;
        }
        .alternatives h4 {
            color: #1e40af;
            margin: 0 0 10px 0;
            font-size: 14px;
        }
        .alternatives ul {
            margin: 5px 0;
            padding-left: 20px;
            color: #374151;
        }
        @media (max-width: 600px) {
            .stats {
                grid-template-columns: repeat(2, 1fr);
            }
            .content {
                padding: 20px 15px;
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
            <h1>🚨 EMERGENCY ALERT</h1>
            <p style="margin: 5px 0 0; opacity: 0.9;">CityPulse Safety Notification</p>
            <div class="alert-badge">${alert.severity.toUpperCase()} PRIORITY</div>
        </div>

        <!-- Content -->
        <div class="content">
            <p style="margin: 0 0 20px; color: #374151;">
                Hello ${recipientName},<br><br>
                We've detected an accident near your current location that may affect your travel plans. Please review the details below and take necessary precautions.
            </p>

            <!-- Incident Card -->
            <div class="incident-card">
                <h2 class="incident-title">${alert.title}</h2>
                <p class="incident-details">${alert.description}</p>
            </div>

            <!-- Location Information -->
            <div class="location-section">
                <h3 class="location-title">
                    <span class="icon">📍</span>
                    Location Details
                </h3>
                <p style="margin: 0; color: #4b5563; font-weight: 500;">${alert.location.address}</p>
                <p style="margin: 5px 0 0; color: #6b7280; font-size: 14px;">
                    Coordinates: ${alert.location.lat.toFixed(4)}, ${alert.location.lng.toFixed(4)}
                </p>
            </div>

            <!-- Statistics -->
            <div class="stats">
                <div class="stat-item">
                    <div class="stat-value">${alert.estimatedDelay}</div>
                    <div class="stat-label">Min Delay</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${(alert.affectedRadius / 1000).toFixed(1)}</div>
                    <div class="stat-label">KM Radius</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${new Date(alert.timestamp).toLocaleTimeString()}</div>
                    <div class="stat-label">Reported At</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${alert.severity}</div>
                    <div class="stat-label">Severity</div>
                </div>
            </div>

            <!-- Emergency Services -->
            <div>
                <h3 style="color: #1f2937; margin: 20px 0 10px;">🚑 Emergency Services Dispatched</h3>
                <div class="emergency-services">
                    <span class="service-badge ${alert.emergencyServices.police ? 'service-active' : ''}">
                        👮‍♂️ Police ${alert.emergencyServices.police ? '✓' : '✗'}
                    </span>
                    <span class="service-badge ${alert.emergencyServices.ambulance ? 'service-active' : ''}">
                        🚑 Ambulance ${alert.emergencyServices.ambulance ? '✓' : '✗'}
                    </span>
                    <span class="service-badge ${alert.emergencyServices.fireService ? 'service-active' : ''}">
                        🚒 Fire Service ${alert.emergencyServices.fireService ? '✓' : '✗'}
                    </span>
                </div>
            </div>

            <!-- Traffic Impact -->
            <div style="margin: 20px 0;">
                <h3 style="color: #1f2937; margin: 0 0 10px;">🚦 Traffic Impact</h3>
                <p style="color: #374151; margin: 0; padding: 12px; background-color: #fef3c7; border-radius: 6px; border-left: 4px solid #f59e0b;">
                    <strong>Current Status:</strong> ${alert.trafficImpact}
                </p>
            </div>

            <!-- Alternative Routes -->
            ${alert.alternativeRoutes && alert.alternativeRoutes.length > 0 ? `
            <div class="alternatives">
                <h4>🛣️ Recommended Alternative Routes:</h4>
                <ul>
                    ${alert.alternativeRoutes.map(route => `<li>${route}</li>`).join('')}
                </ul>
            </div>
            ` : ''}
        </div>

        <!-- Action Section -->
        <div class="action-section">
            <h3 style="margin: 0 0 15px; color: white;">Take Action Now</h3>
            <p style="margin: 0 0 20px; opacity: 0.9;">Stay safe and get real-time updates</p>
            
            <a href="http://localhost:3000/map?alert=${alert.id}" class="cta-button">
                🗺️ View on Map
            </a>
            <a href="http://localhost:3000/dashboard" class="cta-button">
                📊 Open Dashboard
            </a>
            <a href="http://localhost:3000/chat" class="cta-button">
                💬 Get AI Assistance
            </a>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p style="margin: 0 0 10px;">
                This is an automated safety alert from <strong>CityPulse AI Agent</strong><br>
                Helping you navigate Mumbai safely with real-time updates
            </p>
            <p style="margin: 0; font-size: 11px;">
                📧 <a href="mailto:support@citypulse.com">Contact Support</a> | 
                🔧 <a href="http://localhost:3000/settings">Notification Settings</a> | 
                🌐 <a href="http://localhost:3000">Visit CityPulse</a>
            </p>
            <p style="margin: 10px 0 0; font-size: 10px; opacity: 0.7;">
                Alert ID: ${alert.id} | Generated: ${new Date().toLocaleString()}
            </p>
        </div>
    </div>
</body>
</html>
  `
}

export function generateAccidentAlertTextEmail(alert: AccidentAlert, recipientName: string): string {
  return `
🚨 EMERGENCY ALERT - CityPulse Safety Notification

Hello ${recipientName},

ACCIDENT DETECTED NEARBY

Incident: ${alert.title}
Severity: ${alert.severity.toUpperCase()} PRIORITY
Location: ${alert.location.address}
Time: ${new Date(alert.timestamp).toLocaleString()}

DETAILS:
${alert.description}

IMPACT:
- Estimated Delay: ${alert.estimatedDelay} minutes
- Affected Radius: ${(alert.affectedRadius / 1000).toFixed(1)} km
- Traffic Status: ${alert.trafficImpact}

EMERGENCY SERVICES:
${alert.emergencyServices.police ? '✓' : '✗'} Police Dispatched
${alert.emergencyServices.ambulance ? '✓' : '✗'} Ambulance Dispatched  
${alert.emergencyServices.fireService ? '✓' : '✗'} Fire Service Dispatched

${alert.alternativeRoutes && alert.alternativeRoutes.length > 0 ? 
`ALTERNATIVE ROUTES:
${alert.alternativeRoutes.map((route, index) => `${index + 1}. ${route}`).join('\n')}` : ''}

QUICK ACTIONS:
- View on Map: http://localhost:3000/map?alert=${alert.id}
- Open Dashboard: http://localhost:3000/dashboard
- Get AI Help: http://localhost:3000/chat

Stay safe and avoid the affected area if possible.

---
CityPulse AI Agent
Mumbai Traffic & Safety Monitoring
Alert ID: ${alert.id}
  `
}