export type ProjectCategory =
  | 'All'
  | 'Websites'
  | 'E-commerce'
  | '3D & Motion'
  | 'Service Platforms';

export interface ShowcaseProject {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  kicker: string;
  description: string;
  tags: string[];
  tone: string;
  image: string;
  featured: boolean;
  serviceMatch:
    | 'Web Design'
    | 'Web Development'
    | '3D Websites'
    | 'E-commerce Websites'
    | 'UI/UX Design';
}

export const PUBLIC_ASSETS = {
  markWhite: '/assets/aistudio/dexora-mark-white_998d450b.webp',
  markBlack: '/assets/aistudio/dexora-mark-black_2048afbd.webp',
  logoDark: '/assets/aistudio/logo-source-dark_82a46acd.png',
  logoLight: '/assets/aistudio/logo-source-light_df75045a.png',
  icon: '/favicon-32x32.png',
  mailbox: '/assets/aistudio/mailbox_d81e3d55.webp',
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Websites',
  'E-commerce',
  '3D & Motion',
  'Service Platforms',
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'devox',
    slug: 'devox',
    name: 'Devox',
    category: '3D & Motion',
    kicker: 'Creative Studio · 3D WebGL',
    description:
      'Editorial monochrome flagship anchored by a glossy real-time 3D orb centerpiece and choreographed typography.',
    tags: ['3D WebGL', 'Art Direction', 'Motion'],
    tone: '#e6e6e8',
    image: '/assets/aistudio/devox_32340941.webp',
    featured: true,
    serviceMatch: '3D Websites',
  },
  {
    id: 'aurel',
    slug: 'aurel',
    name: 'Aurel',
    category: 'E-commerce',
    kicker: 'Luxury Goods · Storefront',
    description:
      'Atmospheric dark commerce experience for fine watches, leather essentials, and signature fragrances.',
    tags: ['E-commerce', 'Luxury UI', 'Branding'],
    tone: '#141210',
    image: '/assets/aistudio/aurel_e11ed3ba.webp',
    featured: true,
    serviceMatch: 'E-commerce Websites',
  },
  {
    id: 'derofy',
    slug: 'derofy',
    name: 'Derofy',
    category: '3D & Motion',
    kicker: 'Digital Agency · Interactive 3D',
    description:
      'High-impact international agency website featuring orbiting 3D capability cards and bold crimson contrast.',
    tags: ['Three.js', 'Web Design', 'Full-Stack'],
    tone: '#180c12',
    image: '/assets/aistudio/derofy_9be579db.webp',
    featured: true,
    serviceMatch: '3D Websites',
  },
  {
    id: 'shalom-dental',
    slug: 'shalom-dental',
    name: 'Shalom Dental',
    category: 'Websites',
    kicker: 'Healthcare · New York City',
    description:
      'Trust-focused multi-location dental clinic platform designed around effortless free consultation booking.',
    tags: ['Web Design', 'Conversion', 'Local SEO'],
    tone: '#2c2f36',
    image: '/assets/aistudio/shalom-dental_41f3c2d4.webp',
    featured: true,
    serviceMatch: 'Web Design',
  },
  {
    id: 'socal-crash-law',
    slug: 'socal-crash-law',
    name: 'SoCal Crash Law',
    category: 'Websites',
    kicker: 'Legal · Southern California',
    description:
      'Commanding editorial law-firm landing experience engineered to capture high-value rideshare injury inquiries.',
    tags: ['Web Design', 'Lead Funnel', 'Copywriting'],
    tone: '#1a1b1d',
    image: '/assets/aistudio/socal-crash-law_a94b06e8.webp',
    featured: false,
    serviceMatch: 'Web Design',
  },
  {
    id: 'fleet-fitout',
    slug: 'fleet-fitout',
    name: 'Fleet Fitout',
    category: 'E-commerce',
    kicker: 'Commercial Vehicles · Sydney',
    description:
      'Full-service van and ute fitout storefront combining online accessories shopping with rapid quote requests.',
    tags: ['E-commerce', 'Catalog UX', 'SEO'],
    tone: '#18181a',
    image: '/assets/aistudio/fleet-fitout_fc435e58.webp',
    featured: false,
    serviceMatch: 'E-commerce Websites',
  },
  {
    id: 'prositeplans',
    slug: 'prositeplans',
    name: 'Pro Site Plans',
    category: 'Service Platforms',
    kicker: 'Architecture · USA Permits',
    description:
      'Streamlined 24-hour site plan ordering storefront engineered for homeowners, builders, and permit offices.',
    tags: ['Service Platform', 'Checkout UX', 'Web Dev'],
    tone: '#1a3656',
    image: '/assets/aistudio/prositeplans_17a7f03c.webp',
    featured: false,
    serviceMatch: 'Web Development',
  },
  {
    id: 'keentel-engineering',
    slug: 'keentel-engineering',
    name: 'Keentel Engineering',
    category: 'Service Platforms',
    kicker: 'Power Infrastructure · USA',
    description:
      'Enterprise authority website for utility-scale electrical engineering, solar interconnection, and proposals.',
    tags: ['Corporate Web', 'Information Architecture', 'Performance'],
    tone: '#28323d',
    image: '/assets/aistudio/keentel-engineering_6bf6f33f.webp',
    featured: false,
    serviceMatch: 'Web Development',
  },
  {
    id: 'cedar-street-training',
    slug: 'cedar-street-training',
    name: 'Cedar Street Training',
    category: 'Websites',
    kicker: 'Fitness · Philadelphia',
    description:
      'High-energy personal training lead generation site pairing bold athletic typography with instant session booking.',
    tags: ['Lead Gen', 'Web Design', 'Mobile First'],
    tone: '#1d1c1b',
    image: '/assets/aistudio/cedar-street-training_be5514d9.webp',
    featured: false,
    serviceMatch: 'Web Design',
  },
  {
    id: 'mhcrafting',
    slug: 'mhcrafting',
    name: 'M&H Crafting',
    category: 'E-commerce',
    kicker: 'Artisan Gifts · Karachi',
    description:
      'Warm boutique storefront celebrating handcrafted personalized thread pens with custom ordering flows.',
    tags: ['E-commerce', 'Brand Story', 'UI/UX'],
    tone: '#efe9e0',
    image: '/assets/aistudio/mhcrafting_ce499007.webp',
    featured: false,
    serviceMatch: 'UI/UX Design',
  },
];

