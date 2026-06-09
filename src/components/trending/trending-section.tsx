import { snanDates, stories } from '@/lib/editorial-data';
import { ArrowRight, BookOpen, Calendar, Sparkles, Waves } from 'lucide-react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ui/image-with-fallback';

export default function TrendingSection() {
  return (
    <section className="py-10 sm:py-16 bg-white border-b border-gray-100" aria-labelledby="discover-heading">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Keep reading</p>
                <h2 id="discover-heading" className="mt-2 text-2xl sm:text-3xl font-heading font-black text-secondary-900">
                  Popular pilgrim reads
                </h2>
              </div>
              <Link href="/news" className="text-sm font-semibold text-primary-600 hover:text-primary-800 flex items-center gap-1 shrink-0">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4">
              {stories.slice(0, 4).map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group grid grid-cols-[72px_minmax(0,1fr)] gap-4 rounded-xl border border-gray-100 bg-white p-3 transition-colors hover:border-primary-200 hover:bg-primary-50/20 sm:grid-cols-[120px_minmax(0,1fr)]"
                >
                  <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 relative">
                    <ImageWithFallback src={article.image} alt={article.imageAlt} className="transition-transform duration-500 group-hover:scale-105" wrapperClassName="absolute inset-0" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-primary-600">0{index + 1}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{article.category}</span>
                    </div>
                    <h3 className="mt-1 font-heading text-base sm:text-lg font-bold leading-snug text-secondary-900 group-hover:text-primary-700">
                      {article.title}
                    </h3>
                    <p className="mt-1 hidden text-sm leading-relaxed text-gray-600 sm:line-clamp-2">{article.deck}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-5" aria-label="Event and sponsorship context">
            <div className="rounded-xl bg-secondary-900 p-6 text-white">
              <div className="mb-4 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-gold-400" />
                <h2 className="text-xl font-heading font-black">Key Events</h2>
              </div>
              <div className="space-y-3">
                {snanDates.slice(0, 4).map((item) => (
                  <div key={item.name} className="flex gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <div className="w-14 shrink-0">
                      <div className="text-xs font-bold uppercase text-gray-400">{item.day}</div>
                      <div className="text-base font-black text-white">{item.date}</div>
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-tight text-white">{item.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-300">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/news/pilgrim-handbook" className="group flex items-center justify-between rounded-xl border border-primary-100 bg-primary-50 p-5">
              <div>
                <BookOpen className="mb-3 h-5 w-5 text-primary-700" />
                <h3 className="font-heading font-bold text-secondary-900">Start with the handbook</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">Routes, timings, safety, etiquette, and what to carry.</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary-700 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="flex min-h-64 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
              Native ad placement
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
