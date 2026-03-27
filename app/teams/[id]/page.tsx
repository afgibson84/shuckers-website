import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, MapPin, Trophy, User, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { getGamesByTeamId, getTeamById, getTeams } from '@/lib/data'

interface TeamPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const teams = await getTeams()

  return teams.map((team) => ({
    id: team.id,
  }))
}

export async function generateMetadata({ params }: TeamPageProps) {
  const { id } = await params
  const team = await getTeamById(id)
  
  if (!team) {
    return {
      title: 'Team Not Found | Shuckers Lacrosse',
    }
  }

  return {
    title: `${team.name} | Shuckers Lacrosse`,
    description: team.description,
  }
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { id } = await params
  const team = await getTeamById(id)
  
  if (!team) {
    notFound()
  }

  const teamGames = await getGamesByTeamId(id)
  const completedGames = teamGames.filter((g) => g.homeScore !== undefined)
  const upcomingGames = teamGames.filter((g) => g.homeScore === undefined)

  // Group players by position
  const positionOrder = ['Attack', 'Midfield', 'Defense', 'LSM', 'Goalie']
  const groupedPlayers = team.players.reduce<Record<string, typeof team.players>>((groups, player) => {
    const key = player.position?.trim() || 'Roster'
    groups[key] ??= []
    groups[key].push(player)
    return groups
  }, {})

  const playersBySection = Object.entries(groupedPlayers).sort(([left], [right]) => {
    const leftIndex = positionOrder.indexOf(left)
    const rightIndex = positionOrder.indexOf(right)
    const normalizedLeft = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex
    const normalizedRight = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex
    return normalizedLeft - normalizedRight || left.localeCompare(right)
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.08)_0%,transparent_50%)]" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link 
            href="/teams" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Teams
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
                Class of {team.ageGroup}
              </Badge>
              <h1 className="font-[var(--font-oswald)] text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-4">
                {team.name}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                {team.description}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Record</p>
                    <p className="font-[var(--font-oswald)] text-xl font-bold text-foreground">{team.record}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Roster</p>
                    <p className="font-[var(--font-oswald)] text-xl font-bold text-foreground">{team.players.length} Players</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Head Coach</p>
                    <p className="text-lg font-semibold text-foreground">{team.headCoach}</p>
                  </div>
                </div>
                {team.assistantCoaches && team.assistantCoaches.length > 0 && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <User className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {team.assistantCoaches.length > 1 ? 'Assistant Coaches' : 'Assistant Coach'}
                      </p>
                      <p className="text-lg font-semibold text-foreground">{team.assistantCoaches.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-card border border-border overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="font-[var(--font-oswald)] text-[14rem] font-bold text-primary/30 leading-none">
                    {team.ageGroup.slice(-2)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roster Section */}
      <section className="py-16 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-oswald)] text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-10">
            Team Roster
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {playersBySection.map(([position, players]) => (
              players.length > 0 && (
                <Card key={position} className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-[var(--font-oswald)] text-lg uppercase tracking-wider text-primary">
                      {position}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {players.map((player) => (
                        <div 
                          key={player.id}
                          className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="font-[var(--font-oswald)] text-sm font-bold text-primary">
                              #{player.number}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">{player.name}</p>
                            {player.school ? (
                              <p className="text-xs text-muted-foreground">{player.school}</p>
                            ) : null}
                          </div>
                          {player.gradYear ? (
                            <Badge variant="outline" className="text-xs shrink-0">
                              {player.gradYear}
                            </Badge>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Upcoming Games */}
            <div>
              <h2 className="font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
                Upcoming Games
              </h2>
              
              {upcomingGames.length > 0 ? (
                <div className="space-y-4">
                  {upcomingGames.map((game) => (
                    <Card key={game.id} className="bg-card border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                            <span className="font-[var(--font-oswald)] text-lg font-bold text-primary leading-none">
                              {new Date(game.date).getDate()}
                            </span>
                            <span className="text-[10px] uppercase text-primary/70">
                              {new Date(game.date).toLocaleDateString('en-US', { month: 'short' })}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-[10px]">
                                {game.isHome ? 'Home' : 'Away'}
                              </Badge>
                              <Badge variant="secondary" className="text-[10px]">
                                {game.type}
                              </Badge>
                            </div>
                            <p className="font-medium text-foreground">
                              {game.isHome ? 'vs' : '@'} {game.opponent}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                              <span>{game.time}</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {game.location}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card border-border">
                  <CardContent className="p-8 text-center">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming games scheduled</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Recent Results */}
            <div>
              <h2 className="font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-tight text-foreground mb-6">
                Recent Results
              </h2>
              
              {completedGames.length > 0 ? (
                <Card className="bg-card border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-transparent">
                        <TableHead className="text-muted-foreground">Date</TableHead>
                        <TableHead className="text-muted-foreground">Opponent</TableHead>
                        <TableHead className="text-muted-foreground text-center">Score</TableHead>
                        <TableHead className="text-muted-foreground text-center">Result</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {completedGames.map((game) => {
                        const isWin = game.isHome 
                          ? (game.homeScore ?? 0) > (game.awayScore ?? 0)
                          : (game.awayScore ?? 0) > (game.homeScore ?? 0)
                        const isTie = game.homeScore === game.awayScore
                        
                        return (
                          <TableRow key={game.id} className="border-border">
                            <TableCell className="text-sm">
                              {new Date(game.date).toLocaleDateString('en-US', { 
                                month: 'short',
                                day: 'numeric'
                              })}
                            </TableCell>
                            <TableCell>
                              <span className="text-xs text-muted-foreground mr-1">
                                {game.isHome ? 'vs' : '@'}
                              </span>
                              {game.opponent}
                            </TableCell>
                            <TableCell className="text-center font-[var(--font-oswald)] font-semibold">
                              {game.isHome 
                                ? `${game.homeScore}-${game.awayScore}`
                                : `${game.awayScore}-${game.homeScore}`
                              }
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge 
                                className={
                                  isTie 
                                    ? 'bg-muted text-muted-foreground' 
                                    : isWin 
                                      ? 'bg-primary/20 text-primary border-primary/50' 
                                      : 'bg-muted/50 text-muted-foreground border-muted-foreground/50'
                                }
                                variant="outline"
                              >
                                {isTie ? 'T' : isWin ? 'W' : 'L'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </Card>
              ) : (
                <Card className="bg-card border-border">
                  <CardContent className="p-8 text-center">
                    <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No games played yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="font-[var(--font-oswald)] uppercase tracking-wider">
              <Link href="/scores">View Full Schedule & Scores</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
