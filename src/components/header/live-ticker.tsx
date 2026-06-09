'use client';

import { liveUpdates } from '@/lib/editorial-data';
import { AlertCircle } from 'lucide-react';

export default function LiveTicker() {
  return (
    <aside aria-label="Live service updates" className="bg-secondary-900 border-b border-gold-500/20 text-white overflow-hidden py-2 relative">
      <div className="container-narrow flex items-center relative z-10">
        <div className="flex items-center mr-4 flex-shrink-0 bg-secondary-900/90 pr-3 z-20">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Live Updates</span>
        </div>

        <div className="overflow-hidden flex-1 relative flex gap-12 whitespace-nowrap">
          <div className="animate-marquee-slow flex shrink-0 gap-12 text-sm text-gray-300">
            {liveUpdates.map((t, i) => (
              <span key={`ticker-1-${i}`} className="inline-flex items-center gap-2">
                <AlertCircle className="h-3.5 w-3.5 text-primary-400 shrink-0" />
                {t}
              </span>
            ))}
          </div>
          <div className="animate-marquee-slow flex shrink-0 gap-12 text-sm text-gray-300">
            {liveUpdates.map((t, i) => (
              <span key={`ticker-2-${i}`} className="inline-flex items-center gap-2">
                <AlertCircle className="h-3.5 w-3.5 text-primary-400 shrink-0" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
