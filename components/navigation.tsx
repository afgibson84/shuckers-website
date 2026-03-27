'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { teams } from '@/lib/content'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/images/logo.jpg" 
              alt="Shuckers Lacrosse" 
              width={48} 
              height={48} 
              className="rounded-full w-12 h-12"
            />
            <span className="font-[var(--font-display)] text-xl font-bold uppercase tracking-wide text-foreground">
              Shuckers Lacrosse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link href="/" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  Teams <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                {teams.map((team) => (
                  <DropdownMenuItem key={team.id} asChild>
                    <Link href={`/teams/${team.id}`}>{team.name}</Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem asChild>
                  <Link href="/teams" className="font-medium">View All Teams</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/tournaments" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              Tournaments
            </Link>
            <Link href="/scores" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              Scores
            </Link>
            <Link href="/camps" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              Camps & Clinics
            </Link>
            <Link href="/history" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              History
            </Link>
            <Link href="/tryouts" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              Tryouts
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/tryouts">Register Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Link 
                href="/" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/teams" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Teams
              </Link>
              <Link 
                href="/tournaments" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tournaments
              </Link>
              <Link 
                href="/scores" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Scores
              </Link>
              <Link 
                href="/camps" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Camps & Clinics
              </Link>
              <Link 
                href="/history" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                History
              </Link>
              <Link 
                href="/tryouts" 
                className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tryouts
              </Link>
              <div className="pt-2">
                <Button asChild className="w-full font-[var(--font-oswald)] uppercase tracking-wider">
                  <Link href="/tryouts" onClick={() => setMobileMenuOpen(false)}>Register Now</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