export const MOSAIC_COLORS = [
  '#ff5a1f', '#1f4bff', '#f2f0ea', '#08080a', '#ffd43b', '#1f4bff', '#ff5a1f',
  '#08080a', '#ffd43b', '#ff7d3b', '#f2f0ea', '#1f4bff', '#08080a', '#ff5a1f',
  '#1f4bff', '#ffd43b', '#08080a', '#ff5a1f', '#f2f0ea', '#08080a', '#7f9bff',
  '#ff5a1f', '#1f4bff', '#08080a', '#ffd43b', '#f2f0ea', '#1f4bff', '#08080a',
  '#f2f0ea', '#08080a', '#ff5a1f', '#7f9bff', '#08080a', '#ffd43b', '#1f4bff',
  '#f2f0ea', '#ff5a1f', '#1f4bff', '#08080a', '#ff7d3b', '#ffd43b', '#f2f0ea',
  '#08080a', '#ff5a1f', '#ffd43b', '#08080a', '#1f4bff', '#f2f0ea', '#ff5a1f',
  '#1f4bff', '#08080a', '#f2f0ea', '#ff5a1f', '#ffd43b', '#08080a', '#1f4bff',
  '#ff5a1f', '#7f9bff', '#f2f0ea', '#1f4bff', '#08080a', '#ff5a1f', '#ffd43b',
  '#08080a', '#1f4bff', '#ff5a1f', '#f2f0ea', '#08080a', '#7f9bff', '#ff5a1f',
  '#ffd43b', '#08080a', '#1f4bff', '#f2f0ea', '#ff7d3b', '#1f4bff', '#08080a',
  '#f2f0ea', '#ff5a1f', '#ffd43b', '#08080a', '#1f4bff', '#f2f0ea', '#ff5a1f',
  '#1f4bff', '#ff5a1f', '#08080a', '#ffd43b', '#f2f0ea', '#08080a', '#1f4bff',
  '#ff5a1f', '#08080a', '#7f9bff', '#ffd43b', '#f2f0ea', '#1f4bff', '#ff5a1f',
];

