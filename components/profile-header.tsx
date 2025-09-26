"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit, Camera, MapPin } from "lucide-react"

interface ProfileHeaderProps {
  profile: {
    name: string
    location: string
    avatar: string
  }
  canEdit: boolean
  isEditing: boolean
  onEditToggle: () => void
}

export function ProfileHeader({ profile, canEdit, isEditing, onEditToggle }: ProfileHeaderProps) {
  const stats = [
    { label: "Places Explored", value: "28", color: "bg-blue-500" },
    { label: "Adventures", value: "12", color: "bg-green-500" },
    { label: "Reviews", value: "45", color: "bg-purple-500" },
    { label: "Photos", value: "89", color: "bg-orange-500" }
  ]

  return (
    <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
      <CardContent className="p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <Avatar className="h-32 w-32 border-4 border-white/20">
              <AvatarImage src={profile.avatar} alt={profile.name} />
              <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-500">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {canEdit && isEditing && (
              <Button
                size="icon"
                variant="secondary"
                className="absolute -bottom-2 -right-2 rounded-full h-8 w-8"
              >
                <Camera className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          <div className="flex-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
                <p className="text-blue-200 flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </p>
              </div>
              
              {canEdit && (
                <Button
                  onClick={onEditToggle}
                  variant={isEditing ? "secondary" : "default"}
                  className="treasure-glow"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`${stat.color} text-white rounded-lg p-3 mb-2`}>
                    <div className="text-2xl font-bold">{stat.value}</div>
                  </div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}