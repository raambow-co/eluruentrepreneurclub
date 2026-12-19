export interface NavItem {
  label: string;
  href: string;
}

export interface CoreValue {
  title: string;
  description: string;
  accent: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
}

export interface BusinessCard {
  id: string;
  name: string;
  tagline: string;
  category: string;
  logo: string;
  founder: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  services: string[];
  accentColor: string;
}

export interface TimeSlot {
  id: string;
  day: string;
  time: string;
  timezone: string;
  isLastSpot?: boolean;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  category: string;
  accessLevel: 'open' | 'member' | 'core';
  date: string;
  time: string;
  venue: string;
  seatsLeft: number;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About Us', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Businesses', href: '#businesses' },
  { label: 'What We Stand For', href: '#stand-for' },
  { label: 'Join EEC', href: '#join' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Collaboration',
    description: 'Growing together through meaningful partnerships.',
    accent: '#1D63ED',
  },
  {
    title: 'Integrity',
    description: 'Building relationships founded on trust and transparency.',
    accent: '#10B981',
  },
  {
    title: 'Innovation',
    description: 'Encouraging fresh ideas and forward-thinking solutions.',
    accent: '#8B5CF6',
  },
  {
    title: 'Growth',
    description: 'Supporting continuous personal and professional development.',
    accent: '#F59E0B',
  },
  {
    title: 'Community',
    description: 'Creating a positive impact beyond individual businesses.',
    accent: '#EF4444',
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'networking',
    title: 'Business Networking',
    description:
      'Build meaningful connections with entrepreneurs and business professionals across diverse industries.',
  },
  {
    id: 'knowledge',
    title: 'Knowledge Sharing',
    description:
      'Exchange experiences, business insights and practical strategies.',
  },
  {
    id: 'development',
    title: 'Entrepreneurial Development',
    description:
      'Encourage aspiring entrepreneurs to explore opportunities and transform ideas into action.',
  },
  {
    id: 'collaboration',
    title: 'Business Collaboration',
    description:
      'Discover opportunities for partnerships, collective growth and innovation.',
  },
  {
    id: 'student',
    title: 'Student Empowerment',
    description:
      'Inspire the next generation through entrepreneurial awareness and industry interaction.',
  },
  {
    id: 'impact',
    title: 'Community Impact',
    description:
      'Contribute towards a stronger and more vibrant local business ecosystem.',
  },
];

export const BUSINESS_CARDS: BusinessCard[] = [
  {
    id: 'brand-1',
    name: 'Raambow',
    tagline: 'Growth Advisory & Business Acceleration',
    category: 'Business & Advisory',
    logo: '/brands/brand-1.png',
    founder: 'EEC Member Leadership',
    role: 'Managing Partner',
    location: 'Eluru, Andhra Pradesh',
    phone: '+91 98480 11001',
    email: 'hello@raambow.in',
    website: 'https://raambow.in',
    services: ['Growth Strategy', 'B2B Partnerships', 'Market Expansion'],
    accentColor: '#1D4ED8',
  },
  {
    id: 'brand-2',
    name: 'Arma. Flavour of Nature',
    tagline: 'Save Soil · Safe Food · Save Future',
    category: 'Agri & Organic Food',
    logo: '/brands/brand-2.png',
    founder: 'Arma Organics Team',
    role: 'Founder & Director',
    location: 'Eluru, Andhra Pradesh',
    phone: '+91 98480 22002',
    email: 'care@armafoods.in',
    website: 'https://armafoods.in',
    services: ['Organic Produce', 'Farm-to-Home Supply', 'Sustainable Farming'],
    accentColor: '#15803D',
  },
  {
    id: 'brand-3',
    name: 'TH Brand Makers',
    tagline: 'We Make Your Business A Brand',
    category: 'Branding & Marketing',
    logo: '/brands/brand-3.png',
    founder: 'TH Creative Studio',
    role: 'Brand Strategist',
    location: 'Eluru, Andhra Pradesh',
    phone: '+91 98480 33003',
    email: 'studio@thbrandmakers.in',
    website: 'https://thbrandmakers.in',
    services: ['Brand Identity', 'Digital Campaigns', 'Packaging & Print'],
    accentColor: '#DC2626',
  },
  {
    id: 'brand-4',
    name: 'Solar 6™',
    tagline: 'Clean & Reliable Solar Energy Solutions',
    category: 'Clean Energy',
    logo: '/brands/brand-4.png',
    founder: 'Solar 6 Engineering',
    role: 'CleanTech Lead',
    location: 'Eluru, Andhra Pradesh',
    phone: '+91 98480 44004',
    email: 'info@solar6energy.in',
    website: 'https://solar6energy.in',
    services: ['Rooftop Solar', 'Commercial Microgrids', 'Energy Audits'],
    accentColor: '#EA580C',
  },
  {
    id: 'brand-5',
    name: 'Power House',
    tagline: 'Building Strength, Infrastructure & Community',
    category: 'Infrastructure & Lifestyle',
    logo: '/brands/brand-5.png',
    founder: 'Power House Group',
    role: 'Director',
    location: 'Eluru, Andhra Pradesh',
    phone: '+91 98480 55005',
    email: 'connect@powerhouseeluru.in',
    website: 'https://powerhouseeluru.in',
    services: ['Commercial Spaces', 'Facility Solutions', 'Local Enterprise'],
    accentColor: '#C2410C',
  },
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'evt-sun-dec-20',
    title: 'EEC Morning Networking Meet',
    category: 'Open Community Meet',
    accessLevel: 'open',
    date: 'Sun, Dec 20',
    time: '8:00 AM – 9:30 AM IST',
    venue: 'EEC Chapter Hub, Eluru',
    seatsLeft: 24,
    description:
      'Start your Sunday connecting with ambitious entrepreneurs, business leaders, and aspiring innovators across Eluru.',
  },
  {
    id: 'evt-wed-official',
    title: 'Official Members Meet (Next Meet Plan)',
    category: 'Official Members Only',
    accessLevel: 'member',
    date: 'Wed, Dec 23',
    time: 'Next Meet Plan · Time TBA',
    venue: 'EEC Chapter Hub, Eluru',
    seatsLeft: 18,
    description:
      'Dedicated planning meet exclusively for recognized EEC official members to align on upcoming initiatives and collaborations.',
  },
  {
    id: 'evt-fri-core',
    title: 'Core Team Meet (Next Meet Plan)',
    category: 'Core Team Only',
    accessLevel: 'core',
    date: 'Fri, Dec 25',
    time: 'Next Meet Plan · Time TBA',
    venue: 'EEC Core Room, Eluru',
    seatsLeft: 10,
    description:
      'Restricted strategy session strictly for EEC core team members to finalize upcoming event plans, partnerships, and chapter operations.',
  },
];

export const OPEN_SLOTS: TimeSlot[] = [
  { id: 'slot-1', day: 'Tomorrow', time: '6:00 PM IST', timezone: '30 min · Member Intro', isLastSpot: true },
  { id: 'slot-2', day: 'Saturday', time: '11:00 AM IST', timezone: '30 min · Eluru Chapter Meet', isLastSpot: true },
  { id: 'slot-3', day: 'Next Monday', time: '7:00 PM IST', timezone: '30 min · Member Intro' },
  { id: 'slot-4', day: 'Next Wednesday', time: '6:30 PM IST', timezone: '30 min · Member Intro' },
];
