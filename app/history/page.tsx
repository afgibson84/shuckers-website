import Link from 'next/link'
import { ArrowRight, Trophy, Users, Star, GraduationCap, Award, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getProgramHistory } from '@/lib/data'

export const metadata = {
  title: 'Program History | Shuckers Lacrosse',
  description: 'Learn about the history and achievements of Shuckers Lacrosse since our founding.',
}

export default async function HistoryPage() {
  const programHistory = await getProgramHistory()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.03)_0%,transparent_40%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary">
              Est. {programHistory.founded}
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-foreground mb-6">
              Our History
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              From humble beginnings to becoming one of the premier lacrosse programs in the region, 
              Shuckers Lacrosse has built a legacy of excellence, developing champions on and off the field.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <div className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold text-primary mb-2">
                {programHistory.championships}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Championships</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold text-primary mb-2">
                {programHistory.collegeCommitments}+
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">D1 Commits</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <div className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold text-primary mb-2">
                {programHistory.allAmericans}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">All-Americans</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold text-primary mb-2">
                {new Date().getFullYear() - programHistory.founded}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Years Strong</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Shuckers Lacrosse was founded with a singular vision: to develop not just exceptional 
                lacrosse players, but exceptional young people. We believe that the lessons learned on 
                the lacrosse field—teamwork, perseverance, discipline, and sportsmanship—translate directly 
                into success in life.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our coaching staff, composed of former collegiate and professional players, brings decades 
                of experience to help each athlete reach their full potential while preparing them for 
                the next level of competition.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Excellence</h4>
                    <p className="text-sm text-muted-foreground">Pursuing the highest standards in everything we do</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Teamwork</h4>
                    <p className="text-sm text-muted-foreground">Building bonds that last beyond the game</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Integrity</h4>
                    <p className="text-sm text-muted-foreground">Doing the right thing, on and off the field</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Development</h4>
                    <p className="text-sm text-muted-foreground">Continuous growth as players and people</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-card border border-border overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-[var(--font-oswald)] text-8xl md:text-9xl font-bold text-primary/20">
                      {programHistory.founded}
                    </div>
                    <p className="text-muted-foreground uppercase tracking-wider mt-2">Year Founded</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-12 text-center">
            Program Milestones
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            <div className="space-y-12">
              {programHistory.milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary md:-translate-x-1.5 z-10" />
                  
                  {/* Content */}
                  <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <Card className="inline-block bg-card border-border">
                      <CardContent className="p-6">
                        <div className="font-[var(--font-oswald)] text-2xl font-bold text-primary mb-2">
                          {milestone.year}
                        </div>
                        <p className="text-foreground">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
            Be Part of Our Story
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join Shuckers Lacrosse and become part of our growing legacy. Whether you are a 
            beginner or an experienced player, we have a place for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/tryouts">
                Register for Tryouts <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/teams">Meet Our Teams</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
