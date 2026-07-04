'use client';

import { useEffect, useState } from 'react';

interface Faq {
  q: string;
  a: string;
  qSlug: string;
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setOpenSlug(hash);
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  const filteredFaqs = faqs.filter((faq) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    return [faq.q, faq.a, faq.qSlug].some((value) => value.toLowerCase().includes(query));
  });

  const toggle = (slug: string) => {
    const next = openSlug === slug ? null : slug;
    setOpenSlug(next);
    const newUrl = next ? `${window.location.pathname}${window.location.search}#${next}` : `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, '', newUrl);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur">
        <label className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
          <svg className="h-4 w-4 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search football questions and answers"
            className="w-full border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </label>
      </div>

      {filteredFaqs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          No football answers match that search yet. Try a different keyword.
        </div>
      ) : (
        filteredFaqs.map((faq, index) => {
          const isOpen = openSlug === faq.qSlug;
          return (
            <div
              key={`${faq.qSlug}-${index}`}
              id={faq.qSlug}
              className={`scroll-mt-24 rounded-2xl border transition-all duration-200 ${
                isOpen
                  ? 'border-emerald-400/40 bg-gradient-to-br from-emerald-500/10 to-slate-900 shadow-lg shadow-emerald-500/10'
                  : 'border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/70'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(faq.qSlug)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5 sm:py-5"
              >
                <span className={`text-sm font-semibold leading-snug transition-colors sm:text-base ${isOpen ? 'text-emerald-400' : 'text-slate-100'}`}>
                  {faq.q}
                </span>
                <ChevronIcon className={`h-4 w-4 shrink-0 transition-transform duration-200 sm:h-5 sm:w-5 ${isOpen ? 'rotate-180 text-emerald-400' : 'text-slate-500'}`} />
              </button>

              <div className={isOpen ? 'block px-4 pb-4 sm:px-5 sm:pb-5' : 'hidden'}>
                <p className="text-sm leading-relaxed text-slate-400 sm:text-base">{faq.a}</p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}