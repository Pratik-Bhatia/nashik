export type Story = {
  slug: string;
  title: string;
  deck: string;
  category: string;
  kicker: string;
  location: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  caption: string;
  priority?: boolean;
};

export const liveUpdates = [
  'Ramkund Ghat is operating with moderate crowd density and clear entry lanes.',
  'Dedicated shuttle buses are running every 15 minutes from Tapovan and Dwarka.',
  'Medical tents, drinking water points, and lost-and-found desks are active at major ghats.',
  'Senior citizen registration counters are open near Panchavati, Tapovan, and CBS.',
  'Pilgrims are advised to avoid heavy luggage and follow one-way walking corridors.',
];

export const stories: Story[] = [
  {
    slug: 'crowd-day-3',
    title: 'Crowd Day 3: Moderate Rush Reported at Main Ramkund Ghat',
    deck: 'Live crowd movement remains stable as volunteers, police, and medical teams coordinate one-way pilgrim flow through Panchavati.',
    category: 'Live Coverage',
    kicker: 'Breaking',
    location: 'Ramkund',
    publishedAt: 'Jan 15, 2027 08:30 AM',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1542884998-3c0d483c1ba0?auto=format&fit=crop&w=1400&q=82',
    imageAlt: 'Devotees gathered near a sacred bathing ghat',
    caption: 'Pilgrims move through managed entry lanes near Ramkund during the morning bathing window.',
    priority: true,
  },
  {
    slug: 'traffic-advisory',
    title: 'New Route Guidelines for Pilgrims Entering Nashik City',
    deck: 'Traffic police have announced dedicated corridors, park-and-ride zones, and shuttle routes to reduce congestion near bathing ghats.',
    category: 'Plan Your Visit',
    kicker: 'Traffic',
    location: 'Nashik City',
    publishedAt: 'Jan 15, 2027 07:45 AM',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=82',
    imageAlt: 'Buses moving along a city road',
    caption: 'Transport corridors are being separated for pilgrims, emergency vehicles, and local traffic.',
  },
  {
    slug: 'security-deployment',
    title: 'Additional Security Deployed at Trimbakeshwar Ahead of Peak Snan',
    deck: 'Five hundred additional personnel, CCTV watch points, and multilingual help desks have been positioned around temple approaches.',
    category: 'Safety',
    kicker: 'Security',
    location: 'Trimbakeshwar',
    publishedAt: 'Jan 14, 2027 06:10 PM',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1560060938-16e6ba687352?auto=format&fit=crop&w=1200&q=82',
    imageAlt: 'Temple complex in India',
    caption: 'Temple approaches will use separate lanes for families, seniors, and emergency response.',
  },
  {
    slug: 'pilgrim-handbook',
    title: "Complete Pilgrim's Handbook for Nashik Kumbh Mela 2027",
    deck: 'A practical guide to snan dates, routes, accommodation, ghat etiquette, health support, and what to carry.',
    category: 'Guide',
    kicker: 'Essential',
    location: 'Nashik',
    publishedAt: 'Jan 14, 2027 11:00 AM',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=82',
    imageAlt: 'Pilgrims walking through an Indian heritage site',
    caption: 'A calmer visit begins with route planning, early arrival, and clear essentials.',
  },
  {
    slug: 'akhara-procession',
    title: 'Akharas and Their Role in the Grand Shahi Snan Procession',
    deck: 'A cultural explainer on the monastic orders, ceremonial sequence, and why the procession is central to Kumbh identity.',
    category: 'Stories',
    kicker: 'Culture',
    location: 'Godavari Ghats',
    publishedAt: 'Jan 13, 2027 05:20 PM',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1602216056096-3b47cc44d85f?auto=format&fit=crop&w=1200&q=82',
    imageAlt: 'A riverfront temple landscape in India',
    caption: 'The Shahi Snan procession combines ritual order, devotion, and centuries of living tradition.',
  },
];

export const snanDates = [
  { date: 'Jan 15', day: 'Mon', name: 'First Shahi Snan', note: 'Highest morning crowd expected at Ramkund and Kushavart.' },
  { date: 'Jan 28', day: 'Sun', name: 'Mauni Amavasya', note: 'Peak bathing day with extended shuttle and health services.' },
  { date: 'Feb 10', day: 'Fri', name: 'Basant Panchami Snan', note: 'Family-friendly windows recommended before noon.' },
  { date: 'Feb 21', day: 'Tue', name: 'Maha Shivaratri Snan', note: 'Temple approaches near Trimbakeshwar will be priority-controlled.' },
  { date: 'Mar 14', day: 'Fri', name: 'Concluding Ceremonies', note: 'Final rituals, cultural events, and return travel advisories.' },
];

export const visitGuides = [
  'Best ghats for first-time pilgrims',
  'How to reach Nashik by rail, road, and air',
  'Family and senior citizen safety checklist',
  'Where to stay near Ramkund, Panchavati, and Tapovan',
];

export const getStory = (slug: string) => stories.find((story) => story.slug === slug) ?? stories[0];
