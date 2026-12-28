const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

  // Handle escaped newline characters in the private key
  serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");
} else {
  // Local development fallback
  serviceAccount = require("./firebase-admin-key.json");
}

const firebaseApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
      });

const adminAuth = getAuth(firebaseApp);

module.exports = adminAuth;