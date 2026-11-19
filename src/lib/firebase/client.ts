import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Public web configuration for the Hockey Plus Firebase app.
// Environment variables can override these values in other environments.
const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "AIzaSyBAFWdmWJNqPsFwt3P62FXymHAMi_exjSI",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "hockey-plus.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "hockey-plus",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "1:1036172128306:web:0dde1f02881d4621ee4c2b",
};

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Named Enterprise database. Reads use the public read-only security rules.
export const firestore = getFirestore(
  firebaseApp,
  process.env.NEXT_PUBLIC_FIRESTORE_DATABASE_ID ?? "hockey-plus-native",
);
