import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

const coverageLinks = [
  { label: 'Live Updates', href: '/news' },
  { label: 'All Coverage', href: '/news' },
  { label: 'Pilgrim Handbook', href: '/news/pilgrim-handbook' },
  { label: 'Akhara Stories', href: '/news/akhara-procession' },
];

const visitLinks = [
  { label: 'Snan Dates', href: '/#snan-dates' },
  { label: 'Route Planning', href: '/news/traffic-advisory' },
  { label: 'Safety Guidelines', href: '/news/security-deployment' },
  { label: 'Crowd Status', href: '/news/crowd-day-3' },
];

export default function FooterSection() {
  return (
    <footer className="bg-secondary-900 text-gray-400">
      <div className="border-b border-white/10">
        <div className="container-narrow py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="w-full md:w-auto">
            <h2 className="text-white text-xl font-heading font-semibold mb-1">Stay close to the next update</h2>
            <p className="text-sm text-gray-400">
              Get crowd, route, safety, and snan date alerts in one concise briefing.
            </p>
          </div>
          <form className="w-full md:w-auto" aria-label="Newsletter signup">
            <div className="relative flex items-center w-full md:w-80 lg:w-96 bg-white/5 border border-white/10 focus-within:border-primary-500/50 rounded-lg p-1.5 transition-all duration-300">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="bg-transparent pl-4 pr-2 py-2 text-sm text-white placeholder-gray-500 focus:outline-none w-full"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-md transition-all duration-200 shrink-0 shadow-[0_2px_10px_rgba(230,109,0,0.3)]">
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="container-narrow py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4" aria-label="Nashik Kumbh Mela homepage">
              <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center text-white font-serif font-black text-lg shadow-[0_4px_14px_-2px_rgba(230,109,0,0.3)] shrink-0">
                न
              </div>
              <span className="text-white font-heading font-bold tracking-wide">Nashik Kumbh Mela</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Editorial coverage and pilgrim intelligence for the sacred Nashik Kumbh Mela 2027 on the banks of the Godavari.
            </p>
          </div>

          <div>
            <h3 className="text-white text-sm font-heading font-semibold uppercase tracking-wider mb-4">
              Coverage
            </h3>
            <ul className="space-y-2.5">
              {coverageLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-heading font-semibold uppercase tracking-wider mb-4">
              Plan Your Visit
            </h3>
            <ul className="space-y-2.5">
              {visitLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-heading font-semibold uppercase tracking-wider mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <Phone className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span>+91 255-XXXXXXX</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Mail className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span>info@nashikkumbhmela.gov.in</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span>Nashik Municipal Corporation, Maharashtra 422001</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-narrow py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; 2027 Nashik Kumbh Mela. All rights reserved.</p>
          <p>Government of Maharashtra - Department of Religious Affairs</p>
        </div>
      </div>
    </footer>
  );
}
