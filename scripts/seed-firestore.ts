import { config as loadEnv } from 'dotenv'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import {
  camps,
  clinics,
  events,
  games,
  news,
  programHistory,
  siteSettings,
  socialLinks,
  teams,
  tournaments,
  tryoutSettings,
} from '../lib/content'

loadEnv({ path: '.env.local' })
loadEnv()

const projectId = process.env.FIREBASE_PROJECT_ID
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

if (!projectId || !clientEmail || !privateKey) {
  throw new Error('Missing FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, or FIREBASE_PRIVATE_KEY.')
}

initializeApp({
  credential: cert({
    projectId,
    clientEmail,
    privateKey,
  }),
})

const db = getFirestore()

async function seedCollection<T extends { id: string }>(collectionName: string, records: T[]) {
  const batch = db.batch()

  for (const record of records) {
    batch.set(db.collection(collectionName).doc(record.id), record)
  }

  await batch.commit()
  console.log(`Seeded ${records.length} documents into ${collectionName}.`)
}

async function main() {
  await seedCollection('teams', teams)
  await seedCollection('games', games)
  await seedCollection('tournaments', tournaments)
  await seedCollection('news', news)
  await seedCollection('events', events)
  await seedCollection('camps', camps)
  await seedCollection('clinics', clinics)

  await db.collection('siteContent').doc('programHistory').set(programHistory)
  await db.collection('siteContent').doc('socialLinks').set(socialLinks)
  await db.collection('siteContent').doc('siteSettings').set(siteSettings)
  await db.collection('siteContent').doc('tryoutSettings').set(tryoutSettings)

  console.log('Seeded siteContent documents.')
}

void main()
