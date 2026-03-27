# Firebase Migration

This project now supports Firebase-backed content and submissions with a seed-data fallback for local development.

## What was added

- Firestore-backed content accessors in `lib/data.ts`
- Firebase Admin initialization in `lib/firebase/admin.ts`
- Firebase client initialization in `lib/firebase/client.ts`
- A Firestore write path for tryout registrations at `app/api/tryouts/route.ts`
- Cloud Functions in `functions/src/index.ts`
- Firestore rules and indexes in `firestore.rules` and `firestore.indexes.json`
- A seed script in `scripts/seed-firestore.ts`

## Firestore layout

- `teams`
- `games`
- `tournaments`
- `news`
- `events`
- `camps`
- `clinics`
- `siteContent/programHistory`
- `siteContent/socialLinks`
- `tryoutRegistrations`
- `operations/notifications/items`

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

## Suggested setup flow

1. Create a Firebase project.
2. Enable Firestore and Cloud Functions.
3. Add the env vars from `.env.example`.
4. Install dependencies in the root project and in `functions/`.
5. Run `npm run seed:firestore` from the root to push the current content into Firestore.
6. Deploy Firestore rules with `firebase deploy --only firestore`.
7. Deploy Cloud Functions with `firebase deploy --only functions`.

## Deployment note

Firebase’s current Next.js guidance favors framework-aware Hosting or App Hosting for modern Next.js apps. The app code here is ready for that deployment path, but the exact Hosting initialization should be done with the Firebase CLI against your target project so the generated Hosting config matches your environment.
