import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { siteSettings, socialLinks } from '@/lib/content'

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image 
                src="/images/logo.jpg" 
                alt="Shuckers Lacrosse" 
                width={40} 
                height={40} 
                className="rounded-full w-10 h-10"
              />
              <span className="font-[var(--font-display)] text-lg font-bold uppercase tracking-wide text-foreground">
                Shuckers Lacrosse
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Developing championship-level players through club coaching, competitive play, and a commitment to excellence.
            </p>
            <div className="flex gap-3">
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href={socialLinks.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href={socialLinks.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href={socialLinks.youtube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-lg text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/teams" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Our Teams
                </Link>
              </li>
              <li>
                <Link href="/tournaments" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tournaments
                </Link>
              </li>
              <li>
                <Link href="/scores" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Scores & Schedules
                </Link>
              </li>
              <li>
                <Link href="/camps" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Camps & Clinics
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Program History
                </Link>
              </li>
              <li>
                <Link href="/tryouts" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tryout Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Teams */}
          <div>
            <h3 className="font-[var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Teams
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/teams/2030-gold" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  2030 Gold
                </Link>
              </li>
              <li>
                <Link href="/teams/2030-navy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  2030 Navy
                </Link>
              </li>
              <li>
                <Link href="/teams/2032" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  2032
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-[var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  {siteSettings.contactInfo.addressLines[0]}<br />
                  {siteSettings.contactInfo.addressLines[1]}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href={`tel:${siteSettings.contactInfo.phone.replace(/\D/g, '')}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {siteSettings.contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href={`mailto:${siteSettings.contactInfo.email}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {siteSettings.contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Shuckers Lacrosse. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