export const STORY_PIXEL_LEFT = [
  '#ff5a1f', '#ff7d3b', '#ffd43b', '#f2f0ea', '#7f9bff', '#1f4bff',
  '#08080a', '#ff5a1f', '#ff5a1f', '#ffd43b', '#1f4bff', '#08080a',
  '#1f4bff', '#7f9bff', '#f2f0ea', '#ff5a1f', '#ff7d3b', '#ffd43b',
  '#ffd43b', '#ff5a1f', '#08080a', '#1f4bff', '#7f9bff', '#f2f0ea',
  '#f2f0ea', '#ffd43b', '#ff7d3b', '#08080a', '#ff5a1f', '#1f4bff',
  '#1f4bff', '#08080a', '#f2f0ea', '#ffd43b', '#1f4bff', '#ff5a1f',
];

export const STORY_PIXEL_RIGHT = [
  '#1f4bff', '#7f9bff', '#f2f0ea', '#ff5a1f', '#ffd43b',
  '#08080a', '#1f4bff', '#ff5a1f', '#ffd43b', '#f2f0ea',
  '#ff7d3b', '#08080a', '#7f9bff', '#1f4bff', '#ff5a1f',
  '#ffd43b', '#f2f0ea', '#ff5a1f', '#08080a', '#1f4bff',
];

export const SERVICE_PILLARS = [
  {
    key: 'design',
    tone: 'orange',
    title: 'Design & Identity',
    summary: 'Sharp visual worlds and brand marks built to stay memorable.',
    items: [
      'Brand Identity & Logos',
      'Art Direction',
      'UI/UX Systems',
      'Campaign Graphics',
    ],
    serviceMatch: 'Branding & Logo Design' as const,
  },
  {
    key: 'web',
    tone: 'blue',
    title: 'Web & E-commerce',
    summary: 'Fast, responsive websites and storefronts engineered to convert.',
    items: [
      'Custom Websites',
      'E-commerce Stores',
      'Full-Stack Engineering',
      'Performance & QA',
    ],
    serviceMatch: 'Web Development' as const,
  },
  {
    key: 'motion',
    tone: 'butter',
    title: '3D & Motion',
    summary: 'Tactile WebGL showcases and scroll storytelling that stand out.',
    items: [
      'Interactive 3D Websites',
      'Three.js & Shaders',
      'Scroll Choreography',
      'Micro-interactions',
    ],
    serviceMatch: '3D Websites' as const,
  },
  {
    key: 'growth',
    tone: 'ink',
    title: 'Growth & AI',
    summary: 'Search visibility and practical automations that save hours weekly.',
    items: [
      'Technical SEO & Schema',
      'Conversion Funnels',
      'AI Lead Workflows',
      'Custom Automations',
    ],
    serviceMatch: 'AI Automation' as const,
  },
] as const;

export interface ExpandedServiceItem {
  key: string;
  title: string;
  description: string;
  tone: 'orange' | 'blue' | 'butter' | 'ink';
  icon:
    | 'megaphone'
    | 'share'
    | 'box'
    | 'clapper'
    | 'video'
    | 'wand'
    | 'camera'
    | 'cpu';
  serviceMatch:
    | 'SEO & Digital Marketing'
    | '3D Websites'
    | 'Graphic Design'
    | 'AI Automation';
}

export const EXPANDED_SERVICES: ExpandedServiceItem[] = [
  {
    key: 'paid-ads',
    title: 'Paid Ads Management',
    description:
      'High-ROAS Meta, Google, and TikTok ad campaigns built around sharp creative testing, tracking, and profitable scaling.',
    tone: 'orange',
    icon: 'megaphone',
    serviceMatch: 'SEO & Digital Marketing',
  },
  {
    key: 'social-media',
    title: 'Social Media Management',
    description:
      'Consistent content calendars, brand-matched design, captions, and community engagement that turn followers into buyers.',
    tone: 'blue',
    icon: 'share',
    serviceMatch: 'SEO & Digital Marketing',
  },
  {
    key: '3d-modelling',
    title: '3D Modelling',
    description:
      'Clean, photorealistic product and architectural 3D models optimized for web, ads, packaging mockups, and e-commerce.',
    tone: 'butter',
    icon: 'box',
    serviceMatch: '3D Websites',
  },
  {
    key: '3d-animation',
    title: '3D Animation',
    description:
      'Dynamic 3D product reveals, flythroughs, and launch films engineered to stop thumbs on websites and social feeds.',
    tone: 'ink',
    icon: 'clapper',
    serviceMatch: '3D Websites',
  },
  {
    key: 'ugc-ads',
    title: 'UGC Ad Creation',
    description:
      'Scripted, authentic creator-style video ads designed with strong hooks and clear calls to action that convert cold traffic.',
    tone: 'orange',
    icon: 'video',
    serviceMatch: 'SEO & Digital Marketing',
  },
  {
    key: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Animated typography, logo stings, UI explainers, and brand loops that bring polish to product launches and reels.',
    tone: 'blue',
    icon: 'wand',
    serviceMatch: 'Graphic Design',
  },
  {
    key: 'creative-ad-production',
    title: 'Creative Ad Production',
    description:
      'Concept-to-cut ad production combining art direction, editing, sound design, and platform-ready variations built for performance.',
    tone: 'butter',
    icon: 'camera',
    serviceMatch: 'Graphic Design',
  },
  {
    key: 'ai-automation',
    title: 'AI Automation',
    description:
      'Custom lead triage, CRM syncing, instant follow-ups, and smart internal workflows that save hours of manual work every week.',
    tone: 'ink',
    icon: 'cpu',
    serviceMatch: 'AI Automation',
  },
];

