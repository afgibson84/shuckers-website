import 'server-only'

import { unstable_noStore as noStore } from 'next/cache'
import type {
  Camp,
  Clinic,
  Event,
  Game,
  NewsItem,
  ProgramHistory,
  SocialLinks,
  SiteSettings,
  Team,
  Tournament,
  TryoutSettings,
} from '@/lib/content'
import {
  camps as seedCamps,
  clinics as seedClinics,
  events as seedEvents,
  games as seedGames,
  news as seedNews,
  programHistory as seedProgramHistory,
  siteSettings as seedSiteSettings,
  socialLinks as seedSocialLinks,
  teams as seedTeams,
  tournaments as seedTournaments,
  tryoutSettings as seedTryoutSettings,
} from '@/lib/content'
import { getAdminDb, isFirebaseAdminConfigured } from '@/lib/firebase/admin'

type SortableRecord = {
  id?: string
  date?: string
  sortOrder?: number
}

async function readCollection<T extends SortableRecord>(collectionName: string, fallback: T[]) {
  noStore()

  if (!isFirebaseAdminConfigured()) {
    return fallback
  }

  try {
    const snapshot = await getAdminDb().collection(collectionName).get()
    const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as T[]

    return docs.sort((left, right) => {
      const leftOrder = left.sortOrder ?? Number.MAX_SAFE_INTEGER
      const rightOrder = right.sortOrder ?? Number.MAX_SAFE_INTEGER

      if (leftOrder !== rightOrder) {
        return leftOrder - rightOrder
      }

      if (left.date && right.date) {
        return left.date.localeCompare(right.date)
      }

      return (left.id ?? '').localeCompare(right.id ?? '')
    })
  } catch (error) {
    console.error(`Failed to read ${collectionName} from Firestore. Falling back to seed data.`, error)
    return fallback
  }
}

async function readDocument<T>(path: [string, string], fallback: T) {
  noStore()

  if (!isFirebaseAdminConfigured()) {
    return fallback
  }

  try {
    const snapshot = await getAdminDb().collection(path[0]).doc(path[1]).get()

    if (!snapshot.exists) {
      return fallback
    }

    return snapshot.data() as T
  } catch (error) {
    console.error(`Failed to read ${path.join('/')} from Firestore. Falling back to seed data.`, error)
    return fallback
  }
}

export async function getTeams() {
  return readCollection<Team>('teams', seedTeams)
}

export async function getTeamById(id: string) {
  const teams = await getTeams()
  return teams.find((team) => team.id === id) ?? null
}

export async function getGames() {
  return readCollection<Game>('games', seedGames)
}

export async function getGamesByTeamId(teamId: string) {
  const games = await getGames()
  return games.filter((game) => game.teamId === teamId)
}

export async function getTournaments() {
  return readCollection<Tournament>('tournaments', seedTournaments)
}

export async function getNews() {
  return readCollection<NewsItem>('news', seedNews)
}

export async function getEvents() {
  return readCollection<Event>('events', seedEvents)
}

export async function getCamps() {
  return readCollection<Camp>('camps', seedCamps)
}

export async function getClinics() {
  return readCollection<Clinic>('clinics', seedClinics)
}

export async function getProgramHistory() {
  return readDocument<ProgramHistory>(['siteContent', 'programHistory'], seedProgramHistory)
}

export async function getSocialLinks() {
  return readDocument<SocialLinks>(['siteContent', 'socialLinks'], seedSocialLinks)
}

export async function getSiteSettings() {
  return readDocument<SiteSettings>(['siteContent', 'siteSettings'], seedSiteSettings)
}

export async function getTryoutSettings() {
  return readDocument<TryoutSettings>(['siteContent', 'tryoutSettings'], seedTryoutSettings)
}

export async function getHomePageData() {
  const [teams, news, events, tournaments, siteSettings] = await Promise.all([
    getTeams(),
    getNews(),
    getEvents(),
    getTournaments(),
    getSiteSettings(),
  ])

  return { teams, news, events, tournaments, siteSettings }
}
