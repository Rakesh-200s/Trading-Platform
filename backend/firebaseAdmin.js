
const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const serviceAccount = require("./firebase-admin-key.json");

const firebaseApp = initializeApp({
  credential: cert(serviceAccount),
});

const adminAuth = getAuth(firebaseApp);

module.exports = adminAuth;
