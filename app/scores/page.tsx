import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'
import { ScoresPageClient } from '@/components/scores-page-client'
import { getGames, getSiteSettings, getTeams } from '@/lib/data'

export const metadata = {
  title: 'Scores & Schedules | Shuckers Lacrosse',
  description: 'Stay up to date with game results and upcoming matchups for every Shuckers Lacrosse team.',
}

export default async function ScoresPage() {
  const [games, teams, siteSettings] = await Promise.all([getGames(), getTeams(), getSiteSettings()])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ScoresPageClient games={games} teams={teams} seasonLabel={siteSettings.seasonLabel} />
      <Footer />
    </div>
  )
}
