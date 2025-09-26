import { NextRequest, NextResponse } from 'next/server'

// Mock social media scraping function
// In a real implementation, you would use proper APIs or scraping libraries
async function scrapeSocialData() {
  // Simulated data that would come from Reddit API and Twitter API
  const mockData = [
    {
      id: Math.random().toString(36).substr(2, 9),
      text: '🏴‍☠️ This mapping app is insane! Finally found a good alternative to Google Maps that actually works for local businesses.',
      platform: 'reddit',
      author: 'u/LocalExplorer',
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      score: Math.floor(Math.random() * 1000) + 50,
      comments: Math.floor(Math.random() * 100) + 5,
      subreddit: 'r/webdev'
    },
    {
      id: Math.random().toString(36).substr(2, 9),
      text: 'Just tried this new map app and WOW! The AI search actually understands what I need. Found the perfect coffee shop in seconds! ☕🗺️',
      platform: 'twitter',
      author: '@CoffeeHunter',
      timestamp: new Date(Date.now() - Math.random() * 7200000).toISOString(),
      score: Math.floor(Math.random() * 500) + 20,
      comments: Math.floor(Math.random() * 50) + 2
    },
    {
      id: Math.random().toString(36).substr(2, 9),
      text: 'Been using this for navigation all week. The route planning is actually better than most paid apps. Open source wins again! 🎉',
      platform: 'reddit',
      author: 'u/OpenSourceFan',
      timestamp: new Date(Date.now() - Math.random() * 10800000).toISOString(),
      score: Math.floor(Math.random() * 800) + 100,
      comments: Math.floor(Math.random() * 80) + 10,
      subreddit: 'r/opensource'
    },
    {
      id: Math.random().toString(36).substr(2, 9),
      text: 'The location detection on this app is spot on. Found gas stations near me in 2 seconds flat. Developer did an amazing job! ⛽',
      platform: 'twitter',
      author: '@TechReviewer',
      timestamp: new Date(Date.now() - Math.random() * 14400000).toISOString(),
      score: Math.floor(Math.random() * 300) + 30,
      comments: Math.floor(Math.random() * 25) + 5
    },
    {
      id: Math.random().toString(36).substr(2, 9),
      text: 'This is how you build a proper mapping application! Clean interface, fast search, no API fees. Take notes, big tech! 📱✨',
      platform: 'reddit',
      author: 'u/TechCritic',
      timestamp: new Date(Date.now() - Math.random() * 18000000).toISOString(),
      score: Math.floor(Math.random() * 1200) + 200,
      comments: Math.floor(Math.random() * 150) + 25,
      subreddit: 'r/programming'
    }
  ]

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  return mockData
}

export async function GET(request: NextRequest) {
  try {
    console.log('🤖 Agent Zoro: Starting social media scraping...')
    
    const socialData = await scrapeSocialData()
    
    // Sort by timestamp (newest first)
    const sortedData = socialData.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )

    // Format timestamps to be more readable
    const formattedData = sortedData.map(post => ({
      ...post,
      timestamp: formatRelativeTime(new Date(post.timestamp))
    }))

    console.log(`🤖 Agent Zoro: Scraped ${formattedData.length} posts successfully`)

    return NextResponse.json({
      success: true,
      data: formattedData,
      scrapedAt: new Date().toISOString(),
      totalPosts: formattedData.length
    })

  } catch (error) {
    console.error('🤖 Agent Zoro: Scraping failed:', error)
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to scrape social media data',
        data: []
      },
      { status: 500 }
    )
  }
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

  if (diffInMinutes < 1) return 'Just now'
  if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`
  
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) return `${diffInHours} hours ago`
  
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) return `${diffInDays} days ago`
  
  return date.toLocaleDateString()
}