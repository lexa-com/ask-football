'use client';

import { logAnalyticsEvent } from '../lib/firebase';

interface AppStoreBadgeProps {
  href: string;
  size?: 'md' | 'lg';
}

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.28-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.75M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export default function AppStoreBadge({ href, size = 'md' }: AppStoreBadgeProps) {
  const padding = size === 'lg' ? 'px-5 py-3.5 sm:px-6 sm:py-4' : 'px-4 py-3 sm:px-5 sm:py-3';
  const iconSize = size === 'lg' ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-6 h-6 sm:w-7 sm:h-7';
  const titleSize = size === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';

  const handleClick = () => {
    void logAnalyticsEvent('app_store_click', { destination: href });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center gap-2.5 sm:gap-3 bg-black text-white rounded-xl border border-white/15 shadow-lg shadow-black/30 hover:bg-neutral-900 active:scale-95 transition ${padding}`}
    >
      <AppleLogo className={`${iconSize} shrink-0`} />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[9px] sm:text-[10px] font-medium tracking-wide text-neutral-300">Download on the</span>
        <span className={`${titleSize} font-semibold -mt-0.5`}>App Store</span>
      </span>
    </a>
  );
}
