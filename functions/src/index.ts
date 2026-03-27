import { initializeApp } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'
import { logger } from 'firebase-functions'
import { onRequest } from 'firebase-functions/v2/https'
import { onDocumentCreated } from 'firebase-functions/v2/firestore'

initializeApp()

export const healthcheck = onRequest({ region: 'us-central1' }, (_request, response) => {
  response.json({
    ok: true,
    service: 'shuckers-website-functions',
    timestamp: new Date().toISOString(),
  })
})

export const onTryoutRegistrationCreated = onDocumentCreated(
  {
    document: 'tryoutRegistrations/{registrationId}',
    region: 'us-central1',
  },
  async (event) => {
    const snapshot = event.data

    if (!snapshot) {
      logger.warn('Tryout registration trigger fired without document data.')
      return
    }

    const registration = snapshot.data()
    const db = getFirestore()

    await Promise.all([
      snapshot.ref.set(
        {
          status: 'received',
          receivedAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      ),
      db.collection('operations').doc('notifications').collection('items').add({
        type: 'tryout_registration_received',
        registrationId: snapshot.id,
        playerFirstName: registration.playerFirstName ?? '',
        playerLastName: registration.playerLastName ?? '',
        parentEmail: registration.parentEmail ?? '',
        tryoutDate: registration.tryoutDate ?? '',
        createdAt: FieldValue.serverTimestamp(),
      }),
    ])

    logger.info('Processed tryout registration.', {
      registrationId: snapshot.id,
      playerFirstName: registration.playerFirstName,
      playerLastName: registration.playerLastName,
    })
  },
)
