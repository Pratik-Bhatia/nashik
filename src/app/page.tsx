import LiveTicker from '@/components/header/live-ticker';
import MainNav from '@/components/header/main-nav';
import HeroSection from '@/components/hero/hero-section';
import UpdatesSection from '@/components/updates/updates-section';
import TrendingSection from '@/components/trending/trending-section';
import FooterSection from '@/components/footer/footer-section';

export default function Home() {
  return (
    <main className="min-h-screen">
      <LiveTicker />
      <MainNav />
      <HeroSection />
      <UpdatesSection />
      <TrendingSection />
      <FooterSection />
    </main>
  );
}
