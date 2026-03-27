import Link from 'next/link'
import { MapPin, Calendar, Users, Trophy, CheckCircle, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getSiteSettings, getTeams, getTournaments } from '@/lib/data'

export const metadata = {
  title: 'Tournaments | Shuckers Lacrosse',
  description: 'View our tournament schedule and see where Shuckers Lacrosse teams are competing.',
}

export default async function TournamentsPage() {
  const [tournaments, teams, siteSettings] = await Promise.all([getTournaments(), getTeams(), getSiteSettings()])
  const upcomingTournaments = tournaments.filter((t) => t.status === 'upcoming')
  const completedTournaments = tournaments.filter((t) => t.status === 'completed')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              {siteSettings.seasonLabel}
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-6">
              Tournaments
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our teams compete in club tournaments across the country, facing top competition 
              and showcasing their skills to college coaches.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 bg-secondary/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="font-[var(--font-oswald)] text-3xl font-bold text-primary">{tournaments.length}</div>
              <div className="text-sm text-muted-foreground">Total Tournaments</div>
            </div>
            <div className="text-center">
              <div className="font-[var(--font-oswald)] text-3xl font-bold text-primary">{upcomingTournaments.length}</div>
              <div className="text-sm text-muted-foreground">Upcoming</div>
            </div>
            <div className="text-center">
              <div className="font-[var(--font-oswald)] text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">States Visited</div>
            </div>
            <div className="text-center">
              <div className="font-[var(--font-oswald)] text-3xl font-bold text-primary">12</div>
              <div className="text-sm text-muted-foreground">Championships Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <Clock className="h-6 w-6 text-primary" />
            <h2 className="font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-foreground">
              Upcoming Tournaments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTournaments.map((tournament) => {
              const participatingTeams = teams.filter((t) => tournament.teams.includes(t.id))
              
              return (
                <Card key={tournament.id} className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                  <div className="aspect-video relative bg-muted">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground">
                        Upcoming
                      </Badge>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Trophy className="h-20 w-20 text-primary/20 group-hover:text-primary/30 transition-colors" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
                      <Calendar className="h-4 w-4" />
                      {tournament.dates}
                    </div>
                    <h3 className="font-[var(--font-oswald)] text-2xl font-bold text-foreground mb-3">
                      {tournament.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4" />
                      {tournament.location}
                    </div>
                    
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                        Teams Competing
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {participatingTeams.map((team) => (
                          <Link key={team.id} href={`/teams/${team.id}`}>
                            <Badge variant="secondary" className="hover:bg-primary/20 transition-colors cursor-pointer">
                              {team.name}
                            </Badge>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Past Tournaments */}
      {completedTournaments.length > 0 && (
        <section className="py-16 bg-secondary/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10">
              <CheckCircle className="h-6 w-6 text-muted-foreground" />
              <h2 className="font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-tight text-foreground">
                Past Tournaments
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedTournaments.map((tournament) => {
                const participatingTeams = teams.filter((t) => tournament.teams.includes(t.id))
                
                return (
                  <Card key={tournament.id} className="bg-card border-border opacity-80">
                    <CardContent className="p-6">
                      <Badge variant="outline" className="mb-3 text-muted-foreground border-muted-foreground/30">
                        Completed
                      </Badge>
                      <h3 className="font-[var(--font-oswald)] text-xl font-bold text-foreground mb-2">
                        {tournament.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="h-4 w-4" />
                        {tournament.dates}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <MapPin className="h-4 w-4" />
                        {tournament.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {participatingTeams.length} teams participated
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
            Want to See Us Compete?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Check out our scores page for game results, or view individual team pages for detailed schedules.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/scores">
                View Scores <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/teams">View Teams</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
