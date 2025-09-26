"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Calendar, User, Edit } from "lucide-react"

interface ProfileInfo {
  name: string
  email: string
  phone: string
  bio: string
  location: string
  joinDate: string
}

interface ProfileInformationProps {
  profile: ProfileInfo
  canEdit: boolean
  isEditing: boolean
  onEdit: () => void
  onSave: (profile: ProfileInfo) => void
  onCancel: () => void
}

export function ProfileInformation({
  profile,
  canEdit,
  isEditing,
  onEdit,
  onSave,
  onCancel
}: ProfileInformationProps) {
  const [editForm, setEditForm] = useState(profile)

  const handleSave = () => {
    onSave(editForm)
  }

  const handleCancel = () => {
    setEditForm(profile)
    onCancel()
  }

  return (
    <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <User className="h-5 w-5" />
          {canEdit ? "Personal Information" : "Profile Information"}
        </CardTitle>
        <CardDescription className="text-blue-200">
          {canEdit ? "Manage your personal details" : "User profile details"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isEditing && canEdit ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-white">Full Name</Label>
              <Input
                id="name"
                value={editForm.name}
                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            
            <div>
              <Label htmlFor="email" className="text-white">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            
            <div>
              <Label htmlFor="phone" className="text-white">Phone Number</Label>
              <Input
                id="phone"
                value={editForm.phone}
                onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            
            <div>
              <Label htmlFor="location" className="text-white">Location</Label>
              <Input
                id="location"
                value={editForm.location}
                onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            
            <div>
              <Label htmlFor="bio" className="text-white">Bio</Label>
              <Textarea
                id="bio"
                value={editForm.bio}
                onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                rows={4}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button onClick={handleSave} className="treasure-glow flex-1">
                Save Changes
              </Button>
              <Button onClick={handleCancel} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
              <Mail className="h-5 w-5 text-blue-400" />
              <div>
                <div className="text-sm text-blue-200">Email</div>
                <div className="text-white">{profile.email}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
              <Phone className="h-5 w-5 text-blue-400" />
              <div>
                <div className="text-sm text-blue-200">Phone</div>
                <div className="text-white">{profile.phone}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
              <MapPin className="h-5 w-5 text-blue-400" />
              <div>
                <div className="text-sm text-blue-200">Location</div>
                <div className="text-white">{profile.location}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
              <Calendar className="h-5 w-5 text-blue-400" />
              <div>
                <div className="text-sm text-blue-200">Member Since</div>
                <div className="text-white">{profile.joinDate}</div>
              </div>
            </div>

            {canEdit && (
              <Button onClick={onEdit} variant="outline" className="w-full mt-4">
                <Edit className="h-4 w-4 mr-2" />
                Edit Information
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}