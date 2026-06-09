import { liveUpdates, snanDates, stories, visitGuides } from '@/lib/editorial-data';
import { ArrowRight, CalendarDays, Clock, MapPin, Route, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ui/image-with-fallback';

export default function HeroSection() {
  const lead = stories[0];
  const secondary = stories.slice(1, 4);

  return (
    <>
      <section className="bg-white border-b border-gray-100">
        <div className="container-narrow py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <article className="lg:col-span-8">
              <Link href={`/news/${lead.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-xl bg-secondary-900 aspect-[4/3] sm:aspect-[16/9]">
                  <ImageWithFallback src={lead.image} alt={lead.imageAlt} className="opacity-90 transition-transform duration-700 group-hover:scale-105" wrapperClassName="absolute inset-0 z-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 z-20 w-full max-w-[90%] md:max-w-[85%]">
                    <div className="mb-3 flex flex-wrap gap-2">
                      <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-1 uppercase tracking-widest rounded-md">
                        {lead.kicker}
                      </span>
                      <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-md">
                        {lead.category}
                      </span>
                    </div>
                    <h1 className="text-fluid-hero font-heading font-black text-white leading-tight">
                      {lead.title}
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-200">
                      {lead.deck}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-300">
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {lead.publishedAt}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {lead.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>

            <aside className="lg:col-span-4" aria-label="Current pilgrim status">
              <div className="h-full rounded-xl border border-gray-100 bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Today at a glance</p>
                    <h2 className="mt-1 text-xl font-heading font-black text-secondary-900">Pilgrim Dashboard</h2>
                  </div>
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {liveUpdates.slice(0, 4).map((update) => (
                    <div key={update} className="flex gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                      <p className="text-sm leading-relaxed text-secondary-700">{update}</p>
                    </div>
                  ))}
                </div>

                <div className="my-6 h-px bg-gray-200" />

                <Link href="/news/pilgrim-handbook" className="group flex items-center justify-between rounded-lg bg-secondary-900 px-4 py-3 text-white transition-colors hover:bg-primary-700">
                  <span className="text-sm font-bold">Open pilgrim guide</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaf7] border-b border-gray-100" aria-labelledby="coverage-heading">
        <div className="container-narrow py-10 sm:py-14">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Coverage</p>
              <h2 id="coverage-heading" className="mt-2 text-2xl sm:text-4xl font-heading font-black text-secondary-900">Follow the journey as it unfolds</h2>
            </div>
            <Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold text-primary-700 hover:text-primary-900">
              View all coverage <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondary.map((story) => (
              <Link key={story.slug} href={`/news/${story.slug}`} className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition-shadow hover:shadow-xl">
                <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                  <ImageWithFallback src={story.image} alt={story.imageAlt} wrapperClassName="absolute inset-0" className="transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary-600">{story.category}</p>
                  <h3 className="mt-2 text-lg font-heading font-bold leading-snug text-secondary-900 group-hover:text-primary-700">{story.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-3">{story.deck}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="snan-dates" className="bg-white border-b border-gray-100" aria-labelledby="snan-heading">
        <div className="container-narrow py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Sacred calendar</p>
              <h2 id="snan-heading" className="mt-2 text-2xl sm:text-4xl font-heading font-black text-secondary-900">Plan around the most important snan dates</h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">Clear dates, expected crowd context, and route planning help pilgrims make safer decisions before travel.</p>
            </div>
            <div className="lg:col-span-8 grid gap-3 sm:grid-cols-2">
              {snanDates.map((item) => (
                <div key={item.name} className="rounded-xl border border-gold-500/25 bg-gold-50/40 p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 shrink-0 border-r border-gold-500/30 pr-3 text-center">
                      <div className="text-xs font-bold uppercase text-gray-500">{item.day}</div>
                      <div className="mt-1 text-lg font-black text-secondary-900">{item.date}</div>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-secondary-900">{item.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.note}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary-900 text-white" aria-labelledby="visit-heading">
        <div className="container-narrow py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-400">Plan Your Visit</p>
              <h2 id="visit-heading" className="mt-2 text-2xl sm:text-4xl font-heading font-black">Make the pilgrimage easier before you arrive</h2>
            </div>
            <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
              {visitGuides.map((guide) => (
                <Link key={guide} href="/news/pilgrim-handbook" className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 hover:border-primary-400/60 hover:bg-white/10">
                  <span className="text-sm font-semibold text-gray-100">{guide}</span>
                  <Route className="h-4 w-4 text-primary-300 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray-100" aria-label="Advertisement">
        <div className="container-narrow py-6">
          <div className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
            Advertisement placement - responsive leaderboard
          </div>
        </div>
      </section>
    </>
  );
}
