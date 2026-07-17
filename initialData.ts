import { Movie, Category, MembershipPlan, Review, Inquiry, SiteSettings, OtherProduct } from '../types';

export const initialCategories: Category[] = [
  { id: 'cat-1', name: 'Action', emoji: '💥', slug: 'action' },
  { id: 'cat-2', name: 'Mystery & Crime', emoji: '🔍', slug: 'mystery-crime' },
  { id: 'cat-3', name: 'Hollywood Dubbed', emoji: '🎙️', slug: 'hollywood-dubbed' },
  { id: 'cat-4', name: 'Comedy', emoji: '😂', slug: 'comedy' },
  { id: 'cat-5', name: 'Sci-Fi & Thriller', emoji: '🕵️', slug: 'sci-fi-thriller' },
  { id: 'cat-6', name: 'Romance', emoji: '💖', slug: 'romance' },
  { id: 'cat-7', name: 'Horror', emoji: '👻', slug: 'horror' }
];

export const initialMovies: Movie[] = [
  {
    id: 'mov-1',
    title: 'The Legend of Maula Jatt',
    slug: 'the-legend-of-maula-jatt',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80',
    type: 'movie',
    language: 'Punjabi (with Urdu Subs)',
    genres: ['Action'],
    year: 2022,
    price: 50,
    synopsis: 'A classic story of revenge and redemption between Maula Jatt and Noori Natt, set in the rugged landscapes of traditional Punjab. An epic action film with breathtaking combat sequences and top-tier performances.',
    tags: ['trending', 'hot'],
    status: 'published',
    rating: 4.9,
    views: 1240,
    clicks: 432
  },
  {
    id: 'mov-2',
    title: 'Money Heist - Season 1-5 (Urdu Dubbed)',
    slug: 'money-heist-season-1-5',
    poster: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=600&q=80',
    type: 'series',
    language: 'Urdu Dubbed',
    genres: ['Action', 'Sci-Fi & Thriller', 'Mystery & Crime'],
    year: 2021,
    price: 100,
    synopsis: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain. Action-packed thriller now in full Urdu audio!',
    seasonsCount: 5,
    tags: ['new', 'trending', 'hot'],
    status: 'published',
    rating: 4.8,
    views: 2310,
    clicks: 984
  },
  {
    id: 'mov-3',
    title: 'Stranger Things - Season 1-4 (Hindi-Urdu)',
    slug: 'stranger-things-complete',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&q=80',
    type: 'series',
    language: 'Hindi-Urdu Audio',
    genres: ['Sci-Fi & Thriller'],
    year: 2022,
    price: 100,
    synopsis: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    seasonsCount: 4,
    tags: ['hot'],
    status: 'published',
    rating: 4.9,
    views: 1840,
    clicks: 562
  },
  {
    id: 'mov-4',
    title: 'Interstellar (Hindi-Urdu Dubbed)',
    slug: 'interstellar-hindi-urdu-dubbed',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    type: 'movie',
    language: 'Hindi-Urdu Dubbed',
    genres: ['Sci-Fi & Thriller'],
    year: 2014,
    price: 50,
    synopsis: 'When Earth faces an ecological collapse, a team of brave astronauts travels through a newly discovered wormhole in search of a new home for humanity, testing the limits of space, time, and parental love.',
    tags: ['trending'],
    status: 'published',
    rating: 4.7,
    views: 890,
    clicks: 245
  },
  {
    id: 'mov-5',
    title: 'Jawani Phir Nahi Ani 2',
    slug: 'jawani-phir-nahi-ani-2',
    poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&q=80',
    type: 'movie',
    language: 'Urdu',
    genres: ['Comedy', 'Romance'],
    year: 2018,
    price: 50,
    synopsis: 'A hilarious joyride featuring a group of friends who find themselves tangled in laugh-out-loud cross-border romance, comedic high-stakes misunderstandings, and ultimate entertainment.',
    tags: ['free'],
    status: 'published',
    rating: 4.6,
    views: 1450,
    clicks: 395
  },
  {
    id: 'mov-6',
    title: 'Loki - Full Season 1-2 (Hindi-Urdu)',
    slug: 'loki-season-1-2',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
    type: 'series',
    language: 'Hindi-Urdu',
    genres: ['Action', 'Sci-Fi & Thriller'],
    year: 2023,
    price: 100,
    synopsis: 'The mercurial villain Loki resumes his role as the God of Mischief in a thrilling post-Avengers: Endgame series taking place across timelines.',
    seasonsCount: 2,
    tags: ['hot', 'trending'],
    status: 'published',
    rating: 4.9,
    views: 3120,
    clicks: 1420
  },
  {
    id: 'mov-7',
    title: 'The Dark Knight (Urdu Audio)',
    slug: 'the-dark-knight-urdu',
    poster: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=600&q=80',
    type: 'movie',
    language: 'Hindi-Urdu Dubbed',
    genres: ['Action', 'Sci-Fi & Thriller'],
    year: 2008,
    price: 50,
    synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    tags: ['trending'],
    status: 'published',
    rating: 4.9,
    views: 980,
    clicks: 310
  },
  {
    id: 'mov-8',
    title: 'Sherdil - Pak Air Force Action',
    slug: 'sherdil-pak-air-force',
    poster: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80',
    type: 'movie',
    language: 'Urdu',
    genres: ['Action', 'Romance'],
    year: 2019,
    price: 50,
    synopsis: 'The heroic journey of a young, passionate flight lieutenant Haris as he overcomes internal challenges and external tensions to defend his nation in high-octane aerial dogfights.',
    tags: ['free'],
    status: 'published',
    rating: 4.5,
    views: 730,
    clicks: 120
  },
  {
    id: 'mov-9',
    title: 'The Conjuring (Hindi-Urdu Dubbed)',
    slug: 'the-conjuring-hindi-urdu',
    poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&q=80',
    type: 'movie',
    language: 'Hindi-Urdu Dubbed',
    genres: ['Horror'],
    year: 2013,
    price: 50,
    synopsis: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse. One of the scariest horror experiences of all time, now in dual audio.',
    tags: ['trending'],
    status: 'published',
    rating: 4.8,
    views: 1120,
    clicks: 340
  }
];

