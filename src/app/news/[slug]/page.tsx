import FooterSection from '@/components/footer/footer-section';
import LiveTicker from '@/components/header/live-ticker';
import MainNav from '@/components/header/main-nav';
import { getStory, liveUpdates, stories, visitGuides } from '@/lib/editorial-data';
import type { Metadata } from 'next';
import Link from 'next/link';
import ImageWithFallback from '@/components/ui/image-with-fallback';
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Link as LinkIcon, MapPin, ShieldCheck } from 'lucide-react';

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const sections = [
  { id: 'situation', label: 'Current Situation' },
  { id: 'what-to-know', label: 'What Pilgrims Should Know' },
  { id: 'planning', label: 'Planning Notes' },
  { id: 'related', label: 'Read Next' },
];

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);

  return {
    title: story.title,
    description: story.deck,
    alternates: {
      canonical: `/news/${story.slug}`,
    },
    openGraph: {
      title: story.title,
      description: story.deck,
      type: 'article',
      images: [
        {
          url: story.image,
          width: 1200,
          height: 630,
          alt: story.imageAlt,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const story = getStory(slug);
  const related = stories.filter((item) => item.slug !== story.slug).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: story.title,
    description: story.deck,
    image: [story.image],
    datePublished: '2027-01-15T08:30:00+05:30',
    dateModified: '2027-01-15T09:00:00+05:30',
    author: {
      '@type': 'Organization',
      name: 'Nashik Kumbh Mela Editorial Desk',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Nashik Kumbh Mela 2027',
    },
    mainEntityOfPage: `/news/${story.slug}`,
  };

  return (
    <main className="min-h-screen bg-white">
      <LiveTicker />
      <MainNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="border-b border-gray-100 bg-surface">
          <div className="container-narrow py-6 sm:py-10">
            <nav className="mb-6 flex flex-wrap text-xs text-gray-500" aria-label="Breadcrumb">
              <Link href="/" className="font-medium text-primary-700 hover:text-primary-900">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/news" className="font-medium text-primary-700 hover:text-primary-900">Coverage</Link>
              <span className="mx-2">/</span>
              <span className="text-secondary-600">{story.category}</span>
            </nav>

            <div className="max-w-4xl">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="bg-primary-600 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 uppercase tracking-wider rounded">
                  {story.kicker}
                </span>
                <span className="bg-white border border-primary-100 text-primary-700 text-[10px] sm:text-xs font-bold px-2.5 py-1 uppercase tracking-wider rounded">
                  {story.category}
                </span>
              </div>

              <h1 className="text-fluid-hero font-heading font-black text-secondary-900 leading-[1.04] tracking-tight">
                {story.title}
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-secondary-700 leading-relaxed font-medium">
                {story.deck}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="font-semibold text-secondary-900">Nashik Kumbh Mela Editorial Desk</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> {story.publishedAt}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {story.readTime}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {story.location}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container-narrow py-6 sm:py-10">
          <figure className="mb-8">
            <div className="aspect-[16/9] w-full bg-gray-100 rounded-xl overflow-hidden relative">
              <ImageWithFallback src={story.image} alt={story.imageAlt} wrapperClassName="absolute inset-0" />
            </div>
            <figcaption className="mt-3 text-sm text-gray-500">{story.caption}</figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="max-w-[72ch]">
                <section id="situation" className="mb-10">
                  <p className="text-lg leading-8 text-secondary-800">
                    The latest field reports from {story.location} show a controlled but active pilgrim movement pattern. Entry lanes are being kept one-way, volunteers are directing families toward assistance counters, and public announcements are being repeated in multiple languages.
                  </p>
                  <div className="my-8 rounded-xl border border-primary-100 bg-primary-50 p-5">
                    <div className="flex gap-4">
                      <ShieldCheck className="h-6 w-6 shrink-0 text-primary-700" />
                      <div>
                        <h2 className="font-heading text-xl font-bold text-secondary-900">Current Situation</h2>
                        <p className="mt-2 text-sm leading-relaxed text-gray-700">
                          Crowd movement is manageable, but pilgrims should arrive early, keep water available, and follow posted route signs instead of taking informal shortcuts.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                <section id="what-to-know" className="mb-10">
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 mb-5">What pilgrims should know</h2>
                  <ul className="space-y-4">
                    {liveUpdates.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-secondary-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="my-10 flex min-h-28 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
                  In-content advertisement placement
                </div>

                <section id="planning" className="mb-12">
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 mb-5">Planning notes for a safer visit</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {visitGuides.map((guide) => (
                      <Link href="/news/pilgrim-handbook" key={guide} className="group rounded-xl border border-gray-100 bg-white p-5 transition-colors hover:border-primary-200 hover:bg-primary-50/30">
                        <h3 className="font-heading font-bold text-secondary-900 group-hover:text-primary-700">{guide}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">Read the practical guide before finalizing travel, timing, and family safety plans.</p>
                      </Link>
                    ))}
                  </div>
                </section>

                <section id="related" className="border-t border-gray-100 pt-8">
                  <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Read next</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {related.map((post) => (
                      <Link href={`/news/${post.slug}`} key={post.slug} className="group block">
                        <div className="aspect-[16/10] rounded-lg overflow-hidden mb-3 bg-gray-100 relative">
                          <ImageWithFallback src={post.image} alt={post.imageAlt} className="group-hover:scale-105 transition-transform duration-300" wrapperClassName="absolute inset-0" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-primary-600">{post.category}</p>
                        <h3 className="mt-1 text-sm font-heading font-bold text-secondary-900 leading-snug group-hover:text-primary-700">
                          {post.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-5">
                <div className="bg-surface border border-gray-100 rounded-xl p-5">
                  <h2 className="text-lg font-heading font-bold text-secondary-900 mb-4">Table of Contents</h2>
                  <ul className="space-y-3">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`} className="text-sm text-gray-600 hover:text-primary-700 font-medium flex items-center gap-2 transition-colors">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-300 shrink-0"></span> {section.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-primary-100 rounded-xl p-5">
                  <h2 className="text-lg font-heading font-bold text-secondary-900 mb-4">Live Updates</h2>
                  <div className="space-y-3">
                    {liveUpdates.slice(0, 3).map((update) => (
                      <p key={update} className="border-b border-gray-100 pb-3 text-sm leading-relaxed text-gray-700 last:border-0 last:pb-0">{update}</p>
                    ))}
                  </div>
                  <Link href="/news" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-700">
                    View coverage <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="rounded-xl border border-secondary-900 bg-secondary-900 p-5 text-white">
                  <LinkIcon className="mb-3 h-5 w-5 text-gold-400" />
                  <h2 className="font-heading text-lg font-bold">Share-ready article</h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">Optimized metadata and structured data are included for search and social previews.</p>
                </div>

                <div className="hidden lg:flex min-h-[360px] items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
                  Sidebar ad placement
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-40 flex items-center justify-between">
        <div className="flex-1 truncate pr-4">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Continue reading</div>
          <div className="text-sm font-bold text-secondary-900 truncate">{related[0]?.title}</div>
        </div>
        <Link href={`/news/${related[0]?.slug ?? 'pilgrim-handbook'}`} className="flex-shrink-0 bg-primary-600 hover:bg-primary-700 text-white p-2.5 rounded-full transition-colors" aria-label="Open next article">
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <FooterSection />
    </main>
  );
}