export const MARQUEE_SERVICES = [
  { label: 'Web Design', tone: 'orange', serviceMatch: 'Web Design' as const },
  { label: 'Web Development', tone: 'blue', serviceMatch: 'Web Development' as const },
  { label: '3D Websites', tone: 'ink', serviceMatch: '3D Websites' as const },
  { label: 'Paid Ads Management', tone: 'orange', serviceMatch: 'SEO & Digital Marketing' as const },
  { label: 'Social Media Management', tone: 'blue', serviceMatch: 'SEO & Digital Marketing' as const },
  { label: '3D Modelling', tone: 'butter', serviceMatch: '3D Websites' as const },
  { label: '3D Animation', tone: 'ink', serviceMatch: '3D Websites' as const },
  { label: 'UGC Ad Creation', tone: 'paper', serviceMatch: 'SEO & Digital Marketing' as const },
  { label: 'Motion Graphics', tone: 'orange', serviceMatch: 'Graphic Design' as const },
  { label: 'Creative Ad Production', tone: 'blue', serviceMatch: 'Graphic Design' as const },
  { label: 'Branding & Logo Design', tone: 'butter', serviceMatch: 'Branding & Logo Design' as const },
  { label: 'UI/UX Design', tone: 'paper', serviceMatch: 'UI/UX Design' as const },
  { label: 'E-commerce Websites', tone: 'blue', serviceMatch: 'E-commerce Websites' as const },
  { label: 'Graphic Design', tone: 'orange', serviceMatch: 'Graphic Design' as const },
  { label: 'SEO & Digital Marketing', tone: 'ink', serviceMatch: 'SEO & Digital Marketing' as const },
  { label: 'AI Automation', tone: 'butter', serviceMatch: 'AI Automation' as const },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'What kinds of projects does Dexora Studio take on?',
    answer:
      'We design and build custom websites, interactive 3D experiences, e-commerce storefronts, brand identities, UI/UX systems, technical SEO setups, and practical AI automations for startups and international businesses.',
  },
  {
    question: 'How long does a typical website or brand project take?',
    answer:
      'Most marketing websites and landing pages ship in 2 to 4 weeks. Full-stack platforms, custom e-commerce stores, and bespoke 3D experiences usually take 4 to 8 weeks depending on scope and assets.',
  },
  {
    question: 'How do budgets and payments work?',
    answer:
      'Share your rough budget range in the brief form and we will reply with a clear fixed quote and milestone plan—typically 50% to start and 50% before final launch.',
  },
  {
    question: 'Will my 3D or animated website stay fast on mobile?',
    answer:
      'Yes. We optimize geometry, lazy-load heavy assets, respect reduced-motion settings, and tune layouts for mobile phones first so every page feels snappy without draining battery.',
  },
  {
    question: 'Do you work with international clients outside Pakistan?',
    answer:
      'Absolutely. Most of our clients are in the US, UK, Australia, and Europe. We communicate clearly via email and WhatsApp with regular staging previews.',
  },
  {
    question: 'Do you handle deployment and post-launch support?',
    answer:
      'Yes. We connect domains, configure analytics, verify technical SEO, and offer ongoing updates or retainers whenever your brand is ready for the next release.',
  },
] as const;
