export interface Movie {
  id: string;
  title: string;
  slug: string;
  poster: string;
  type: 'movie' | 'series';
  language: string;
  genres: string[];
  year: number;
  price: number;
  synopsis: string;
  seasonsCount?: number;
  tags: ('new' | 'trending' | 'hot' | 'free')[];
  status: 'draft' | 'published';
  rating: number;
  views: number;
  clicks: number;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  slug: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  savings?: string;
  badge?: string;
  features: string[];
  countdownHours?: number; // hours for countdown timer
}

export interface Review {
  id: string;
  movieTitle?: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  isTestimonial: boolean;
  date: string;
}

export interface Inquiry {
  id: string;
  type: 'movie' | 'series' | 'membership' | 'custom' | 'product';
  itemTitle: string;
  price: number;
  phone: string;
  status: 'Pending' | 'Contacted' | 'Fulfilled';
  timestamp: string;
}

export interface OtherProduct {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string; // Base64 or URL
  status: 'published' | 'draft';
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  globalWhatsAppNumber: string;
  announcementActive: boolean;
  announcementText: string;
  announcementBg: string;
  heroTitle: string;
  heroSub: string;
  aboutText: string;
  whyChooseUs: { id: string; title: string; description: string; icon: string }[];
  contactEmail: string;
  contactPhone: string;
  tiktokUrl: string;
  whatsappChannelUrl: string;
  footerText: string;
}
