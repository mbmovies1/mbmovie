import React, { createContext, useContext, useState, useEffect } from 'react';
import { Movie, Category, MembershipPlan, Review, Inquiry, SiteSettings, OtherProduct } from '../types';
import {
  initialCategories,
  initialMovies,
  initialPlans,
  initialReviews,
  initialInquiries,
  initialSiteSettings,
  initialOtherProducts,
} from '../data/initialData';

interface AppStore {
  movies: Movie[];
  categories: Category[];
  plans: MembershipPlan[];
  reviews: Review[];
  inquiries: Inquiry[];
  settings: SiteSettings;
  otherProducts: OtherProduct[];
  currentPath: string;
  currentSlug: string | null;
  isAdminLoggedIn: boolean;
  
  setPath: (path: string, slug?: string | null) => void;
  addMovie: (movie: Omit<Movie, 'id' | 'views' | 'clicks' | 'slug'>) => void;
  editMovie: (movie: Movie) => void;
  deleteMovie: (id: string) => void;
  incrementClicks: (id: string) => void;
  
  addCategory: (category: Omit<Category, 'id' | 'slug'>) => void;
  editCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  
  addPlan: (plan: Omit<MembershipPlan, 'id'>) => void;
  editPlan: (plan: MembershipPlan) => void;
  deletePlan: (id: string) => void;
  
  addReview: (review: Omit<Review, 'id' | 'status' | 'isTestimonial' | 'date'>) => void;
  approveReview: (id: string) => void;
  rejectReview: (id: string) => void;
  deleteReview: (id: string) => void;
  toggleReviewTestimonial: (id: string) => void;
  
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'timestamp' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  deleteInquiry: (id: string) => void;
  
  addOtherProduct: (product: Omit<OtherProduct, 'id'>) => void;
  editOtherProduct: (product: OtherProduct) => void;
  deleteOtherProduct: (id: string) => void;
  
  updateSettings: (settings: SiteSettings) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  changeAdminPassword: (newPassword: string) => void;
}

