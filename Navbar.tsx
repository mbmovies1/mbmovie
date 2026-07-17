import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '../context/StoreContext';
import { Search, Menu, X, Lock, Play, Film, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const { currentPath, setPath, movies, settings, isAdminLoggedIn, logoutAdmin } = useAppStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle clicking outside search dropdown to close it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter movies for search results
  const searchResults = searchQuery.trim()
    ? movies
        .filter((m) => m.title.toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 5)
    : [];

  const handleSearchSelect = (slug: string) => {
    setSearchQuery('');
    setIsSearchFocused(false);
    setPath('title-detail', slug);
  };

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'Movies', path: 'movies' },
    { name: 'Web Series', path: 'web-series' },
    { name: 'Other Products', path: 'other-products' },
    { name: 'Membership', path: 'membership' },
    { name: 'Reviews', path: 'reviews' },
    { name: 'About', path: 'about' },
    { name: 'Contact', path: 'contact' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060b1b]/95 backdrop-blur-md py-3 shadow-lg shadow-black/30 border-b border-blue-900/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div
            id="navbar-logo"
            onClick={() => setPath('home')}
            className="flex items-center cursor-pointer shrink-0"
          >
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
                MB <span className="text-[#FACC15]">MOVIES</span>
              </span>
              <span className="text-[9px] text-gray-400 tracking-widest uppercase font-semibold">
                WhatsApp Delivery
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => setPath(link.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#FACC15] bg-blue-950/40 border-b-2 border-[#FACC15] rounded-b-none'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Live Search and Admin Area */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Live Search Bar */}
            <div ref={searchRef} className="relative hidden sm:block w-48 md:w-64">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full bg-[#111936] text-white pl-9 pr-4 py-1.5 rounded-full text-xs border border-blue-900/40 focus:border-[#FACC15] focus:ring-1 focus:ring-[#FACC15] transition-all"
                />
                <Search className="absolute left-3 top-2 h-4 w-4 text-gray-400" />
              </div>

              {/* Instant suggestions dropdown */}
              {isSearchFocused && searchQuery.trim() && (
                <div className="absolute right-0 mt-2 w-72 bg-[#0d1530] border border-blue-900/50 rounded-xl shadow-2xl shadow-black overflow-hidden z-50">
                  <div className="p-2 border-b border-blue-950 text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                    Search Results ({searchResults.length})
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="max-h-80 overflow-y-auto">
                      {searchResults.map((m) => (
                        <div
                          key={m.id}
                          onClick={() => handleSearchSelect(m.slug)}
                          className="flex items-center p-2.5 hover:bg-blue-950/60 cursor-pointer transition-colors border-b border-blue-950/20"
                        >
                          <img
                            src={m.poster}
                            alt={m.title}
                            className="w-10 h-14 object-cover rounded-md border border-blue-900/30 mr-3 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-white truncate">{m.title}</h4>
                            <p className="text-[10px] text-gray-400 mt-0.5">{m.language} • {m.year}</p>
                            <span className="inline-block mt-1 bg-yellow-500/10 text-[#FACC15] text-[9px] px-1.5 py-0.5 rounded font-bold">
                              PKR {m.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No titles found for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Admin Login/Panel button */}
            {isAdminLoggedIn && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPath('admin')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    currentPath === 'admin'
                      ? 'bg-[#FACC15] text-[#0A1128] shadow-lg shadow-yellow-500/20'
                      : 'bg-blue-900/30 text-yellow-400 hover:bg-blue-900/50'
                  }`}
                >
                  <Lock className="h-3 w-3" />
                  Admin
                </button>
                <button
                  onClick={logoutAdmin}
                  title="Logout"
                  className="bg-red-950/20 text-red-400 hover:bg-red-950/50 p-1.5 rounded-lg border border-red-900/25 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden bg-blue-950/40 p-2 rounded-lg border border-blue-900/30 text-gray-300 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#060b1b] border-b border-blue-900/30 shadow-2xl z-50">
          <div className="px-4 py-3 space-y-1">
            {/* Mobile Search */}
            <div className="relative mb-3">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111936] text-white pl-9 pr-4 py-2 rounded-lg text-xs border border-blue-900/40"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              {searchQuery.trim() && (
                <div className="absolute left-0 mt-1 w-full bg-[#0d1530] border border-blue-900/50 rounded-lg shadow-xl overflow-hidden z-50 max-h-60 overflow-y-auto">
                  {searchResults.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => {
                        handleSearchSelect(m.slug);
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center p-2 hover:bg-blue-950/60 border-b border-blue-950/20"
                    >
                      <img
                        src={m.poster}
                        alt={m.title}
                        className="w-8 h-11 object-cover rounded mr-2"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-white truncate">{m.title}</h5>
                        <p className="text-[10px] text-gray-400">{m.language} • PKR {m.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Links */}
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => {
                    setPath(link.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#FACC15] bg-blue-950/60 border-l-4 border-[#FACC15]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
