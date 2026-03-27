import Link from 'next/link'
import { ArrowRight, Calendar, MapPin, Trophy, Users, Star, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getHomePageData } from '@/lib/data'

export default async function HomePage() {
  const { news, events, teams, tournaments, siteSettings } = await getHomePageData()
  const upcomingEvents = events.slice(0, 4)
  const latestNews = news.slice(0, 3)
  const upcomingTournaments = tournaments.filter(t => t.status === 'upcoming').slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.03)_0%,transparent_40%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary px-4 py-1.5">
              {siteSettings.homeHeroBadge}
            </Badge>
            
            <h1 className="font-[var(--font-oswald)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-foreground mb-6">
              <span className="block text-primary">Be Bold</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed">
              Shuckers Lacrosse is the premier youth lacrosse program dedicated to developing 
              championship-level players through expert coaching and competitive play.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider px-8">
                <Link href="/tryouts">
                  Register for Tryouts <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider px-8">
                <Link href="/teams">View Our Teams</Link>
              </Button>
            </div>
          </div>

          {siteSettings.homeStats.length > 0 ? (
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
              {siteSettings.homeStats.map((stat) => (
                <div key={stat.label} className="text-center p-6 rounded-xl bg-card border border-border">
                  <div className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Featured Teams Section */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground">
              Our Teams
            </h2>
            <Link 
              href="/teams" 
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team) => (
              <Link key={team.id} href={`/teams/${team.id}`}>
                <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="font-[var(--font-oswald)] text-8xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                        {team.ageGroup}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <Badge className="bg-primary text-primary-foreground mb-2">
                        {team.record}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-[var(--font-oswald)] text-xl font-semibold text-foreground mb-1">
                      {team.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Coach {team.headCoach}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground">
              {siteSettings.seasonLabel} Tournaments
            </h2>
            <Link 
              href="/tournaments" 
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Full Schedule <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingTournaments.map((tournament) => (
              <Card key={tournament.id} className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
                <div className="aspect-video relative bg-muted">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-background/80 backdrop-blur-sm border-primary/50 text-primary">
                      {tournament.status === 'upcoming' ? 'Upcoming' : tournament.status}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Trophy className="h-16 w-16 text-primary/30" />
                  </div>
                </div>
                <CardContent className="p-5">
                  <p className="text-sm text-primary font-medium mb-1">{tournament.dates}</p>
                  <h3 className="font-[var(--font-oswald)] text-xl font-semibold text-foreground mb-2">
                    {tournament.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4" />
                    {tournament.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {tournament.teams.length} teams competing
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events Grid */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* News Feed */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-foreground">
                  Latest News
                </h2>
                <Link 
                  href="/news" 
                  className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  All News <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-6">
                {latestNews.map((item, index) => (
                  <Card key={item.id} className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        <div className="hidden sm:flex shrink-0 w-20 h-20 rounded-lg bg-muted items-center justify-center">
                          <span className="font-[var(--font-oswald)] text-3xl font-bold text-primary/40">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {item.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(item.date).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                          <h3 className="font-[var(--font-oswald)] text-xl font-semibold text-foreground mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.excerpt}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-foreground">
                  Upcoming
                </h2>
              </div>

              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="bg-card border-border hover:border-primary/50 transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                          <span className="font-[var(--font-oswald)] text-lg font-bold text-primary leading-none">
                            {new Date(event.date).getDate()}
                          </span>
                          <span className="text-[10px] uppercase text-primary/70">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <Badge 
                            variant="outline" 
                            className={`text-[10px] mb-1.5 ${
                              event.type === 'tournament' ? 'border-primary/50 text-primary' :
                              event.type === 'tryout' ? 'border-primary text-primary bg-primary/10' :
                              event.type === 'camp' ? 'border-primary/70 text-primary/90' :
                              'border-muted-foreground/50 text-muted-foreground'
                            }`}
                          >
                            {event.type}
                          </Badge>
                          <h4 className="font-medium text-foreground text-sm truncate">
                            {event.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {event.time} • {event.location}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button asChild variant="outline" className="w-full mt-6">
                <Link href="/scores">View Full Schedule</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
        
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold uppercase tracking-tight text-foreground mb-6">
            Ready to Join the Shuckers?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Take the first step toward becoming a championship player. Register for our upcoming 
            tryouts and discover what Shuckers Lacrosse can offer you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider px-8">
              <Link href="/tryouts">
                Register for Tryouts <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider px-8">
              <Link href="/camps">View Camps & Clinics</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
