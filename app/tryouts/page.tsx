'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, Clock, MapPin, CheckCircle, ArrowRight, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { tryoutSettings } from '@/lib/content'
import type { TryoutRegistrationInput } from '@/lib/validation/tryout'

export default function TryoutsPage() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formData, setFormData] = useState<TryoutRegistrationInput>({
    playerFirstName: '',
    playerLastName: '',
    birthDate: '',
    graduationYear: '',
    position: '',
    currentSchool: '',
    priorClubTeam: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    emergencyContact: '',
    emergencyPhone: '',
    tryoutDate: '',
    experience: '',
    additionalInfo: '',
    agreeToTerms: false,
    agreeToPhotos: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/tryouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error ?? 'Unable to submit your registration right now.')
      }

      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to submit your registration right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <section className="relative pt-32 pb-20 min-h-[80vh] flex items-center">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-[var(--font-oswald)] text-4xl md:text-5xl font-bold uppercase tracking-tight text-foreground mb-6">
              Registration Complete!
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Thank you for registering {formData.playerFirstName} for Shuckers Lacrosse tryouts.
              Our staff has received the submission for {formData.parentEmail} and will follow up with next steps.
            </p>
            <div className="bg-card border border-border rounded-xl p-6 text-left mb-8">
              <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-4">
                What to Bring:
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Full lacrosse equipment (stick, helmet, gloves, pads)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Cleats and athletic wear</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Water bottle</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Signed waiver (sent via email)</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="outline" className="font-[var(--font-oswald)] uppercase tracking-wider">
                <Link href="/">Return Home</Link>
              </Button>
              <Button asChild className="font-[var(--font-oswald)] uppercase tracking-wider">
                <Link href="/teams">View Teams</Link>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              {tryoutSettings.heroBadge}
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-6">
              Tryout Registration
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Take the first step toward joining Shuckers Lacrosse. Register below to secure 
              your spot at our upcoming tryouts.
            </p>
          </div>
        </div>
      </section>

      {/* Tryout Dates */}
      <section className="py-12 bg-secondary/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
            Tryout Dates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tryoutSettings.tryoutDates.map((tryout) => (
              <Card key={tryout.id} className="bg-card border-border">
                <CardContent className="p-5">
                  <Badge className="mb-3 bg-primary text-primary-foreground">
                    {tryout.ageGroup}
                  </Badge>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-foreground font-medium">{tryout.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{tryout.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{tryout.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <CardTitle className="font-[var(--font-oswald)] text-2xl uppercase tracking-wide">
                Player Registration
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {submitError ? (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {submitError}
                  </div>
                ) : null}

                {/* Player Information */}
                <div>
                  <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-4 uppercase tracking-wide">
                    Player Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="playerFirstName">First Name *</Label>
                      <Input
                        id="playerFirstName"
                        required
                        value={formData.playerFirstName}
                        onChange={(e) => handleInputChange('playerFirstName', e.target.value)}
                        placeholder="Enter first name"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="playerLastName">Last Name *</Label>
                      <Input
                        id="playerLastName"
                        required
                        value={formData.playerLastName}
                        onChange={(e) => handleInputChange('playerLastName', e.target.value)}
                        placeholder="Enter last name"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="birthDate">Date of Birth *</Label>
                      <Input
                        id="birthDate"
                        type="date"
                        required
                        value={formData.birthDate}
                        onChange={(e) => handleInputChange('birthDate', e.target.value)}
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="graduationYear">Graduation Year *</Label>
                      <Select 
                        value={formData.graduationYear}
                        onValueChange={(value) => handleInputChange('graduationYear', value)}
                      >
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          {tryoutSettings.graduationYears.map((year) => (
                            <SelectItem key={year} value={year}>{year}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position">Primary Position *</Label>
                      <Select 
                        value={formData.position}
                        onValueChange={(value) => handleInputChange('position', value)}
                      >
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Select position" />
                        </SelectTrigger>
                        <SelectContent>
                          {tryoutSettings.positions.map((pos) => (
                            <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currentSchool">Current School *</Label>
                      <Input
                        id="currentSchool"
                        required
                        value={formData.currentSchool}
                        onChange={(e) => handleInputChange('currentSchool', e.target.value)}
                        placeholder="Enter school name"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="priorClubTeam">Prior Club Team (if any)</Label>
                      <Input
                        id="priorClubTeam"
                        value={formData.priorClubTeam}
                        onChange={(e) => handleInputChange('priorClubTeam', e.target.value)}
                        placeholder="Enter previous club team name"
                        className="bg-input border-border"
                      />
                    </div>
                  </div>
                </div>

                {/* Parent/Guardian Information */}
                <div>
                  <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-4 uppercase tracking-wide">
                    Parent/Guardian Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                      <Input
                        id="parentName"
                        required
                        value={formData.parentName}
                        onChange={(e) => handleInputChange('parentName', e.target.value)}
                        placeholder="Enter full name"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentEmail">Email Address *</Label>
                      <Input
                        id="parentEmail"
                        type="email"
                        required
                        value={formData.parentEmail}
                        onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                        placeholder="Enter email address"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentPhone">Phone Number *</Label>
                      <Input
                        id="parentPhone"
                        type="tel"
                        required
                        value={formData.parentPhone}
                        onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                        placeholder="(555) 123-4567"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tryoutDate">Preferred Tryout Date *</Label>
                      <Select 
                        value={formData.tryoutDate}
                        onValueChange={(value) => handleInputChange('tryoutDate', value)}
                      >
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Select date" />
                        </SelectTrigger>
                        <SelectContent>
                          {tryoutSettings.tryoutDates.map((date) => (
                            <SelectItem key={date.id} value={date.id}>
                              {date.date} ({date.ageGroup})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div>
                  <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-4 uppercase tracking-wide">
                    Emergency Contact
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                      <Input
                        id="emergencyContact"
                        required
                        value={formData.emergencyContact}
                        onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                        placeholder="Enter full name"
                        className="bg-input border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
                      <Input
                        id="emergencyPhone"
                        type="tel"
                        required
                        value={formData.emergencyPhone}
                        onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                        placeholder="(555) 123-4567"
                        className="bg-input border-border"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h3 className="font-[var(--font-oswald)] text-lg font-semibold text-foreground mb-4 uppercase tracking-wide">
                    Additional Information
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="experience">Lacrosse Experience</Label>
                      <Textarea
                        id="experience"
                        value={formData.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        placeholder="Describe your lacrosse experience, including years played, teams, and any achievements..."
                        className="bg-input border-border min-h-[100px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Additional Notes</Label>
                      <Textarea
                        id="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                        placeholder="Any injuries, medical conditions, or other information we should know..."
                        className="bg-input border-border min-h-[100px]"
                      />
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked as boolean)}
                      required
                    />
                    <Label htmlFor="agreeToTerms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I agree to the Shuckers Lacrosse terms and conditions, including the assumption of risk 
                      and waiver of liability. I understand that participation in lacrosse involves inherent risks. *
                    </Label>
                  </div>
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="agreeToPhotos"
                      checked={formData.agreeToPhotos}
                      onCheckedChange={(checked) => handleInputChange('agreeToPhotos', checked as boolean)}
                    />
                    <Label htmlFor="agreeToPhotos" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I consent to Shuckers Club Teams photographing and recording my child for promotional 
                      materials, website, and social media.
                    </Label>
                  </div>
                </div>

                {/* Info Box */}
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
                  <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Registration Fee: {tryoutSettings.registrationFee}</p>
                    <p>Payment will be collected at check-in on the day of tryouts. Please bring cash or check payable to &quot;Shuckers Club Teams&quot;.</p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full font-[var(--font-oswald)] uppercase tracking-wider text-lg py-6"
                  disabled={!formData.agreeToTerms || isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Complete Registration'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
