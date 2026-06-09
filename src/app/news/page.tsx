import FooterSection from '@/components/footer/footer-section';
import LiveTicker from '@/components/header/live-ticker';
import MainNav from '@/components/header/main-nav';
import { stories, visitGuides } from '@/lib/editorial-data';
import type { Metadata } from 'next';
import Link from 'next/link';
import ImageWithFallback from '@/components/ui/image-with-fallback';
import { ArrowRight, Clock, Filter, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Coverage & Live Updates',
  description:
    'Latest Nashik Kumbh Mela 2027 news, live crowd updates, traffic advisories, safety coverage, pilgrim guides, and cultural stories.',
  alternates: {
    canonical: '/news',
  },
};

export default function NewsHubPage() {
  const lead = stories[0];
  const feed = stories.slice(1);

  return (
    <main className="min-h-screen bg-white">
      <LiveTicker />
      <MainNav />

      <section className="bg-surface border-b border-gray-100">
        <div className="container-narrow py-8 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Editorial Desk</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-heading font-black text-secondary-900 leading-tight">
            Kumbh Coverage & Live Intelligence
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
            Real-time updates, practical planning guides, cultural reporting, and safety information for Nashik Kumbh Mela 2027.
          </p>
        </div>
      </section>

      <section className="container-narrow py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8">
            <Link href={`/news/${lead.slug}`} className="group grid grid-cols-1 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-shadow">
              <div className="aspect-[16/9] overflow-hidden bg-gray-100 relative">
                <ImageWithFallback src={lead.image} alt={lead.imageAlt} className="transition-transform duration-700 group-hover:scale-105" wrapperClassName="absolute inset-0" />
              </div>
              <div className="p-5 sm:p-7">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-md bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white">{lead.kicker}</span>
                  <span className="rounded-md bg-primary-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-primary-700">{lead.category}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-heading font-black leading-tight text-secondary-900 group-hover:text-primary-700">{lead.title}</h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600">{lead.deck}</p>
              </div>
            </Link>

            <div className="mt-10 flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-xl font-heading font-bold text-secondary-900">Latest Stories</h2>
              <button className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-primary-700 transition-colors" type="button">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {feed.map((item) => (
                <Link href={`/news/${item.slug}`} key={item.slug} className="group grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)] gap-5 rounded-xl border border-transparent bg-white p-3 transition-colors hover:border-primary-100 hover:bg-primary-50/20">
                  <div className="aspect-[16/10] sm:aspect-square flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 relative">
                    <ImageWithFallback src={item.image} alt={item.imageAlt} className="group-hover:scale-105 transition-transform duration-500" wrapperClassName="absolute inset-0" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider text-primary-700 bg-primary-50">
                        {item.category}
                      </span>
                      <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {item.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-secondary-900 mb-2 leading-snug group-hover:text-primary-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{item.deck}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-[#FFF8F3] border border-primary-100 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <h2 className="text-lg font-heading font-bold text-secondary-900">Most Useful Today</h2>
                </div>
                <div className="space-y-5">
                  {visitGuides.map((title, i) => (
                    <Link href="/news/pilgrim-handbook" key={title} className="flex gap-4 group">
                      <span className="text-2xl font-black text-primary-200 group-hover:text-primary-500 transition-colors">0{i + 1}</span>
                      <h3 className="text-sm font-heading font-semibold text-secondary-900 leading-snug group-hover:text-primary-700 transition-colors">
                        {title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-secondary-900 bg-secondary-900 p-6 text-white">
                <h2 className="font-heading text-xl font-black">Never hit a dead end</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">Start with a practical guide, then move into live coverage, culture, routes, and safety.</p>
                <Link href="/news/pilgrim-handbook" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-400">
                  Read the handbook <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="w-full min-h-[420px] bg-gray-50 border border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-widest mb-2">Advertisement</span>
                <span className="text-sm font-medium">Sidebar 300 x 600 ready</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
