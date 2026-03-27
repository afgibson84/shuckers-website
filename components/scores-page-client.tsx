'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Filter, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Game, Team } from '@/lib/content'

interface ScoresPageClientProps {
  games: Game[]
  seasonLabel: string
  teams: Team[]
}

export function ScoresPageClient({ games, seasonLabel, teams }: ScoresPageClientProps) {
  const [selectedTeam, setSelectedTeam] = useState<string>('all')
  const [selectedType, setSelectedType] = useState<string>('all')

  const filteredGames = games.filter((game) => {
    const teamMatch = selectedTeam === 'all' || game.teamId === selectedTeam
    const typeMatch = selectedType === 'all' || game.type === selectedType
    return teamMatch && typeMatch
  })

  const completedGames = filteredGames.filter((game) => game.homeScore !== undefined)
  const upcomingGames = filteredGames.filter((game) => game.homeScore === undefined)

  const getTeamName = (teamId: string) => {
    return teams.find((team) => team.id === teamId)?.name ?? teamId
  }

  return (
    <>
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              {seasonLabel}
            </Badge>
            <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-6">
              Scores & Schedules
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Stay up to date with all game results and upcoming matchups for every Shuckers team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-6 bg-secondary/50 border-y border-border sticky top-16 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span>Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                <SelectTrigger className="w-[180px] bg-card border-border">
                  <SelectValue placeholder="All Teams" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[180px] bg-card border-border">
                  <SelectValue placeholder="All Games" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  <SelectItem value="league">League Games</SelectItem>
                  <SelectItem value="tournament">Tournament Games</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
              <TabsTrigger value="upcoming" className="font-[var(--font-oswald)] uppercase tracking-wider">
                Upcoming ({upcomingGames.length})
              </TabsTrigger>
              <TabsTrigger value="results" className="font-[var(--font-oswald)] uppercase tracking-wider">
                Results ({completedGames.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {upcomingGames.length > 0 ? (
                <div className="space-y-4">
                  {upcomingGames.map((game) => (
                    <Card key={game.id} className="bg-card border-border hover:border-primary/50 transition-all">
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row md:items-center">
                          <div className="shrink-0 p-6 md:w-32 md:border-r border-border bg-secondary/30">
                            <div className="text-center">
                              <div className="font-[var(--font-oswald)] text-2xl font-bold text-primary">
                                {new Date(game.date).getDate()}
                              </div>
                              <div className="text-sm text-muted-foreground uppercase">
                                {new Date(game.date).toLocaleDateString('en-US', { month: 'short' })}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">{game.time}</div>
                            </div>
                          </div>

                          <div className="flex-1 p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline" className="text-xs">
                                    {game.isHome ? 'Home' : 'Away'}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    {game.type}
                                  </Badge>
                                  {game.tournamentName ? (
                                    <Badge className="bg-primary/20 text-primary text-xs">{game.tournamentName}</Badge>
                                  ) : null}
                                </div>
                                <div className="flex items-center gap-4">
                                  <Link href={`/teams/${game.teamId}`} className="hover:text-primary transition-colors">
                                    <span className="font-[var(--font-oswald)] text-xl font-bold text-foreground">
                                      {getTeamName(game.teamId)}
                                    </span>
                                  </Link>
                                  <span className="text-muted-foreground">vs</span>
                                  <span className="font-[var(--font-oswald)] text-xl font-bold text-foreground">
                                    {game.opponent}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                                  <MapPin className="h-4 w-4" />
                                  {game.location}
                                </div>
                              </div>
                              <Button asChild variant="outline" size="sm" className="shrink-0">
                                <Link href={`/teams/${game.teamId}`}>
                                  View Team <ChevronRight className="ml-1 h-4 w-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card border-border">
                  <CardContent className="p-12 text-center">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-[var(--font-oswald)] text-xl font-bold text-foreground mb-2">
                      No Upcoming Games
                    </h3>
                    <p className="text-muted-foreground">
                      {selectedTeam !== 'all' || selectedType !== 'all'
                        ? 'Try adjusting your filters to see more games.'
                        : 'Check back soon for new game schedules.'}
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="results">
              {completedGames.length > 0 ? (
                <div className="space-y-4">
                  {completedGames.map((game) => {
                    const ourScore = game.isHome ? game.homeScore : game.awayScore
                    const theirScore = game.isHome ? game.awayScore : game.homeScore
                    const isWin = (ourScore ?? 0) > (theirScore ?? 0)
                    const isTie = ourScore === theirScore

                    return (
                      <Card key={game.id} className="bg-card border-border hover:border-primary/50 transition-all">
                        <CardContent className="p-0">
                          <div className="flex flex-col md:flex-row md:items-center">
                            <div
                              className={`shrink-0 p-6 md:w-32 md:border-r border-border text-center ${
                                isTie ? 'bg-muted/30' : isWin ? 'bg-primary/10' : 'bg-muted/50'
                              }`}
                            >
                              <div
                                className={`font-[var(--font-oswald)] text-3xl font-bold ${
                                  isTie ? 'text-muted-foreground' : isWin ? 'text-primary' : 'text-muted-foreground'
                                }`}
                              >
                                {isTie ? 'TIE' : isWin ? 'WIN' : 'LOSS'}
                              </div>
                              <div className="text-sm text-muted-foreground mt-1">
                                {new Date(game.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </div>
                            </div>

                            <div className="flex-1 p-6">
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge variant="outline" className="text-xs">
                                      {game.isHome ? 'Home' : 'Away'}
                                    </Badge>
                                    <Badge variant="secondary" className="text-xs">
                                      {game.type}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <Link href={`/teams/${game.teamId}`} className="hover:text-primary transition-colors">
                                      <span className="font-[var(--font-oswald)] text-xl font-bold text-foreground">
                                        {getTeamName(game.teamId)}
                                      </span>
                                    </Link>
                                    <span className="text-muted-foreground">vs</span>
                                    <span className="font-[var(--font-oswald)] text-xl font-bold text-foreground">
                                      {game.opponent}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                                    <MapPin className="h-4 w-4" />
                                    {game.location}
                                  </div>
                                </div>

                                <div className="text-center md:text-right">
                                  <div className="font-[var(--font-oswald)] text-4xl font-bold text-foreground leading-none">
                                    {ourScore}-{theirScore}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-2">Final Score</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              ) : (
                <Card className="bg-card border-border">
                  <CardContent className="p-12 text-center">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-[var(--font-oswald)] text-xl font-bold text-foreground mb-2">
                      No Results Yet
                    </h3>
                    <p className="text-muted-foreground">Completed games will appear here once results are posted.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  )
}
