'use client';

import { Bell, CalendarDays, Menu, Newspaper, Route, Waves, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Live Updates', href: '/news', icon: Bell },
  { label: 'Coverage', href: '/news', icon: Newspaper },
  { label: 'Plan Your Visit', href: '/news/pilgrim-handbook', icon: Route },
  { label: 'Snan Dates', href: '/#snan-dates', icon: CalendarDays },
  { label: 'Stories', href: '/news/akhara-procession', icon: Waves },
];

export default function MainNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  return (
    <header className="bg-white/95 border-b border-gray-100 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container-narrow flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Nashik Kumbh Mela homepage">
          <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center text-white font-serif font-black text-xl shadow-[0_4px_14px_-2px_rgba(230,109,0,0.26)] shrink-0">
            न
          </div>
          <div>
            <div className="text-base sm:text-lg font-heading font-black leading-tight text-secondary-900 group-hover:text-primary-600 transition-colors">
              Nashik Kumbh Mela
            </div>
            <p className="text-[10px] uppercase tracking-widest text-primary-600 font-bold">Sacred Gathering 2027</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative py-2 text-sm font-medium text-gray-600 hover:text-secondary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/news" className="hidden sm:flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-[0_4px_14px_-2px_rgba(230,109,0,0.22)]">
            <Bell className="h-4 w-4 shrink-0" />
            <span className="hidden lg:inline">Latest Updates</span>
          </Link>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 transition-colors"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6 text-secondary-900" /> : <Menu className="h-6 w-6 text-secondary-900" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`absolute top-full left-0 right-0 h-[calc(100vh-100%)] bg-white/95 backdrop-blur-xl z-50 shadow-2xl border-t border-gray-100 transition-all duration-300 md:hidden ${
          open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <nav className="p-6 flex flex-col gap-2 h-full overflow-y-auto" aria-label="Mobile navigation">
          {navLinks.map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              style={{ animationDelay: `${idx * 50}ms` }}
              className={`flex items-center gap-3 text-lg font-heading font-semibold text-secondary-900 hover:text-primary-600 hover:bg-primary-50/70 py-3.5 px-4 rounded-xl transition-all duration-200 transform ${open ? 'animate-fade-in-up' : 'opacity-0'}`}
              onClick={() => setOpen(false)}
            >
              <link.icon className="h-5 w-5 text-primary-600" />
              {link.label}
            </Link>
          ))}
          <div className="mt-6 px-4 pb-4">
            <Link href="/news" onClick={() => setOpen(false)} className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white text-base font-semibold px-4 py-3.5 rounded-xl active:bg-primary-700 transition-colors shadow-[0_4px_14px_-2px_rgba(230,109,0,0.3)]">
              <Bell className="h-5 w-5 shrink-0" />
              Open Latest Updates
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
