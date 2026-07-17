import React, { useState, useEffect } from 'react';
import { StoreProvider, useAppStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MovieCard from './components/MovieCard';
import MembershipPlans from './components/MembershipPlans';
import ReviewsSection from './components/ReviewsSection';
import TitleDetailPage from './components/TitleDetailPage';
import AdminPanel from './components/AdminPanel';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import FreeMoviesPage from './components/FreeMoviesPage';

import {
  Sparkles, Star, Zap, Tv, Banknote, ShieldCheck, Search,
  ArrowUp, MessageSquare, ChevronRight, Play, Award, SlidersHorizontal, ArrowRight
} from 'lucide-react';

function AppContent() {
  const { currentPath, setPath, movies, categories, settings, incrementClicks, addInquiry } = useAppStore();
  
  // Local homepage states
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);
  const [activeTypeFilter, setActiveTypeFilter] = useState<'all' | 'movie' | 'series'>('all');
  const [activeSort, setActiveSort] = useState<'newest' | 'trending' | 'rating' | 'a-z'>('newest');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Active Carousel index
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Filter out featured movies for carousel
  const carouselMovies = movies.filter((m) => m.tags.includes('trending')).slice(0, 3);

  useEffect(() => {
    // Carousel auto rotation timer
    if (carouselMovies.length === 0) return;
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselMovies.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [carouselMovies]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppFloating = () => {
    const message = `Assalam-o-Alaikum! I'm on your website and want to inquire about custom movies/memberships.`;
    const cleanNum = settings.globalWhatsAppNumber.replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Processing movies for home catalog listing
  const publishedMovies = movies.filter((m) => m.status === 'published');
  
  const processedMovies = publishedMovies
    .filter((m) => {
      const matchesCategory = !activeCategoryFilter || m.genres.includes(activeCategoryFilter);
      const matchesType = activeTypeFilter === 'all' || m.type === activeTypeFilter;
      const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            m.language.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesType && matchesSearch;
    })
    .sort((a, b) => {
      if (activeSort === 'newest') return b.year - a.year;
      if (activeSort === 'trending') return b.clicks - a.clicks;
      if (activeSort === 'rating') return b.rating - a.rating;
      if (activeSort === 'a-z') return a.title.localeCompare(b.title);
      return 0;
    });

  const loadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  // Trending Ranked Top 3
  const topTrending = publishedMovies
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 3);

  // Helper to map icon names from settings whyChooseUs to Lucide Icons
  const renderWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="h-6 w-6 text-yellow-500" />;
      case 'Tv': return <Tv className="h-6 w-6 text-blue-400" />;
      case 'Banknote': return <Banknote className="h-6 w-6 text-emerald-400" />;
      case 'MessageSquare': return <MessageSquare className="h-6 w-6 text-green-400" />;
      case 'Search': return <Search className="h-6 w-6 text-purple-400" />;
      case 'ShieldCheck': return <ShieldCheck className="h-6 w-6 text-rose-500" />;
      default: return <Sparkles className="h-6 w-6 text-yellow-400" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#0a1128] text-gray-200 antialiased selection:bg-[#FACC15] selection:text-[#0A1128]">
      
      {/* 1. Dynamic Announcement Bar */}
      {settings.announcementActive && (
        <div
          id="announcement-bar"
          className="bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900 border-b border-blue-800/40 py-2.5 px-4 text-center text-xs font-bold text-white relative z-50 mt-[73px]"
          style={{ backgroundColor: settings.announcementBg }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <span className="animate-pulse">🔥</span>
            <span>{settings.announcementText}</span>
          </div>
        </div>
      )}

      {/* 2. Sticky Navbar */}
      <Navbar />

      {/* 3. CORE ROUTING CONTROLLER PAGE DISPATCHER */}
      <main className={`flex-grow ${!settings.announcementActive ? 'mt-[73px]' : ''}`}>
        
        {/* VIEW A: HOMEPAGE CATALOG LANDING */}
        {currentPath === 'home' && (
          <div className="space-y-16">
            
            {/* HERO CAROUSEL CONTAINER */}
            {carouselMovies.length > 0 && (
              <div className="relative w-full h-[400px] sm:h-[550px] overflow-hidden bg-slate-950">
                
                {/* Active Slider */}
                <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
                  <img
                    src={carouselMovies[carouselIndex].poster}
                    alt={carouselMovies[carouselIndex].title}
                    className="w-full h-full object-cover opacity-30 blur-[2px] scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-[#0a1128]/80 to-transparent" />
                </div>

                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                      
                      {/* Left: Dynamic text values editable from settings */}
                      <div className="lg:col-span-3 space-y-4">
                        <div className="flex items-center space-x-2">
                          <span className="bg-[#FACC15] text-[#0A1128] text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md shadow-lg shadow-yellow-500/15">
                            VIP ENTERTAINMENT
                          </span>
                          <span className="bg-blue-600/10 text-blue-400 text-[10px] font-bold border border-blue-500/20 px-2 py-1 rounded-md">
                            ★ 4.9 Average Rating
                          </span>
                        </div>

                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight uppercase font-display">
                          {settings.heroTitle}
                        </h2>
                        
                        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
                          {settings.heroSub}
                        </p>

                        <div className="flex flex-wrap gap-3 pt-2">
                          <button
                            onClick={() => {
                              const el = document.getElementById('catalog-explore-head');
                              el?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] text-xs font-black py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-yellow-500/20 transition-all flex items-center gap-1.5 btn-3d"
                          >
                            <Play className="h-4 w-4 fill-[#0A1128]" />
                            Explore Collection
                          </button>
                          
                          <a
                            href={settings.whatsappChannelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-600 hover:bg-green-700 text-white text-xs font-black py-3 px-6 rounded-xl shadow-lg hover:shadow-green-500/20 transition-all flex items-center gap-1.5 cursor-pointer btn-3d"
                          >
                            <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24">
                              <path d="M12.004 2c-5.518 0-9.996 4.477-9.996 9.995 0 1.763.458 3.42 1.258 4.87L2 22l5.313-1.395c1.405.766 3.012 1.204 4.717 1.204 5.518 0 9.996-4.477 9.996-9.995 0-5.518-4.478-9.995-9.996-9.995zm.02 18.238c-1.572 0-3.045-.436-4.312-1.196l-.31-.184-3.21.843.858-3.127-.202-.32a8.214 8.214 0 0 1-1.258-4.394c0-4.54 3.692-8.23 8.235-8.23 4.54 0 8.231 3.69 8.231 8.23 0 4.54-3.69 8.23-8.231 8.23zm4.515-6.195c-.247-.124-1.463-.722-1.688-.804-.225-.082-.39-.124-.555.124-.165.247-.64.804-.784.969-.144.165-.29.185-.536.062-.247-.124-.94-.346-1.79-1.104-.66-.589-1.107-1.317-1.237-1.545-.13-.227-.014-.35.11-.473.111-.11.247-.29.37-.435.124-.144.166-.248.248-.413.082-.165.04-.31-.02-.433-.062-.124-.555-1.34-.76-1.835-.2-.48-.403-.414-.554-.422-.144-.008-.31-.008-.475-.008a.912.912 0 0 0-.66.309c-.227.248-.867.846-.867 2.064 0 1.219.886 2.394 1.01 2.56.124.165 1.74 2.656 4.215 3.723.589.254 1.048.406 1.406.52.592.188 1.13.161 1.557.098.475-.07 1.464-.6 1.67-.175.206-.577.206-1.072.144-1.155-.062-.083-.227-.124-.474-.247z"/>
                            </svg>
                            Join Channel
                          </a>
                        </div>

                        {/* Animated Counters and Stats widgets */}
                        <div className="grid grid-cols-3 gap-4 pt-6 max-w-md border-t border-blue-900/15 mt-6">
                          <div>
                            <span className="text-xl sm:text-2xl font-black text-white block">2,500+</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">HD Titles</span>
                          </div>
                          <div>
                            <span className="text-xl sm:text-2xl font-black text-white block">450+</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">Seasons</span>
                          </div>
                          <div>
                            <span className="text-xl sm:text-2xl font-black text-emerald-400 block">Active</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">24/7 Support</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Featured carousel movie card showcase */}
                      <div className="lg:col-span-2 hidden lg:flex justify-center perspective-1000">
                        <div className="relative w-72 aspect-[2/3] bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border-2 border-blue-800/40 group hover:border-yellow-400/50 transition-all duration-300 card-3d preserve-3d [transform:rotateY(-15deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] hover:scale-105">
                          <img
                            src={carouselMovies[carouselIndex].poster}
                            alt=""
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1430] via-transparent to-transparent opacity-80" />
                          <div className="absolute bottom-5 left-5 right-5 space-y-1.5 translate-z-30">
                            <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                              FEATURED
                            </span>
                            <h4 className="text-base font-bold text-white leading-tight">
                              {carouselMovies[carouselIndex].title}
                            </h4>
                            <p className="text-[10px] text-gray-300">
                              {carouselMovies[carouselIndex].language} • {carouselMovies[carouselIndex].year}
                            </p>
                            <button
                              onClick={() => setPath('title-detail', carouselMovies[carouselIndex].slug)}
                              className="text-[10px] text-yellow-400 hover:text-white font-extrabold flex items-center gap-1.5 pt-1 uppercase tracking-widest"
                            >
                              View Title Info <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Slider Dot Indicators */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2">
                  {carouselMovies.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCarouselIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        carouselIndex === i ? 'w-6 bg-[#FACC15]' : 'w-2 bg-blue-900/60'
                      }`}
                    />
                  ))}
                </div>

              </div>
            )}

            {/* BROWSE BY CATEGORIES: EMOJI CHIPS */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#0d1430] border border-blue-900/15 p-6 rounded-3xl shadow-xl space-y-4">
                <span className="text-[10px] text-[#FACC15] font-black uppercase tracking-widest block text-center">
                  ⚡ SELECT PREFERRED GENRE / COLLECTION
                </span>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    onClick={() => {
                      setActiveCategoryFilter(null);
                      // Scroll slightly down to grid
                      document.getElementById('catalog-explore-head')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                      activeCategoryFilter === null
                        ? 'bg-[#FACC15] text-[#0A1128] border-yellow-400'
                        : 'bg-blue-950/40 border-blue-900/20 text-gray-300 hover:text-white'
                    }`}
                  >
                    <span>🌐</span>
                    <span>All Collections</span>
                  </button>
                  {categories.map((cat) => {
                    const isActive = activeCategoryFilter === cat.name;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategoryFilter(cat.name);
                          document.getElementById('catalog-explore-head')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                          isActive
                            ? 'bg-blue-600 text-white border-blue-400 shadow shadow-blue-500/25'
                            : 'bg-blue-950/40 border-blue-900/20 text-gray-300 hover:text-white'
                        }`}
                      >
                        <span>{cat.emoji}</span>
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* HORIZONTAL SLIDING RANKED TRENDING LIST */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-1.5">
                    <Sparkles className="h-5 w-5 text-[#FACC15]" /> Top 3 Ranked Trending Choice
                  </h3>
                  <p className="text-[11px] text-gray-400">Our catalog items generating highest customer WhatsApp clicks this week.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {topTrending.map((mov, index) => (
                  <div
                    key={mov.id}
                    onClick={() => setPath('title-detail', mov.slug)}
                    className="bg-[#0d1430] hover:bg-blue-950/30 border border-blue-900/15 rounded-2xl p-4 flex items-center space-x-4 cursor-pointer hover:border-[#FACC15]/40 hover:-translate-y-1 transition-all"
                  >
                    <span className="text-4xl font-black text-yellow-500/40 font-mono italic shrink-0 w-8">
                      #{index + 1}
                    </span>
                    <img src={mov.poster} alt="" className="w-12 h-16 object-cover rounded border border-blue-900/30 shrink-0" referrerPolicy="no-referrer" />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{mov.title}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{mov.language} • {mov.year}</p>
                      <span className="inline-block mt-1 bg-yellow-500/15 text-[#FACC15] text-[9px] px-1.5 py-0.5 rounded font-black uppercase">
                        PKR {mov.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MAIN PORTFOLIO GRID & SORT BAR */}
            <div id="catalog-explore-head" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-950 pb-5">
                <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                    Explore Media Library
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    {activeCategoryFilter ? `Browsing category: ${activeCategoryFilter}` : 'Browse entire safe movie and series catalog collections'}
                  </p>
                </div>

                {/* Filter / Sort bar controls */}
                <div className="flex flex-wrap gap-2.5">
                  
                  {/* Search inner */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search title..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-[#0d1430] border border-blue-900/25 text-white text-xs px-3.5 pl-8 py-2 rounded-xl focus:border-[#FACC15] w-40 sm:w-48"
                    />
                    <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
                  </div>

                  {/* Type toggles */}
                  <div className="flex bg-[#0d1430] border border-blue-900/20 rounded-xl p-0.5">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'movie', label: 'Movies' },
                      { id: 'series', label: 'Series' }
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setActiveTypeFilter(type.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                          activeTypeFilter === type.id
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>

                  {/* Sort selections */}
                  <div className="flex bg-[#0d1430] border border-blue-900/20 rounded-xl p-0.5">
                    {[
                      { id: 'newest', label: 'Newest' },
                      { id: 'trending', label: 'Trending' },
                      { id: 'rating', label: 'Best Stars' },
                      { id: 'a-z', label: 'A-Z' }
                    ].map((sort) => (
                      <button
                        key={sort.id}
                        onClick={() => setActiveSort(sort.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                          activeSort === sort.id
                            ? 'bg-yellow-500 text-blue-950'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {sort.label}
                      </button>
                    ))}
                  </div>

                </div>
              </div>

              {/* Main responsive grid: 2 cols mobile -> 6 cols desktop */}
              {processedMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {processedMovies.slice(0, visibleCount).map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-500 bg-[#0d1430] rounded-3xl border border-blue-900/15">
                  <SlidersHorizontal className="h-10 w-10 text-blue-900/50 mx-auto mb-3" />
                  <p className="text-sm font-bold text-white uppercase">No titles match filters</p>
                  <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">Please adjust search characters, genre selection, or toggle content types.</p>
                </div>
              )}

              {/* Load More Pagination */}
              {processedMovies.length > visibleCount && (
                <div className="text-center pt-8">
                  <button
                    onClick={loadMore}
                    className="bg-blue-950 hover:bg-blue-900 text-[#FACC15] hover:text-white font-extrabold text-xs px-6 py-3 rounded-xl border border-blue-900/40 hover:border-yellow-400/30 shadow transition-all duration-300"
                  >
                    Load More Titles
                  </button>
                </div>
              )}

            </div>

            {/* WHY CHOOSE US SPECIFICATION SECTION (6 cards, editable!) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#080d24] border border-blue-900/15 rounded-3xl p-8 sm:p-12 shadow-xl space-y-12">
                
                <div className="text-center max-w-2xl mx-auto">
                  <span className="bg-blue-500/10 text-blue-400 text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-blue-500/20">
                    👑 THE ADVANTAGE
                  </span>
                  <h2 className="text-3xl font-black text-white tracking-tight mt-3">
                    Why Hundreds Choose Us Daily?
                  </h2>
                  <p className="text-xs text-gray-400 mt-2">
                    We completely bypass irritating video stream players. Enjoy high bitrate uncompressed direct clouds.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {settings.whyChooseUs.map((feat) => (
                    <div
                      key={feat.id}
                      className="bg-[#0d1430] border border-blue-900/10 p-6 rounded-2xl flex items-start gap-4 hover:border-[#FACC15]/20 transition-colors shadow shadow-black/10"
                    >
                      <div className="bg-[#111936] p-3 rounded-xl border border-blue-900/25 shrink-0">
                        {renderWhyIcon(feat.icon)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-black text-white uppercase tracking-wide">
                          {feat.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-normal">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* MEMBERSHIP PLANS */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <MembershipPlans />
            </div>

            {/* SUBMIT CUSTOM TITLE REQUESTS BRIEF PANEL */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#0d1430] border-2 border-[#FACC15]/30 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-full blur-2xl" />
                
                <span className="bg-[#FACC15]/10 text-[#FACC15] text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full">
                  🎬 SPECIFIC TITLE DEMAND?
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                  Can't Find Your Desired Movie Or Drama?
                </h3>
                <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed">
                  Submit a quick query of your requested name and year. We search all web database archives, verify full 1080p resolutions, dubs/subs, and send it to your WhatsApp!
                </p>
                
                <button
                  onClick={() => setPath('contact')}
                  className="bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] text-xs font-black px-6 py-3 rounded-xl shadow-lg shadow-yellow-500/10 transition-transform hover:scale-105"
                >
                  Send Custom Movie Request
                </button>
              </div>
            </div>

            {/* TESTIMONIALS REVIEWS */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ReviewsSection />
            </div>

          </div>
        )}

        {/* VIEW B: MOVIES PAGE LISTING */}
        {currentPath === 'movies' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 space-y-8">
            <div className="border-b border-blue-950 pb-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white uppercase">Movie Library Catalog</h1>
                <p className="text-xs text-gray-400 mt-1">Full 1080p HD Movies with clear Urdu & English dubbed streams.</p>
              </div>
              
              {/* Type-Filters in Movies page */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Filter movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#0d1430] border border-blue-900/25 text-white text-xs px-3.5 py-1.5 rounded-xl w-44"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
              {publishedMovies
                .filter((m) => m.type === 'movie' && m.title.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
          </div>
        )}

        {/* VIEW C: WEB SERIES PAGE LISTING */}
        {currentPath === 'web-series' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 space-y-8">
            <div className="border-b border-blue-950 pb-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white uppercase">Web Series & Seasons</h1>
                <p className="text-xs text-gray-400 mt-1">Complete seasons of Turkish series, Urdu dramas, and Netflix hits.</p>
              </div>
              <input
                type="text"
                placeholder="Filter series..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#0d1430] border border-blue-900/25 text-white text-xs px-3.5 py-1.5 rounded-xl w-44"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
              {publishedMovies
                .filter((m) => m.type === 'series' && m.title.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
          </div>
        )}

        {/* VIEW D: PREMIUM STORE & OTHER PRODUCTS */}
        {currentPath === 'other-products' && <FreeMoviesPage />}

        {/* VIEW E: MEMBERSHIP PLANS */}
        {currentPath === 'membership' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
            <MembershipPlans />
          </div>
        )}

        {/* VIEW F: REVIEWS FEEDBACK HUB */}
        {currentPath === 'reviews' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
            <ReviewsSection />
          </div>
        )}

        {/* VIEW G: ABOUT US */}
        {currentPath === 'about' && <AboutPage />}

        {/* VIEW H: CONTACT HELPDESK */}
        {currentPath === 'contact' && <ContactPage />}

        {/* VIEW I: MOVIE DETAIL DEEP VIEW */}
        {currentPath === 'title-detail' && <TitleDetailPage />}

        {/* VIEW J: BACK-OFFICE ADMIN CONTROL PANEL */}
        {currentPath === 'admin' && <AdminPanel />}

      </main>

      {/* 4. FOOTER */}
      <Footer />

      {/* 5. FLOATING ELEMENTS: WHATSAPP HELPDESK & BACK TO TOP */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3.5 z-40">
        
        {/* Back To Top */}
        {showScrollTop && (
          <button
            onClick={handleScrollTop}
            className="bg-[#0d1430] hover:bg-blue-900 text-[#FACC15] hover:text-white p-3 rounded-full shadow-lg border border-blue-800/40 hover:border-yellow-400/30 transition-all cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        {/* Sticky floating green WhatsApp button */}
        <button
          onClick={handleWhatsAppFloating}
          id="whatsapp-floating-trigger"
          title="Direct WhatsApp Support Helpline"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl shadow-green-500/20 hover:scale-110 active:scale-95 transition-all cursor-pointer border border-green-400/20"
        >
          <MessageSquare className="h-6 w-6 fill-white" />
        </button>

      </div>

    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
