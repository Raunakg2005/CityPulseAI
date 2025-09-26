import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Compass, Map, MessageCircle, Users, Anchor, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Anchor className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              CityPulse
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="treasure-glow">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent font-[var(--font-lucky)]">
            Navigate Mumbai
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-foreground font-[var(--font-lucky)]">
            Like a Straw Hat Pirate
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Your AI-powered urban navigator with the spirit of adventure. Get real-time city guidance from your favorite
            Straw Hat crew members.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8 py-6 treasure-glow">
                <Compass className="mr-2 h-5 w-5" />
                Start Your Adventure
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                <Map className="mr-2 h-5 w-5" />
                Explore Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[var(--font-lucky)]">Meet Your Crew</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each AI agent brings unique skills to guide your Mumbai adventure
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/50">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                <Compass className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-xl">Luffy - The Captain</CardTitle>
              <CardDescription>
                Your adventure orchestrator who understands your goals and coordinates the crew
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <Map className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Nami - The Navigator</CardTitle>
              <CardDescription>
                Charts optimal routes with scenic views and hidden gems throughout Mumbai
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-destructive/50">
            <CardHeader>
              <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-destructive/30 transition-colors">
                <Users className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="text-xl">Sanji - The Chef</CardTitle>
              <CardDescription>Discovers the ultimate culinary experiences and quality dining spots</CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-chart-4/50">
            <CardHeader>
              <div className="w-12 h-12 bg-chart-4/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-chart-4/30 transition-colors">
                <MessageCircle className="h-6 w-6 text-chart-4" />
              </div>
              <CardTitle className="text-xl">Robin - The Archaeologist</CardTitle>
              <CardDescription>Uncovers Mumbai's rich history, culture, and fascinating hidden stories</CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-chart-5/50">
            <CardHeader>
              <div className="w-12 h-12 bg-chart-5/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-chart-5/30 transition-colors">
                <Zap className="h-6 w-6 text-chart-5" />
              </div>
              <CardTitle className="text-xl">Franky - The Shipwright</CardTitle>
              <CardDescription>Masters Mumbai's complex public transportation systems with precision</CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/50">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                <Compass className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-xl">Usopp - The Sniper</CardTitle>
              <CardDescription>Finds unique, offbeat events and trending local experiences you'll love</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto text-center p-12 bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10 border-2 border-accent/20">
          <CardHeader>
            <CardTitle className="text-4xl md:text-5xl font-bold mb-4 font-[var(--font-lucky)]">
              Ready to Set Sail?
            </CardTitle>
            <CardDescription className="text-xl mb-8">
              Join thousands of adventurers exploring Mumbai with AI-powered guidance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-12 py-6 treasure-glow">
                <Anchor className="mr-2 h-5 w-5" />
                Begin Your Journey
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Anchor className="h-6 w-6 text-accent" />
              <span className="text-lg font-bold">CityPulse</span>
            </div>
            <p className="text-muted-foreground text-center md:text-right">
              Navigate your city with the spirit of adventure
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