const StoreContext = createContext<AppStore | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Load initial states
  const [movies, setMovies] = useState<Movie[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [otherProducts, setOtherProducts] = useState<OtherProduct[]>([]);
  
  // Routing & Admin state
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [currentSlug, setCurrentSlug] = useState<string | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [adminPassword, setAdminPassword] = useState<string>('admin123');

  useEffect(() => {
    // Check localStorage
    try {
      const storedMovies = localStorage.getItem('mb_movies');
      const storedCategories = localStorage.getItem('mb_categories');
      const storedPlans = localStorage.getItem('mb_plans');
      const storedReviews = localStorage.getItem('mb_reviews');
      const storedInquiries = localStorage.getItem('mb_inquiries');
      const storedSettings = localStorage.getItem('mb_settings');
      const storedAdmin = localStorage.getItem('mb_admin_logged');

      let initialLoadMovies = initialMovies;
      let initialLoadCategories = initialCategories;
      let initialLoadReviews = initialReviews;
      let initialLoadInquiries = initialInquiries;

      // Force-reset if legacy drama data exists in user's browser localStorage
      let needsReset = false;
      if (storedMovies) {
        try {
          const parsed = JSON.parse(storedMovies);
          if (Array.isArray(parsed) && parsed.some((m: any) => 
            m.title?.toLowerCase().includes('osman') || 
            m.title?.toLowerCase().includes('ertugrul') || 
            m.title?.toLowerCase().includes('parizaad')
          )) {
            needsReset = true;
          }
        } catch (err) {
          needsReset = true;
        }
      }

      if (storedCategories) {
        try {
          const parsedCats = JSON.parse(storedCategories);
          if (Array.isArray(parsedCats) && !parsedCats.some((c: any) => c.slug === 'horror')) {
            needsReset = true;
          }
        } catch (err) {
          needsReset = true;
        }
      }

      if (storedMovies && !needsReset) {
        setMovies(JSON.parse(storedMovies));
      } else {
        setMovies(initialLoadMovies);
        localStorage.setItem('mb_movies', JSON.stringify(initialLoadMovies));
      }

      if (storedCategories && !needsReset) {
        setCategories(JSON.parse(storedCategories));
      } else {
        setCategories(initialLoadCategories);
        localStorage.setItem('mb_categories', JSON.stringify(initialLoadCategories));
      }

      if (storedPlans) setPlans(JSON.parse(storedPlans));
      else {
        setPlans(initialPlans);
        localStorage.setItem('mb_plans', JSON.stringify(initialPlans));
      }

      if (storedReviews && !needsReset) {
        setReviews(JSON.parse(storedReviews));
      } else {
        setReviews(initialLoadReviews);
        localStorage.setItem('mb_reviews', JSON.stringify(initialLoadReviews));
      }

      if (storedInquiries && !needsReset) {
        setInquiries(JSON.parse(storedInquiries));
      } else {
        setInquiries(initialLoadInquiries);
        localStorage.setItem('mb_inquiries', JSON.stringify(initialLoadInquiries));
      }

      if (storedSettings) setSettings(JSON.parse(storedSettings));
      else {
        setSettings(initialSiteSettings);
        localStorage.setItem('mb_settings', JSON.stringify(initialSiteSettings));
      }

      const storedOtherProducts = localStorage.getItem('mb_other_products');
      if (storedOtherProducts) setOtherProducts(JSON.parse(storedOtherProducts));
      else {
        setOtherProducts(initialOtherProducts);
        localStorage.setItem('mb_other_products', JSON.stringify(initialOtherProducts));
      }

      const storedPassword = localStorage.getItem('mb_admin_password');
      if (storedPassword) {
        setAdminPassword(storedPassword);
      }

      if (storedAdmin) setIsAdminLoggedIn(JSON.parse(storedAdmin));
    } catch (e) {
      console.error('Error reading from localStorage', e);
      // Fallback
      setMovies(initialMovies);
      setCategories(initialCategories);
      setPlans(initialPlans);
      setReviews(initialReviews);
      setInquiries(initialInquiries);
      setSettings(initialSiteSettings);
      setOtherProducts(initialOtherProducts);
    }

    // Handle dynamic routing on load & navigation
    const syncRoute = () => {
      const pathname = window.location.pathname;
      if (pathname === '/admin' || pathname === '/admin/') {
        setCurrentPath('admin');
        setCurrentSlug(null);
        return;
      }

      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash) {
        if (hash.startsWith('title/')) {
          setCurrentPath('title-detail');
          setCurrentSlug(hash.split('/')[1] || null);
        } else if (hash === 'admin' || hash === 'admin/') {
          setCurrentPath('admin');
          setCurrentSlug(null);
        } else {
          setCurrentPath(hash);
          setCurrentSlug(null);
        }
      } else {
        setCurrentPath('home');
        setCurrentSlug(null);
      }
    };

    syncRoute();

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);

    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Update helper
  const saveState = (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const setPath = (path: string, slug: string | null = null) => {
    const pathname = window.location.pathname;

    // If currently on /admin, redirect browser to root with correct hash when leaving
    if ((pathname === '/admin' || pathname === '/admin/') && path !== 'admin') {
      if (path === 'title-detail' && slug) {
        window.location.href = `/#/title/${slug}`;
      } else {
        window.location.href = `/#/${path}`;
      }
      return;
    }

    setCurrentPath(path);
    setCurrentSlug(slug);
    if (path === 'title-detail' && slug) {
      window.location.hash = `#/title/${slug}`;
    } else {
      window.location.hash = `#/${path}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Movie Catalog Actions
  const addMovie = (movieData: Omit<Movie, 'id' | 'views' | 'clicks' | 'slug'>) => {
    const slug = movieData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newMovie: Movie = {
      ...movieData,
      id: `mov-${Date.now()}`,
      slug,
      views: 0,
      clicks: 0,
    };
    const updated = [newMovie, ...movies];
    setMovies(updated);
    saveState('mb_movies', updated);
  };

  const editMovie = (updatedMovie: Movie) => {
    const slug = updatedMovie.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const updated = movies.map((m) => (m.id === updatedMovie.id ? { ...updatedMovie, slug } : m));
    setMovies(updated);
    saveState('mb_movies', updated);
  };

  const deleteMovie = (id: string) => {
    const updated = movies.filter((m) => m.id !== id);
    setMovies(updated);
    saveState('mb_movies', updated);
  };

  const incrementClicks = (id: string) => {
    const updated = movies.map((m) => (m.id === id ? { ...m, clicks: m.clicks + 1, views: m.views + 1 } : m));
    setMovies(updated);
    saveState('mb_movies', updated);
  };

  // Category Actions
  const addCategory = (catData: Omit<Category, 'id' | 'slug'>) => {
    const slug = catData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newCat: Category = {
      ...catData,
      id: `cat-${Date.now()}`,
      slug,
    };
    const updated = [...categories, newCat];
    setCategories(updated);
    saveState('mb_categories', updated);
  };

  const editCategory = (updatedCat: Category) => {
    const slug = updatedCat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const updated = categories.map((c) => (c.id === updatedCat.id ? { ...updatedCat, slug } : c));
    setCategories(updated);
    saveState('mb_categories', updated);
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    saveState('mb_categories', updated);
  };

  // Plans Actions
  const addPlan = (planData: Omit<MembershipPlan, 'id'>) => {
    const newPlan: MembershipPlan = {
      ...planData,
      id: `plan-${Date.now()}`,
    };
    const updated = [...plans, newPlan];
    setPlans(updated);
    saveState('mb_plans', updated);
  };

  const editPlan = (updatedPlan: MembershipPlan) => {
    const updated = plans.map((p) => (p.id === updatedPlan.id ? updatedPlan : p));
    setPlans(updated);
    saveState('mb_plans', updated);
  };

  const deletePlan = (id: string) => {
    const updated = plans.filter((p) => p.id !== id);
    setPlans(updated);
    saveState('mb_plans', updated);
  };

  // Review Actions
  const addReview = (reviewData: Omit<Review, 'id' | 'status' | 'isTestimonial' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      status: 'pending', // Reviews go to moderation first
      isTestimonial: false,
      date: new Date().toISOString().split('T')[0],
    };
    const updated = [newReview, ...reviews];
    setReviews(updated);
    saveState('mb_reviews', updated);
  };

  const approveReview = (id: string) => {
    const updated = reviews.map((r) => (r.id === id ? { ...r, status: 'approved' as const } : r));
    setReviews(updated);
    saveState('mb_reviews', updated);
  };

  const rejectReview = (id: string) => {
    const updated = reviews.map((r) => (r.id === id ? { ...r, status: 'rejected' as const } : r));
    setReviews(updated);
    saveState('mb_reviews', updated);
  };

  const deleteReview = (id: string) => {
    const updated = reviews.filter((r) => r.id !== id);
    setReviews(updated);
    saveState('mb_reviews', updated);
  };

  const toggleReviewTestimonial = (id: string) => {
    const updated = reviews.map((r) => (r.id === id ? { ...r, isTestimonial: !r.isTestimonial } : r));
    setReviews(updated);
    saveState('mb_reviews', updated);
  };

  // Inquiries Actions
  const addInquiry = (inqData: Omit<Inquiry, 'id' | 'timestamp' | 'status'>) => {
    const date = new Date();
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    const newInq: Inquiry = {
      ...inqData,
      id: `inq-${Date.now()}`,
      status: 'Pending',
      timestamp: formattedDate,
    };
    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    saveState('mb_inquiries', updated);
  };

  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    const updated = inquiries.map((i) => (i.id === id ? { ...i, status } : i));
    setInquiries(updated);
    saveState('mb_inquiries', updated);
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter((i) => i.id !== id);
    setInquiries(updated);
    saveState('mb_inquiries', updated);
  };

  // Settings Actions
  const updateSettings = (updatedSettings: SiteSettings) => {
    setSettings(updatedSettings);
    saveState('mb_settings', updatedSettings);

    // Apply primary & accent colors dynamically via CSS variables if wanted
    document.documentElement.style.setProperty('--color-primary', updatedSettings.primaryColor);
    document.documentElement.style.setProperty('--color-accent', updatedSettings.accentColor);
  };

  // Other Products Actions
  const addOtherProduct = (productData: Omit<OtherProduct, 'id'>) => {
    const newProduct: OtherProduct = {
      ...productData,
      id: `prod-${Date.now()}`,
    };
    const updated = [newProduct, ...otherProducts];
    setOtherProducts(updated);
    saveState('mb_other_products', updated);
  };

  const editOtherProduct = (updatedProduct: OtherProduct) => {
    const updated = otherProducts.map((p) => (p.id === updatedProduct.id ? updatedProduct : p));
    setOtherProducts(updated);
    saveState('mb_other_products', updated);
  };

  const deleteOtherProduct = (id: string) => {
    const updated = otherProducts.filter((p) => p.id !== id);
    setOtherProducts(updated);
    saveState('mb_other_products', updated);
  };

  // Authentication
  const loginAdmin = (password: string): boolean => {
    if (password === adminPassword) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('mb_admin_logged', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.setItem('mb_admin_logged', 'false');
  };

  const changeAdminPassword = (newPassword: string) => {
    setAdminPassword(newPassword);
    localStorage.setItem('mb_admin_password', newPassword);
  };

  return (
    <StoreContext.Provider
      value={{
        movies,
        categories,
        plans,
        reviews,
        inquiries,
        settings,
        currentPath,
        currentSlug,
        isAdminLoggedIn,
        
        setPath,
        addMovie,
        editMovie,
        deleteMovie,
        incrementClicks,
        
        addCategory,
        editCategory,
        deleteCategory,
        
        addPlan,
        editPlan,
        deletePlan,
        
        addReview,
        approveReview,
        rejectReview,
        deleteReview,
        toggleReviewTestimonial,
        
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        
        otherProducts,
        addOtherProduct,
        editOtherProduct,
        deleteOtherProduct,
        
        updateSettings,
        loginAdmin,
        logoutAdmin,
        changeAdminPassword,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useAppStore must be used within a StoreProvider');
  }
  return context;
}
