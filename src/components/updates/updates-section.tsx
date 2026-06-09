import { stories } from '@/lib/editorial-data';
import { ArrowRight, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ui/image-with-fallback';

export default function UpdatesSection() {
  const editorialPicks = stories.slice(3);

  return (
    <section className="py-12 sm:py-16 bg-surface border-b border-gray-100" aria-labelledby="stories-heading">
      <div className="container-narrow">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 shadow-sm">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-600">Editorial picks</p>
              <h2 id="stories-heading" className="text-2xl sm:text-3xl font-heading font-black text-secondary-900">
                Stories behind the gathering
              </h2>
            </div>
          </div>
          <Link href="/news" className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-primary-700 hover:text-primary-900">
            More stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {editorialPicks.map((card) => (
            <Link
              href={`/news/${card.slug}`}
              key={card.slug}
              className="group grid grid-cols-1 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] relative overflow-hidden bg-gray-100 shrink-0">
                <ImageWithFallback
                  src={card.image}
                  alt={card.imageAlt}
                  className="transition-transform duration-500 group-hover:scale-105"
                  wrapperClassName="absolute inset-0"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3 text-xs text-gray-400 font-medium uppercase tracking-wide">
                  <Clock className="w-3.5 h-3.5" />
                  {card.readTime}
                </div>
                <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{card.category}</span>
                <h3 className="mt-2 text-xl font-heading font-bold text-secondary-900 leading-snug group-hover:text-primary-700 transition-colors">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {card.deck}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