export const initialPlans: MembershipPlan[] = [
  {
    id: 'plan-1',
    name: '1 Month Membership',
    price: 300,
    duration: '1 Month',
    features: [
      'Access to daily 6-7 HD movies',
      'Latest web series catalog',
      'Priority WhatsApp Support',
      'No hidden charges',
      'Cancel anytime'
    ],
    countdownHours: 24
  },
  {
    id: 'plan-2',
    name: '3 Months Membership',
    price: 750,
    duration: '3 Months',
    savings: 'Save 17%',
    features: [
      'Access to daily 6-7 HD movies',
      'Latest web series catalog',
      'Priority WhatsApp Support',
      'No hidden charges',
      'Faster link deliveries'
    ],
    countdownHours: 48
  },
  {
    id: 'plan-3',
    name: '6 Months Membership',
    price: 1400,
    duration: '6 Months',
    savings: 'Save 22%',
    badge: 'Most Popular',
    features: [
      'Access to daily 6-7 HD movies',
      'Latest web series catalog',
      'Priority WhatsApp Support',
      'Custom title requests approved first',
      'Premium discord/channel access link'
    ],
    countdownHours: 72
  },
  {
    id: 'plan-4',
    name: '1 Year Membership',
    price: 2600,
    duration: '1 Year',
    savings: 'Save 28%',
    badge: 'Best Value',
    features: [
      'Full catalog permanent access',
      'Daily 6-7 high-bitrate HD uploads',
      'Dedicated personal WhatsApp agent',
      'Free requests of any vintage movies',
      'Family sharing (up to 3 devices)'
    ],
    countdownHours: 96
  },
  {
    id: 'plan-5',
    name: '2 Years Membership',
    price: 4000,
    duration: '2 Years',
    savings: 'Save 44%',
    badge: 'Mega Saver',
    features: [
      'Ultimate long-term budget choice',
      'Permanent priority support priority 1',
      'Daily uploads + archive requests',
      'Family sharing (up to 5 devices)',
      'Refundable within 7 days if unsatisfied'
    ],
    countdownHours: 120
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    movieTitle: 'The Legend of Maula Jatt',
    name: 'Ali Raza',
    city: 'Lahore',
    rating: 5,
    comment: 'Kamal ki quality hai! Bohat jaldi WhatsApp pe high quality link mil gaya. 100% recommended service for movie lovers in Pakistan.',
    status: 'approved',
    isTestimonial: true,
    date: '2026-07-12'
  },
  {
    id: 'rev-2',
    movieTitle: 'Money Heist - Season 1-5 (Urdu Dubbed)',
    name: 'Muhammad Usman',
    city: 'Karachi',
    rating: 5,
    comment: 'Money Heist ke saare episodes full HD audio ke sath hain. Delivery time sirf 2 minutes thaa. Fast service and extremely clean print quality!',
    status: 'approved',
    isTestimonial: true,
    date: '2026-07-14'
  },
  {
    id: 'rev-3',
    movieTitle: 'Stranger Things - Season 1-4 (Hindi-Urdu)',
    name: 'Ayesha Bibi',
    city: 'Islamabad',
    rating: 5,
    comment: 'Very professional. Customer service bohot tameez se guftagu karti hai. Complete collection of Stranger Things is in perfect 1080p resolution.',
    status: 'approved',
    isTestimonial: true,
    date: '2026-07-15'
  },
  {
    id: 'rev-4',
    movieTitle: 'Interstellar (Hindi-Urdu Dubbed)',
    name: 'Zainab Fatima',
    city: 'Rawalpindi',
    rating: 4,
    comment: 'Urdu dubbing bohot saaf hai aur video quality bohot clear hai. Ab main 1 Year membership plan lene ka soch rhi hu.',
    status: 'approved',
    isTestimonial: false,
    date: '2026-07-16'
  },
  {
    id: 'rev-5',
    name: 'Hamza Khan',
    city: 'Peshawar',
    rating: 5,
    comment: 'Bina kisi ad ya virus ke clean cloud links milte hain. Highly secure aur fast, PKR 300 to bohot sasta hai monthly plan!',
    status: 'approved',
    isTestimonial: true,
    date: '2026-07-10'
  }
];

