const admin = require("firebase-admin");

const serviceAccount = require("../carrentalarl-firebase-adminsdk-fbsvc.json");

admin.initializeApp({
credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { db };