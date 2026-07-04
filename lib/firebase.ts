const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

let analyticsInstance: unknown | null = null;
let analyticsPromise: Promise<unknown | null> | null = null;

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

  analyticsPromise = (async () => {
    try {
      const [{ initializeApp, getApps, getApp }, { getAnalytics, isSupported }] = await Promise.all([
        import('firebase/app'),
        import('firebase/analytics'),
      ]);

      const supported = await isSupported();
      if (!supported) {
        return null;
      }

      const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
      analyticsInstance = getAnalytics(firebaseApp);
      return analyticsInstance;
    } catch (error) {
      console.error('Firebase analytics init failed:', error);
      return null;
    }
  })();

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

  try {
    const { logEvent } = await import('firebase/analytics');
    logEvent(analytics as never, eventName, params);
  } catch (error) {
    console.error('Firebase analytics event failed:', error);
  }
}
