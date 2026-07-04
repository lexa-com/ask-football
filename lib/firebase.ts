import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import {
  getAnalytics,
  isSupported,
  logEvent as logFirebaseEvent,
  type Analytics,
} from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

let firebaseApp: FirebaseApp | null = null;
let analyticsInstance: Analytics | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

function hasFirebaseConfig() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId &&
      firebaseConfig.measurementId,
  );
}

export async function initializeFirebaseAnalytics() {
  if (typeof window === 'undefined') {
    return null;
  }

  if (analyticsInstance) {
    return analyticsInstance;
  }

  if (analyticsPromise) {
    return analyticsPromise;
  }

  if (!hasFirebaseConfig()) {
    return null;
  }

  analyticsPromise = isSupported()
    .then((supported) => {
      if (!supported) {
        return null;
      }

      firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
      analyticsInstance = getAnalytics(firebaseApp);
      return analyticsInstance;
    })
    .catch((error) => {
      console.error('Firebase analytics init failed:', error);
      return null;
    });

  return analyticsPromise;
}

export async function logAnalyticsEvent(
  eventName: string,
  params?: Record<string, unknown>,
) {
  if (typeof window === 'undefined') {
    return;
  }

  const analytics = await initializeFirebaseAnalytics();

  if (!analytics) {
    return;
  }

  logFirebaseEvent(analytics, eventName, params);
}