export const initialInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    type: 'series',
    itemTitle: 'Money Heist - Season 1-5 (Urdu Dubbed)',
    price: 100,
    phone: '+923001234567',
    status: 'Fulfilled',
    timestamp: '2026-07-16 11:30'
  },
  {
    id: 'inq-2',
    type: 'movie',
    itemTitle: 'The Legend of Maula Jatt',
    price: 50,
    phone: '+923129876543',
    status: 'Contacted',
    timestamp: '2026-07-16 12:45'
  },
  {
    id: 'inq-3',
    type: 'membership',
    itemTitle: '6 Months Membership',
    price: 1400,
    phone: '+923455556677',
    status: 'Pending',
    timestamp: '2026-07-16 14:10'
  }
];

export const initialSiteSettings: SiteSettings = {
  siteName: 'MB Movies',
  tagline: 'Premium HD Entertainment • Delivered Instantly on WhatsApp',
  primaryColor: '#2563EB', // deep royal blue
  accentColor: '#FACC15', // golden yellow
  globalWhatsAppNumber: '+923249089745', // Standard Pakistan WhatsApp
  announcementActive: true,
  announcementText: '🎉 SPECIAL OFFER: Get any Movie for PKR 50 & complete Web Series for PKR 100 only! Delivered directly in HD via WhatsApp!',
  announcementBg: '#1E3A8A', // Dark Royal Blue
  heroTitle: 'Watch Ultimate Blockbuster Movies & Web Series on WhatsApp',
  heroSub: 'No slow streaming servers. No irritating ads. Just click, get direct secure Google Drive/Mega fast download links, and start watching immediately in Crystal Clear 1080p!',
  aboutText: 'MB Movies is Pakistan’s premium entertainment delivery catalog. We provide an exceptionally clean and safe viewing experience. Instead of hosting illegal streams that buffer constantly and contain malware, we host ultra-fast premium servers. When you request a movie, we deliver high-speed, direct links directly to your WhatsApp with one click.',
  whyChooseUs: [
    { id: 'why-1', title: 'Lightning Fast Delivery', description: 'Links are sent within 2 to 5 minutes of payment confirmation on WhatsApp.', icon: 'Zap' },
    { id: 'why-2', title: 'Ad-Free 1080p HD', description: 'Zero popups, redirect advertisements, or virus warnings. Clean direct links.', icon: 'Tv' },
    { id: 'why-3', title: 'Ultra Affordable', description: 'PKR 50 per movie or PKR 100 per full season is cheaper than any cinema or service.', icon: 'Banknote' },
    { id: 'why-4', title: 'WhatsApp Centered', description: 'No login required, no specialized app to install, or complex password setup.', icon: 'MessageSquare' },
    { id: 'why-5', title: 'Custom Title Requests', description: 'Want something not in our catalog? Just tell us and we will search and provide it.', icon: 'Search' },
    { id: 'why-6', title: '24/7 Dedicated Support', description: 'Our support team operates 24 hours to guide you with payments and download instructions.', icon: 'ShieldCheck' }
  ],
  contactEmail: 'support@mbmovies.com',
  contactPhone: '+92 324 9089745',
  tiktokUrl: 'https://tiktok.com/@mbmovies',
  whatsappChannelUrl: 'https://whatsapp.com/channel/0029VaMBMoviesChannel',
  footerText: '© 2026 MB Movies. All rights reserved. Built for entertainment lovers in Pakistan. Powered by WhatsApp.'
};

export const initialOtherProducts: OtherProduct[] = [
  {
    id: 'prod-1',
    title: 'Netflix Private Screen (Ultra HD)',
    price: 450,
    description: 'Get a private profile screen on a premium Netflix Ultra HD account. Works on mobile, tablet, laptop, or smart TV. 100% stable with pin-lock protection and full 30 days guarantee.',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8edd86?w=600&q=80',
    status: 'published'
  },
  {
    id: 'prod-2',
    title: 'CapCut Pro Premium (1 Month)',
    price: 300,
    description: 'Unlock all premium templates, VIP transitions, voiceover effects, green screen features, and cloud storage on CapCut. Fully activated premium subscription for professional video editing.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
    status: 'published'
  },
  {
    id: 'prod-3',
    title: 'Canva Pro Premium Lifetime Account',
    price: 600,
    description: 'Unlimited templates, brand kits, premium vectors, font uploads, and background removal tool. Added to your personal Canva account via official educational team invitation link.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
    status: 'published'
  }
];
