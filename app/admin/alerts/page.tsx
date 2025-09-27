'use client'

import React from 'react'
import { AdminNavigation } from '@/components/admin-navigation'
import EmergencyAlertManager from '@/components/emergency-alert-manager'

export default function EmergencyAlertsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Alert System</h1>
          <p className="text-gray-600">
            Manage and test emergency accident notifications for Mumbai traffic incidents
          </p>
        </div>

        <EmergencyAlertManager />
      </div>
    </div>
  )
}