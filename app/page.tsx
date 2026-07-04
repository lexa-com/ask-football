import contentData from '../data/worldcup.json';
import FaqAccordion from '../components/FaqAccordion';
import { logAnalyticsEvent } from '../lib/firebase';

interface SearchParams {
  region?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.28-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.75M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function AppStoreBadge({ href, size = 'md' }: { href: string; size?: 'md' | 'lg' }) {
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

export default async function StaticHubPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const region = resolvedParams.region === 'EU' ? 'EU' : 'US';
  const data = contentData[region];

  const appStoreLink = "https://apps.apple.com/kw/app/sportz-h%C3%BCb-ai-predictions/id6758857401";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  const highlights = [
    { title: 'Live match intelligence', value: '24/7' },
    { title: 'Trusted answers', value: '3.2k+' },
    { title: 'Tactical breakdowns', value: 'Instant' },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_38%),linear-gradient(135deg,_#020617_0%,_#0f172a_45%,_#111827_100%)] text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="mx-auto h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Football questions, answered beautifully
          </span>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            A Guide to Football Insights, Tactics, and Predictions..
          </h1>

          <p className="mx-auto mt-5 max-w-2xl px-2 text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            Discover sharp {data.term.toLowerCase()} insights, match predictions, and quick explanations in one polished experience.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <AppStoreBadge href={appStoreLink} size="lg" />
            <a href="#faq-section" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/30 hover:bg-emerald-500/10">
              Explore answers
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-left shadow-lg shadow-black/20 backdrop-blur">
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-slate-400">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main id="faq-section" className="mx-auto max-w-5xl px-4 pb-28 sm:px-6 sm:pb-32">
        <section className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Football Q&amp;A hub</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Find the answers you actually need.
              </h2>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              Search by topic, tactic, or prediction
            </div>
          </div>

          <FaqAccordion faqs={data.faqs} />
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:px-6">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">Ready for deeper football insights?</p>
            <p className="text-xs text-slate-400">Get the app for live predictions and tactical breakdowns.</p>
          </div>
          <div onClick={() => void logAnalyticsEvent('bottom_cta_click', { destination: appStoreLink })}>
            <AppStoreBadge href={appStoreLink} />
          </div>
        </div>
      </div>

      <footer className="mx-auto max-w-5xl px-4 pb-24 pt-10 text-center text-[11px] text-slate-600 sm:px-6 sm:pb-28">
        &copy; {new Date().getFullYear()} Sportz Hüb AI. Predictive software models are intended solely for analytical tracking and historical entertainment validation frameworks.
      </footer>
    </div>
  );
}