import Link from 'next/link'
import { ArrowRight, Users, Trophy, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getTeams } from '@/lib/data'

export const metadata = {
  title: 'Our Teams | Shuckers Lacrosse',
  description: 'Meet our Shuckers Lacrosse teams competing at the highest level across multiple age groups.',
}

export default async function TeamsPage() {
  const teams = await getTeams()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              3 Club Teams
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-6">
              Our Teams
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              From developing talent to championship contenders, our teams compete at the highest 
              level while building the skills needed for collegiate success.
            </p>
          </div>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teams.map((team) => (
              <Card key={team.id} className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
                <div className="grid md:grid-cols-2">
                  {/* Team Visual */}
                  <div className="aspect-square md:aspect-auto relative bg-muted overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="font-[var(--font-oswald)] text-[10rem] font-bold text-primary/20 group-hover:text-primary/30 transition-colors leading-none">
                        {team.ageGroup.slice(-2)}
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground font-[var(--font-oswald)] text-lg px-3 py-1">
                        {team.record}
                      </Badge>
                    </div>
                  </div>

                  {/* Team Info */}
                  <CardContent className="p-6 flex flex-col justify-between">
                    <div>
                      <h2 className="font-[var(--font-oswald)] text-3xl font-bold text-foreground mb-2">
                        {team.name}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4">
                        Class of {team.ageGroup}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {team.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Users className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Head Coach</p>
                            <p className="text-sm font-medium text-foreground">{team.headCoach}</p>
                          </div>
                        </div>
                        {team.assistantCoaches && team.assistantCoaches.length > 0 && (
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                              <Users className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">
                                {team.assistantCoaches.length > 1 ? 'Assistant Coaches' : 'Assistant Coach'}
                              </p>
                              <p className="text-sm font-medium text-foreground">{team.assistantCoaches.join(', ')}</p>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                            <Trophy className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Roster Size</p>
                            <p className="text-sm font-medium text-foreground">{team.players.length} players</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button asChild className="w-full font-[var(--font-oswald)] uppercase tracking-wider group">
                      <Link href={`/teams/${team.id}`}>
                        View Team <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
            Want to Join a Team?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Register for our upcoming tryouts to showcase your skills and earn your spot on a Shuckers team.
          </p>
          <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
            <Link href="/tryouts">
              Register for Tryouts <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
