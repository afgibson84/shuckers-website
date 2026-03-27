"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onTryoutRegistrationCreated = exports.healthcheck = void 0;
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const firebase_functions_1 = require("firebase-functions");
const https_1 = require("firebase-functions/v2/https");
const firestore_2 = require("firebase-functions/v2/firestore");
(0, app_1.initializeApp)();
exports.healthcheck = (0, https_1.onRequest)({ region: 'us-central1' }, (_request, response) => {
    response.json({
        ok: true,
        service: 'shuckers-website-functions',
        timestamp: new Date().toISOString(),
    });
});
exports.onTryoutRegistrationCreated = (0, firestore_2.onDocumentCreated)({
    document: 'tryoutRegistrations/{registrationId}',
    region: 'us-central1',
}, async (event) => {
    const snapshot = event.data;
    if (!snapshot) {
        firebase_functions_1.logger.warn('Tryout registration trigger fired without document data.');
        return;
    }
    const registration = snapshot.data();
    const db = (0, firestore_1.getFirestore)();
    await Promise.all([
        snapshot.ref.set({
            status: 'received',
            receivedAt: firestore_1.FieldValue.serverTimestamp(),
            updatedAt: firestore_1.FieldValue.serverTimestamp(),
        }, { merge: true }),
        db.collection('operations').doc('notifications').collection('items').add({
            type: 'tryout_registration_received',
            registrationId: snapshot.id,
            playerFirstName: registration.playerFirstName ?? '',
            playerLastName: registration.playerLastName ?? '',
            parentEmail: registration.parentEmail ?? '',
            tryoutDate: registration.tryoutDate ?? '',
            createdAt: firestore_1.FieldValue.serverTimestamp(),
        }),
    ]);
    firebase_functions_1.logger.info('Processed tryout registration.', {
        registrationId: snapshot.id,
        playerFirstName: registration.playerFirstName,
        playerLastName: registration.playerLastName,
    });
});
