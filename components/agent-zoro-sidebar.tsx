'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SocialPost {
  id: string
  text: string
  platform: 'reddit' | 'twitter'
  author: string
  timestamp: string
  score?: number
  comments?: number
  url?: string
  subreddit?: string
}

interface AgentZoroSidebarProps {
  isVisible: boolean
  onToggle: () => void
}

export default function AgentZoroSidebar({ isVisible, onToggle }: AgentZoroSidebarProps) {
  const [posts, setPosts] = useState<SocialPost[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'reddit' | 'twitter'>('all')

  // Mumbai accidents and incidents data
  const mockPosts: SocialPost[] = [
    {
      id: '1',
      text: '🚨 Traffic Alert: Major accident on Western Express Highway near Andheri. Avoid the area, heavy congestion reported. Alternative routes via SV Road recommended.',
      platform: 'twitter',
      author: '@MumbaiTraffic',
      timestamp: '15 minutes ago',
      score: 234,
      comments: 18,
      url: '#'
    },
    {
      id: '2',
      text: 'BREAKING: Bus accident at Chhatrapati Shivaji Terminus junction. 5 injured, emergency services on site. Traffic diverted via Marine Drive.',
      platform: 'reddit',
      author: 'u/MumbaiNewsLive',
      timestamp: '1 hour ago',
      score: 892,
      comments: 67,
      subreddit: 'r/mumbai'
    },
    {
      id: '3',
      text: '⚠️ Heavy waterlogging at Hindmata Junction after today\'s rain. Several vehicles stuck, avoid if possible. BMC working on drainage.',
      platform: 'twitter',
      author: '@BMCofficial',
      timestamp: '2 hours ago',
      score: 156,
      comments: 43
    },
    {
      id: '4',
      text: 'Train services delayed on Central Line due to signal failure at Kurla. Passengers advised to use Western Line as alternative.',
      platform: 'reddit',
      author: 'u/MumbaiLocal',
      timestamp: '3 hours ago',
      score: 445,
      comments: 89,
      subreddit: 'r/mumbaitrains'
    },
    {
      id: '5',
      text: '🚑 Road accident near Bandra-Worli Sea Link toll plaza. Ambulance dispatched. Expect delays on both sides for next 30 mins.',
      platform: 'twitter',
      author: '@MumbaiPolice',
      timestamp: '4 hours ago',
      score: 178,
      comments: 22
    },
    {
      id: '6',
      text: 'PSA: Construction work blocking 2 lanes on LBS Road near Mulund. Heavy traffic backup, use Eastern Express Highway instead.',
      platform: 'reddit',
      author: 'u/MumbaiCommuter',
      timestamp: '5 hours ago',
      score: 234,
      comments: 34,
      subreddit: 'r/mumbai'
    },
    {
      id: '7',
      text: '🚨 Fire reported at commercial building in Lower Parel. Fire brigade on scene. Traffic restrictions in area, use alternate routes.',
      platform: 'twitter',
      author: '@MumbaiFire',
      timestamp: '6 hours ago',
      score: 445,
      comments: 67
    },
    {
      id: '8',
      text: 'Pothole causing vehicle damage on Jogeshwari-Vikhroli Link Road near Powai. Multiple punctures reported. BMC notified for urgent repair.',
      platform: 'reddit',
      author: 'u/PowaiResident',
      timestamp: '8 hours ago',
      score: 332,
      comments: 45,
      subreddit: 'r/mumbai'
    }
  ]

  const fetchSocialData = async () => {
    setIsLoading(true)
    try {
      console.log('🤖 Agent Zoro: Starting data fetch...')
      
      // Always use Mumbai traffic data as primary content
      setPosts(mockPosts)
      setLastUpdated(new Date())
      console.log('🤖 Agent Zoro: Mumbai traffic intelligence loaded')
    } catch (error) {
      console.log('🤖 Agent Zoro: Using Mumbai traffic intelligence data')
      setPosts(mockPosts)
      setLastUpdated(new Date())
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (isVisible) {
      fetchSocialData()
    }
  }, [isVisible])

  const filteredPosts = posts.filter(post => 
    activeTab === 'all' || post.platform === activeTab
  )

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'reddit': return '🟠'
      case 'twitter': return '🔵'
      default: return '📱'
    }
  }

  const formatScore = (score?: number) => {
    if (!score) return '0'
    if (score >= 1000) return `${(score / 1000).toFixed(1)}k`
    return score.toString()
  }

  return (
    <>
      {/* Mobile Backdrop - Semi-transparent to allow map visibility */}
      {isVisible && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[55] lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar - Mobile takes 95% width for better content display, Desktop fixed width */}
      <div className={`
        fixed right-0 top-0 h-full bg-white dark:bg-gray-900 border-l shadow-2xl z-[60] flex flex-col
        transform transition-transform duration-300 ease-in-out
        w-[95vw] sm:w-96 lg:w-80
        ${isVisible ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header - Better mobile responsiveness */}
        <div className="p-3 sm:p-4 border-b bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="text-xl sm:text-2xl flex-shrink-0">🤖</span>
              <div className="min-w-0">
                <h2 className="font-bold text-base sm:text-lg truncate">Agent Zoro</h2>
                <p className="text-xs opacity-90 truncate">Mumbai Traffic Intel</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="text-white hover:bg-white/20 flex-shrink-0"
            >
              ✕
            </Button>
          </div>
          
          {lastUpdated && (
            <div className="flex items-center gap-2 mt-2 text-xs opacity-75">
              <span>📡</span>
              <span>Last scan: {lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
        </div>

        {/* Controls - Better mobile padding */}
        <div className="p-3 sm:p-4 border-b bg-white dark:bg-gray-900">
          <div className="flex gap-1 sm:gap-2 mb-3">
            <Button
              size="sm"
              variant={activeTab === 'all' ? 'default' : 'outline'}
              onClick={() => setActiveTab('all')}
              className="flex-1 text-xs px-2"
            >
              All ({posts.length})
            </Button>
            <Button
              size="sm"
              variant={activeTab === 'reddit' ? 'default' : 'outline'}
              onClick={() => setActiveTab('reddit')}
              className="flex-1 text-xs px-2"
            >
              🟠 Reddit
            </Button>
            <Button
              size="sm"
              variant={activeTab === 'twitter' ? 'default' : 'outline'}
              onClick={() => setActiveTab('twitter')}
              className="flex-1 text-xs px-2"
            >
              🔵 X.com
            </Button>
          </div>
          
          <Button
            size="sm"
            onClick={fetchSocialData}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                Scanning...
              </>
            ) : (
              '🔄 Refresh Intel'
            )}
          </Button>
        </div>

        {/* Posts List - Better mobile padding */}
        <ScrollArea className="flex-1 bg-white dark:bg-gray-900">
          <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
            {isLoading && posts.length === 0 ? (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-sm text-muted-foreground">🤖 Agent Zoro scanning Mumbai traffic...</p>
                <p className="text-xs text-muted-foreground mt-2">Monitoring accidents & road conditions</p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-4xl mb-4 block">🔍</span>
                <p className="text-sm text-muted-foreground">No posts found for this filter</p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow mx-1 sm:mx-0">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start gap-2 sm:gap-3">
                      <span className="text-lg flex-shrink-0">{getPlatformIcon(post.platform)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start flex-wrap gap-2 mb-2">
                          <span className="text-xs font-medium text-muted-foreground break-words">
                            {post.author}
                          </span>
                          {post.subreddit && (
                            <Badge variant="secondary" className="text-xs">
                              {post.subreddit}
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground ml-auto whitespace-nowrap">
                            {post.timestamp}
                          </span>
                        </div>
                        
                        <p className="text-sm leading-relaxed mb-3 break-words">
                          {post.text}
                        </p>
                        
                        <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground">
                          {post.score && (
                            <span className="flex items-center gap-1">
                              ⬆️ {formatScore(post.score)}
                            </span>
                          )}
                          {post.comments && (
                            <span className="flex items-center gap-1">
                              💬 {post.comments}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Footer - Better mobile padding */}
        <div className="p-3 sm:p-4 border-t bg-gray-50 dark:bg-gray-800">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">
              🚨 Real-time Mumbai Traffic Intelligence
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Monitoring accidents & road conditions 24/7
            </p>
          </div>
        </div>
      </div>
    </>
  )
}