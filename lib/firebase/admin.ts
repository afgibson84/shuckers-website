import 'server-only'

import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

function getPrivateKey() {
  const value = process.env.FIREBASE_PRIVATE_KEY

  if (!value) {
    return undefined
  }

  return value.replace(/\\n/g, '\n')
}

export function isFirebaseAdminConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY,
  )
}

export function getAdminDb() {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin environment variables are not configured.')
  }

  const app =
    getApps()[0] ??
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: getPrivateKey(),
      }),
    })

  return getFirestore(app)
}
