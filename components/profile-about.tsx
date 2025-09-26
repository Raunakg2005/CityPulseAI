"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProfileAboutProps {
  bio: string
}

export function ProfileAbout({ bio }: ProfileAboutProps) {
  return (
    <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">About</CardTitle>
        <CardDescription className="text-blue-200">
          Explorer interests and achievements
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-white/90 leading-relaxed">{bio}</p>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Interests</h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-200 border-blue-500/30">
                City Exploration
              </Badge>
              <Badge variant="secondary" className="bg-green-500/20 text-green-200 border-green-500/30">
                Street Food
              </Badge>
              <Badge variant="secondary" className="bg-purple-500/20 text-purple-200 border-purple-500/30">
                Photography
              </Badge>
              <Badge variant="secondary" className="bg-orange-500/20 text-orange-200 border-orange-500/30">
                Local Culture
              </Badge>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Achievements</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-white/90">Explorer - Discovered 25+ locations</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-white/90">Navigator - Expert in Mumbai routes</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-white/90">Photographer - 50+ amazing shots</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}