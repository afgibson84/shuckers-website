import Link from 'next/link'
import { ArrowRight, Calendar, Clock, MapPin, Users, DollarSign, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getCamps, getClinics } from '@/lib/data'

export const metadata = {
  title: 'Camps & Clinics | Shuckers Lacrosse',
  description: 'Develop your skills with Shuckers Lacrosse camps and clinics. Expert coaching for all skill levels.',
}

export default async function CampsPage() {
  const [camps, clinics] = await Promise.all([getCamps(), getClinics()])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              Summer 2026
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-6">
              Camps & Clinics
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Elevate your game with our intensive camps and specialized clinics. 
              Learn from college coaches and professional players in a competitive, supportive environment.
            </p>
          </div>
        </div>
      </section>

      {/* Summer Camps Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground">
              Summer Camps
            </h2>
            <Badge className="bg-primary text-primary-foreground">
              Registration Open
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {camps.map((camp) => (
              <Card key={camp.id} className="bg-card border-border hover:border-primary/50 transition-all overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-primary/50" />
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="font-[var(--font-oswald)] text-2xl text-foreground mb-2">
                        {camp.name}
                      </CardTitle>
                      <Badge variant="outline" className="text-muted-foreground">
                        {camp.ageGroups}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="font-[var(--font-oswald)] text-2xl font-bold text-primary">
                        {camp.price}
                      </div>
                      {camp.spotsRemaining < 15 && (
                        <Badge variant="destructive" className="mt-1">
                          {camp.spotsRemaining} spots left
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{camp.dates}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{camp.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm col-span-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{camp.location}</span>
                    </div>
                  </div>

                  <Button className="w-full font-[var(--font-oswald)] uppercase tracking-wider mt-4">
                    Register Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Clinics Section */}
      <section className="py-16 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-10">
            Specialized Clinics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinics.map((clinic) => (
              <Card key={clinic.id} className="bg-card border-border hover:border-primary/50 transition-all">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-sm text-primary font-medium mb-1">
                    <Calendar className="h-4 w-4" />
                    {clinic.date}
                  </div>
                  <CardTitle className="font-[var(--font-oswald)] text-xl text-foreground">
                    {clinic.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm">
                    {clinic.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Time
                      </span>
                      <span className="text-foreground">{clinic.time}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Users className="h-4 w-4" /> Ages
                      </span>
                      <span className="text-foreground">{clinic.ageGroups}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> Location
                      </span>
                      <span className="text-foreground">{clinic.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <DollarSign className="h-4 w-4" /> Price
                      </span>
                      <span className="font-semibold text-primary">{clinic.price}</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full font-[var(--font-oswald)] uppercase tracking-wider mt-2">
                    Register
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
              What to Expect
            </h2>
            <p className="text-lg text-muted-foreground">
              Our camps and clinics are designed to provide intensive, high-quality training 
              that helps players of all skill levels improve their game.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-border text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-2">
                  Expert Coaching
                </h3>
                <p className="text-sm text-muted-foreground">
                  Learn from college coaches and former professional players
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-[var(--font-oswald)] text-2xl font-bold text-primary">8:1</span>
                </div>
                <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-2">
                  Small Groups
                </h3>
                <p className="text-sm text-muted-foreground">
                  Low player-to-coach ratio for personalized instruction
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-2">
                  Video Analysis
                </h3>
                <p className="text-sm text-muted-foreground">
                  Review film to identify areas for improvement
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-2">
                  Premier Facilities
                </h3>
                <p className="text-sm text-muted-foreground">
                  Train at top-tier athletic facilities and fields
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-6">
            Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us to learn more about our camps and clinics, or to discuss group registration options.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <a href="mailto:camps@shuckerslacrosse.com">
                Contact Us <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/tryouts">View Tryout Info</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
