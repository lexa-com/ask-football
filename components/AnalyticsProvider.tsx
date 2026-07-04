'use client';

import { useEffect } from 'react';
import { initializeFirebaseAnalytics, logAnalyticsEvent } from '../lib/firebase';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void initializeFirebaseAnalytics();
    void logAnalyticsEvent('page_view', { path: window.location.pathname });
  }, []);

  return <>{children}</>;
}
