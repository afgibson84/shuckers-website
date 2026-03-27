import { FieldValue } from 'firebase-admin/firestore'
import { NextResponse } from 'next/server'
import { getAdminDb, isFirebaseAdminConfigured } from '@/lib/firebase/admin'
import { tryoutRegistrationSchema } from '@/lib/validation/tryout'

export async function POST(request: Request) {
  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: 'Firebase Admin is not configured. Set the Firebase server environment variables first.' },
      { status: 503 },
    )
  }

  try {
    const payload = await request.json()
    const registration = tryoutRegistrationSchema.parse(payload)

    const docRef = await getAdminDb().collection('tryoutRegistrations').add({
      ...registration,
      source: 'website',
      status: 'pending',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    })

    return NextResponse.json({ ok: true, id: docRef.id }, { status: 201 })
  } catch (error) {
    console.error('Failed to submit tryout registration.', error)

    return NextResponse.json(
      { error: 'Unable to submit registration. Check the request payload and Firebase configuration.' },
      { status: 400 },
    )
  }
}
