import React, { useState } from 'react';
import { useAppStore } from '../context/StoreContext';
import { Movie, Category, MembershipPlan, Review, Inquiry, SiteSettings, OtherProduct } from '../types';
import {
  Lock, LayoutDashboard, Film, List, CreditCard, MessageSquare, ShoppingCart, Settings,
  Plus, Edit, Trash, Check, X, Star, Eye, MousePointer, ShieldAlert, FileSpreadsheet, Globe, EyeOff, ShoppingBag
} from 'lucide-react';

export default function AdminPanel() {
  const {
    movies, categories, plans, reviews, inquiries, settings, otherProducts, isAdminLoggedIn,
    loginAdmin, logoutAdmin, addMovie, editMovie, deleteMovie,
    addCategory, editCategory, deleteCategory,
    addPlan, editPlan, deletePlan,
    approveReview, rejectReview, deleteReview, toggleReviewTestimonial,
    updateInquiryStatus, deleteInquiry, updateSettings, changeAdminPassword,
    addOtherProduct, editOtherProduct, deleteOtherProduct
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'catalog' | 'categories' | 'plans' | 'reviews' | 'inquiries' | 'settings' | 'products'>('dashboard');
  
  // Login State
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Password change states
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState('');
  const [passwordErrorMsg, setPasswordErrorMsg] = useState('');

  // Other Products state
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<OtherProduct | null>(null);
  const [prodTitle, setProdTitle] = useState('');
  const [prodPrice, setProdPrice] = useState(300);
  const [prodDescription, setProdDescription] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [prodStatus, setProdStatus] = useState<'published' | 'draft'>('published');

  // Search & Filters state
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'movie' | 'series'>('all');
  const [bulkSelected, setBulkSelected] = useState<string[]>([]);

  // Editing modals / state
  const [movieFormOpen, setMovieFormOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [planFormOpen, setPlanFormOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);

  // Form states for Movies/WebSeries
  const [mTitle, setMTitle] = useState('');
  const [mType, setMType] = useState<'movie' | 'series'>('movie');
  const [mPoster, setMPoster] = useState('');
  const [mLanguage, setMLanguage] = useState('Urdu');
  const [mGenres, setMGenres] = useState<string[]>([]);
  const [mYear, setMYear] = useState(2024);
  const [mPrice, setMPrice] = useState(50);
  const [mSynopsis, setMSynopsis] = useState('');
  const [mSeasons, setMSeasons] = useState(1);
  const [mTags, setMTags] = useState<('new' | 'trending' | 'hot' | 'free')[]>([]);
  const [mStatus, setMStatus] = useState<'draft' | 'published'>('published');

  // Form states for Category
  const [cName, setCName] = useState('');
  const [cEmoji, setCEmoji] = useState('🎬');

  // Form states for Plan
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState(300);
  const [pDuration, setPDuration] = useState('1 Month');
  const [pSavings, setPSavings] = useState('');
  const [pBadge, setPBadge] = useState('');
  const [pFeatures, setPFeatures] = useState('');
  const [pCountdown, setPCountdown] = useState(24);

  // Duplicate Check warning
  const isDuplicateTitle = movies.some((m) => m.title.toLowerCase() === mTitle.toLowerCase() && m.id !== editingMovie?.id);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(loginPassword);
    if (success) {
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleMovieSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const movieData = {
      title: mTitle,
      type: mType,
      poster: mPoster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80',
      language: mLanguage,
      genres: mGenres,
      year: Number(mYear),
      price: Number(mPrice),
      synopsis: mSynopsis,
      seasonsCount: mType === 'series' ? Number(mSeasons) : undefined,
      tags: mTags,
      status: mStatus,
      rating: editingMovie ? editingMovie.rating : 4.8,
    };

    if (editingMovie) {
      editMovie({
        ...movieData,
        id: editingMovie.id,
        views: editingMovie.views,
        clicks: editingMovie.clicks,
        slug: editingMovie.slug,
      });
    } else {
      addMovie(movieData);
    }
    setMovieFormOpen(false);
    setEditingMovie(null);
    resetMovieForm();
  };

  const resetMovieForm = () => {
    setMTitle('');
    setMType('movie');
    setMPoster('');
    setMLanguage('Urdu');
    setMGenres([]);
    setMYear(2024);
    setMPrice(50);
    setMSynopsis('');
    setMSeasons(1);
    setMTags([]);
    setMStatus('published');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Maintain ideal aspect ratio for movie posters, max width 350px
          const MAX_WIDTH = 350;
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
            setMPoster(compressedBase64);
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const openEditMovie = (movie: Movie) => {
    setEditingMovie(movie);
    setMTitle(movie.title);
    setMType(movie.type);
    setMPoster(movie.poster);
    setMLanguage(movie.language);
    setMGenres(movie.genres);
    setMYear(movie.year);
    setMPrice(movie.price);
    setMSynopsis(movie.synopsis);
    setMSeasons(movie.seasonsCount || 1);
    setMTags(movie.tags);
    setMStatus(movie.status);
    setMovieFormOpen(true);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordErrorMsg('');
    setPasswordSuccessMsg('');

    if (newPasswordInput.length < 4) {
      setPasswordErrorMsg('Password must be at least 4 characters long.');
      return;
    }

    if (newPasswordInput !== confirmPasswordInput) {
      setPasswordErrorMsg('New passwords do not match.');
      return;
    }

    changeAdminPassword(newPasswordInput);
    setPasswordSuccessMsg('Admin password updated successfully!');
    setNewPasswordInput('');
    setConfirmPasswordInput('');
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      editCategory({ id: editingCategory.id, name: cName, emoji: cEmoji, slug: editingCategory.slug });
    } else {
      addCategory({ name: cName, emoji: cEmoji });
    }
    setCategoryFormOpen(false);
    setEditingCategory(null);
    setCName('');
    setCEmoji('🎬');
  };

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const planData = {
      name: pName,
      price: Number(pPrice),
      duration: pDuration,
      savings: pSavings || undefined,
      badge: pBadge || undefined,
      features: pFeatures.split('\n').filter((f) => f.trim() !== ''),
      countdownHours: Number(pCountdown),
    };

    if (editingPlan) {
      editPlan({ ...planData, id: editingPlan.id });
    } else {
      addPlan(planData);
    }
    setPlanFormOpen(false);
    setEditingPlan(null);
    setPName('');
    setPPrice(300);
    setPDuration('1 Month');
    setPSavings('');
    setPBadge('');
    setPFeatures('');
    setPCountdown(24);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      title: prodTitle,
      price: Number(prodPrice),
      description: prodDescription,
      image: prodImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
      status: prodStatus,
    };

    if (editingProduct) {
      editOtherProduct({ ...productData, id: editingProduct.id });
    } else {
      addOtherProduct(productData);
    }
    setProductFormOpen(false);
    setEditingProduct(null);
    resetProductForm();
  };

  const resetProductForm = () => {
    setProdTitle('');
    setProdPrice(300);
    setProdDescription('');
    setProdImage('');
    setProdStatus('published');
  };

  const openEditProduct = (product: OtherProduct) => {
    setEditingProduct(product);
    setProdTitle(product.title);
    setProdPrice(product.price);
    setProdDescription(product.description);
    setProdImage(product.image);
    setProdStatus(product.status);
    setProductFormOpen(true);
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          const MAX_WIDTH = 500;
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
            setProdImage(compressedBase64);
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleGenreSelection = (genre: string) => {
    if (mGenres.includes(genre)) {
      setMGenres(mGenres.filter((g) => g !== genre));
    } else {
      setMGenres([...mGenres, genre]);
    }
  };

  const toggleTagSelection = (tag: 'new' | 'trending' | 'hot' | 'free') => {
    if (mTags.includes(tag)) {
      setMTags(mTags.filter((t) => t !== tag));
    } else {
      setMTags([...mTags, tag]);
    }
  };

  const handleBulkPublish = () => {
    bulkSelected.forEach((id) => {
      const m = movies.find((mov) => mov.id === id);
      if (m) editMovie({ ...m, status: 'published' });
    });
    setBulkSelected([]);
  };

  const handleBulkDraft = () => {
    bulkSelected.forEach((id) => {
      const m = movies.find((mov) => mov.id === id);
      if (m) editMovie({ ...m, status: 'draft' });
    });
    setBulkSelected([]);
  };

  const handleBulkDelete = () => {
    bulkSelected.forEach((id) => deleteMovie(id));
    setBulkSelected([]);
  };

  const handleInquiryCSVExport = () => {
    let csvContent = 'data:text/csv;charset=utf-8,ID,Type,Item Title,Price,User Phone,Status,Timestamp\n';
    inquiries.forEach((inq) => {
      csvContent += `"${inq.id}","${inq.type}","${inq.itemTitle}",${inq.price},"${inq.phone}","${inq.status}","${inq.timestamp}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'mb_movies_whatsapp_inquiries.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto py-28 px-4">
        <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl p-8 shadow-2xl relative">
          <div className="text-center space-y-3 mb-6">
            <div className="bg-yellow-500/10 w-12 h-12 rounded-full flex items-center justify-center text-[#FACC15] mx-auto border border-yellow-500/20">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-black text-white">Admin Authentication</h2>
            <p className="text-xs text-gray-400">Please enter your super-admin key credentials to modify catalog data & settings.</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">Default Login Key *</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
              />
              <span className="text-[10px] text-gray-500 block mt-1.5">💡 Demo Password: <span className="font-bold text-yellow-500">admin123</span></span>
            </div>

            {loginError && (
              <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-center gap-2 text-[11px] text-red-400">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Incorrect credentials key. Access Denied.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <Check className="h-4 w-4" />
              Verify & Log In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Statistics calculation for Dashboard
  const totalMoviesCount = movies.filter((m) => m.type === 'movie').length;
  const totalSeriesCount = movies.filter((m) => m.type === 'series').length;
  const totalInquiriesCount = inquiries.length;
  const totalPendingReviewsCount = reviews.filter((r) => r.status === 'pending').length;
  const totalInquiriesValue = inquiries.reduce((sum, inq) => sum + inq.price, 0);

  // Filter catalog list
  const filteredCatalog = movies.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(catalogSearch.toLowerCase()) || m.language.toLowerCase().includes(catalogSearch.toLowerCase());
    const matchType = catalogFilter === 'all' || m.type === catalogFilter;
    return matchSearch && matchType;
  });

  return (
    <div id="admin-panel-wrapper" className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top welcome row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Lock className="h-6 w-6 text-[#FACC15]" />
              Super Admin Back-Office
            </h1>
            <p className="text-xs text-gray-400">Full control of catalog titles, WhatsApp orders, reviews, and colors.</p>
          </div>
          <button
            onClick={logoutAdmin}
            className="self-start sm:self-auto bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
          >
            Sign Out Session
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Navigation Sidebar Tabs */}
          <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4 h-fit space-y-1 shadow-lg">
            <span className="text-[10px] text-gray-500 uppercase font-black px-3 py-1.5 block tracking-wider">
              Control Menu
            </span>
            {[
              { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
              { id: 'catalog', label: 'Catalog Manager', icon: Film },
              { id: 'categories', label: 'Category Editor', icon: List },
              { id: 'plans', label: 'Membership Plans', icon: CreditCard },
              { id: 'reviews', label: 'Review Approvals', icon: MessageSquare, badge: totalPendingReviewsCount },
              { id: 'inquiries', label: 'WhatsApp Order Logs', icon: ShoppingCart },
              { id: 'products', label: 'Other Products Manager', icon: ShoppingBag },
              { id: 'settings', label: 'Site Customization', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge && tab.badge > 0 ? (
                    <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Core Content Box based on Tab */}
          <div className="lg:col-span-3 space-y-6">

            {/* TAB 1: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                
                {/* Stats cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4 text-center">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Total Movies</span>
                    <span className="text-3xl font-black text-white">{totalMoviesCount}</span>
                  </div>
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4 text-center">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Total Web-Series</span>
                    <span className="text-3xl font-black text-white">{totalSeriesCount}</span>
                  </div>
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4 text-center">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Order Queries</span>
                    <span className="text-3xl font-black text-white">{totalInquiriesCount}</span>
                  </div>
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4 text-center">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Total Valuation</span>
                    <span className="text-2xl font-black text-emerald-400 block truncate">PKR {totalInquiriesValue}</span>
                  </div>
                </div>

                {/* Popularity Metrics List */}
                <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
                    Title Performance List (Most Visited Catalog Items)
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-blue-950 text-gray-500 font-bold uppercase text-[10px] pb-2">
                          <th className="pb-3">Title Name</th>
                          <th className="pb-3 text-center">Clicks Tracked</th>
                          <th className="pb-3 text-center">Views</th>
                          <th className="pb-3 text-right">Unit Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {movies.slice(0, 4).map((mov) => (
                          <tr key={mov.id} className="border-b border-blue-950/40 hover:bg-white/5 transition-colors">
                            <td className="py-3 font-bold text-white">{mov.title}</td>
                            <td className="py-3 text-center font-mono font-bold text-yellow-500">{mov.clicks}</td>
                            <td className="py-3 text-center font-mono text-gray-400">{mov.views}</td>
                            <td className="py-3 text-right font-bold text-white">PKR {mov.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Quick Add shortcut panel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-5 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase">Add New Media Title</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Directly add a new Movie or Season link choice.</p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('catalog');
                        setMovieFormOpen(true);
                      }}
                      className="bg-[#FACC15] text-[#0A1128] font-black p-2.5 rounded-xl text-xs flex items-center gap-1 shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add Title
                    </button>
                  </div>
                  <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-5 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase">Pending Reviews Panel</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Approve pending reviews to build trust on homepage.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('reviews')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-black p-2.5 rounded-xl text-xs flex items-center gap-1 shrink-0"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Moderate ({totalPendingReviewsCount})
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: CATALOG MANAGEMENT */}
            {activeTab === 'catalog' && (
              <div className="space-y-6">
                
                {/* Search / Filters and Add Actions Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0d1430] border border-blue-900/15 rounded-2xl p-4">
                  <div className="flex flex-col sm:flex-row gap-3 flex-1">
                    <input
                      type="text"
                      placeholder="Filter by title..."
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      className="bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30"
                    />
                    <select
                      value={catalogFilter}
                      onChange={(e) => setCatalogFilter(e.target.value as any)}
                      className="bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30"
                    >
                      <option value="all">All Content Types</option>
                      <option value="movie">Movies Only</option>
                      <option value="series">Web-Series Only</option>
                    </select>
                  </div>
                  <button
                    onClick={() => {
                      resetMovieForm();
                      setEditingMovie(null);
                      setMovieFormOpen(true);
                    }}
                    className="bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-yellow-500/10"
                  >
                    <Plus className="h-4 w-4" />
                    New Title Entry
                  </button>
                </div>

                {/* Bulk Actions row */}
                {bulkSelected.length > 0 && (
                  <div className="bg-blue-950/80 border border-blue-800/40 rounded-xl p-3 flex items-center justify-between gap-4 text-xs">
                    <span className="font-bold text-blue-300">Selected {bulkSelected.length} items</span>
                    <div className="flex gap-2">
                      <button onClick={handleBulkPublish} className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded font-bold text-[10px]">
                        Publish All
                      </button>
                      <button onClick={handleBulkDraft} className="bg-yellow-600 hover:bg-yellow-700 text-white px-2.5 py-1 rounded font-bold text-[10px]">
                        Draft All
                      </button>
                      <button onClick={handleBulkDelete} className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded font-bold text-[10px]">
                        Delete All
                      </button>
                    </div>
                  </div>
                )}

                {/* Main list Table */}
                <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl overflow-hidden shadow-lg">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-[#111936] text-gray-400 font-bold uppercase text-[10px] border-b border-blue-950">
                          <th className="p-4 w-10">
                            <input
                              type="checkbox"
                              onChange={(e) => {
                                if (e.target.checked) setBulkSelected(filteredCatalog.map((c) => c.id));
                                else setBulkSelected([]);
                              }}
                              checked={bulkSelected.length === filteredCatalog.length && filteredCatalog.length > 0}
                            />
                          </th>
                          <th className="p-4">Title Info</th>
                          <th className="p-4 text-center">Type</th>
                          <th className="p-4 text-center">Price</th>
                          <th className="p-4 text-center">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-blue-950/40">
                        {filteredCatalog.map((m) => (
                          <tr key={m.id} className="hover:bg-white/5 transition-colors">
                            <td className="p-4">
                              <input
                                type="checkbox"
                                checked={bulkSelected.includes(m.id)}
                                onChange={() => {
                                  if (bulkSelected.includes(m.id)) setBulkSelected(bulkSelected.filter((id) => id !== m.id));
                                  else setBulkSelected([...bulkSelected, m.id]);
                                }}
                              />
                            </td>
                            <td className="p-4 flex items-center space-x-3">
                              <img src={m.poster} alt="" className="w-10 h-14 object-cover rounded border border-blue-900/30" referrerPolicy="no-referrer" />
                              <div>
                                <h4 className="font-bold text-white leading-tight">{m.title}</h4>
                                <p className="text-[10px] text-gray-400 mt-1">{m.language} • {m.year}</p>
                              </div>
                            </td>
                            <td className="p-4 text-center capitalize">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.type === 'series' ? 'bg-blue-950 text-blue-300' : 'bg-rose-950 text-rose-300'}`}>
                                {m.type}
                              </span>
                            </td>
                            <td className="p-4 text-center font-bold text-yellow-500">
                              PKR {m.price}
                            </td>
                            <td className="p-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.status === 'published' ? 'bg-emerald-950 text-emerald-400' : 'bg-neutral-800 text-neutral-400'}`}>
                                {m.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-1">
                              <button onClick={() => openEditMovie(m)} className="bg-blue-950 hover:bg-blue-900 text-blue-400 p-1.5 rounded border border-blue-900/35">
                                <Edit className="h-3.5 w-3.5" />
                              </button>
                              <button onClick={() => deleteMovie(m.id)} className="bg-red-950 hover:bg-red-900 text-red-400 p-1.5 rounded border border-red-900/35">
                                <Trash className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Form Modal overlay */}
                {movieFormOpen && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl">
                      
                      <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-5 border-b border-blue-900/20 flex justify-between items-center">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                          {editingMovie ? 'Edit Media Entry' : 'New Catalog Entry'}
                        </h3>
                        <button onClick={() => setMovieFormOpen(false)} className="text-gray-400 hover:text-white">✕</button>
                      </div>

                      <form onSubmit={handleMovieSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                        
                        {/* Duplicate Alert */}
                        {isDuplicateTitle && (
                          <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-xl flex items-center gap-2 text-xs text-yellow-400">
                            <ShieldAlert className="h-5 w-5 shrink-0" />
                            <span>Warning: A movie or web-series with this identical title already exists!</span>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Title Name *</label>
                            <input type="text" required value={mTitle} onChange={(e) => setMTitle(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Type *</label>
                            <select value={mType} onChange={(e) => setMType(e.target.value as any)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30">
                              <option value="movie">Full Movie</option>
                              <option value="series">Web-Series / Season</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="block text-[11px] text-gray-400 uppercase font-bold">Poster Image Cover *</label>
                          
                          {/* Beautiful Interactive Uploader Box for Mobile & Desktop Gallery selection */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            {/* Gallery File Upload Box */}
                            <div className="relative group">
                              <label className="block text-[9px] text-gray-500 uppercase font-black mb-1.5 tracking-wider">Option A: Upload From Gallery (موبائل گیلری سے اپلوڈ کریں)</label>
                              <div className="relative border-2 border-dashed border-blue-900/40 hover:border-[#FACC15]/40 bg-[#111936] hover:bg-blue-950/20 rounded-2xl p-4 transition-all flex flex-col items-center justify-center text-center cursor-pointer min-h-[110px]">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <div className="space-y-1.5 pointer-events-none">
                                  <div className="bg-blue-900/20 text-[#FACC15] p-2 rounded-full mx-auto w-fit">
                                    <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                  </div>
                                  <div>
                                    <span className="text-[11px] font-bold text-white block">Tap to Choose Photo</span>
                                    <span className="text-[9px] text-[#FACC15] block">گیلری سے تصویر منتخب کریں</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* External Web Link URL input */}
                            <div>
                              <label className="block text-[9px] text-gray-500 uppercase font-black mb-1.5 tracking-wider">Option B: Or Paste Image Address (URL)</label>
                              <div className="bg-[#111936] border border-blue-900/30 rounded-2xl p-4 flex flex-col justify-center min-h-[110px] space-y-2">
                                <span className="text-[10px] text-gray-400">If you already have a movie poster link from Google or IMDb:</span>
                                <input
                                  type="text"
                                  value={mPoster.startsWith('data:') ? '' : mPoster}
                                  onChange={(e) => setMPoster(e.target.value)}
                                  placeholder="Paste https://... link here"
                                  className="w-full bg-[#0a1128] text-white text-xs px-3 py-2 rounded-xl border border-blue-900/30 focus:border-[#FACC15] placeholder:text-gray-600"
                                />
                              </div>
                            </div>

                          </div>

                          {/* Loading/Uploaded Preview Cover Row */}
                          {mPoster && (
                            <div className="flex items-center gap-3.5 bg-[#111936] p-3 rounded-2xl border border-blue-900/35 shadow-inner">
                              <img src={mPoster} alt="Poster preview" className="w-12 h-18 object-cover rounded-xl border border-blue-900/30 shadow shrink-0" referrerPolicy="no-referrer" />
                              <div className="min-w-0 flex-1">
                                <span className="text-[11px] text-emerald-400 font-extrabold flex items-center gap-1">
                                  <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                                  ✓ Loaded and Optimized for Web
                                </span>
                                <span className="text-[10px] text-gray-500 block truncate mt-0.5">
                                  {mPoster.startsWith('data:') ? 'Gallery Image (Compressed JPEG Base64)' : mPoster}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setMPoster('')}
                                className="bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 font-extrabold text-[10px] px-3 py-1.5 rounded-xl border border-red-500/10 transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Language *</label>
                            <input type="text" required value={mLanguage} onChange={(e) => setMLanguage(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Release Year *</label>
                            <input type="number" required value={mYear} onChange={(e) => setMYear(Number(e.target.value))} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Price (PKR) *</label>
                            <input type="number" required value={mPrice} onChange={(e) => setMPrice(Number(e.target.value))} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                        </div>

                        {mType === 'series' && (
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Total Seasons *</label>
                            <input type="number" required value={mSeasons} onChange={(e) => setMSeasons(Number(e.target.value))} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                        )}

                        {/* Genres Multitag Select */}
                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Select Genres *</label>
                          <div className="flex flex-wrap gap-1.5">
                            {categories.map((c) => {
                              const selected = mGenres.includes(c.name);
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => toggleGenreSelection(c.name)}
                                  className={`text-[10px] px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                                    selected ? 'bg-blue-600 text-white border-blue-400' : 'bg-[#111936] text-gray-400 border-blue-900/30'
                                  }`}
                                >
                                  {c.emoji} {c.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Promo Tags */}
                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Promo Badges / Tags</label>
                          <div className="flex gap-2">
                            {(['new', 'trending', 'hot', 'free'] as const).map((tag) => {
                              const selected = mTags.includes(tag);
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={() => toggleTagSelection(tag)}
                                  className={`capitalize text-[10px] px-3 py-1 rounded-lg font-bold transition-all ${
                                    selected ? 'bg-rose-600 text-white' : 'bg-blue-950/40 text-gray-400 border border-blue-900/20'
                                  }`}
                                >
                                  {tag}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Synopsis Plot Detail *</label>
                          <textarea required rows={4} value={mSynopsis} onChange={(e) => setMSynopsis(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30 resize-none leading-relaxed" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Publish Status *</label>
                            <select value={mStatus} onChange={(e) => setMStatus(e.target.value as any)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30">
                              <option value="published">Published (Visible)</option>
                              <option value="draft">Draft (Hidden)</option>
                            </select>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black py-3 rounded-xl text-xs transition-all mt-4"
                        >
                          {editingMovie ? 'Update Entry Details' : 'Save New Catalog Item'}
                        </button>

                      </form>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 3: CATEGORY MANAGER */}
            {activeTab === 'categories' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div className="flex justify-between items-center border-b border-blue-950 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase">Category List</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Manage movie genres and emojis used for chip filters.</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingCategory(null);
                      setCName('');
                      setCEmoji('🎬');
                      setCategoryFormOpen(true);
                    }}
                    className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" /> Add Genre
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {categories.map((cat) => (
                    <div key={cat.id} className="bg-[#111936] border border-blue-900/20 p-4 rounded-xl flex justify-between items-center">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-xl">{cat.emoji}</span>
                        <span className="text-xs font-bold text-white">{cat.name}</span>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setEditingCategory(cat);
                            setCName(cat.name);
                            setCEmoji(cat.emoji);
                            setCategoryFormOpen(true);
                          }}
                          className="text-blue-400 hover:bg-blue-950/60 p-1.5 rounded"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => deleteCategory(cat.id)} className="text-red-400 hover:bg-red-950/60 p-1.5 rounded">
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {categoryFormOpen && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl">
                      <div className="bg-[#111936] p-4 border-b border-blue-950 flex justify-between items-center">
                        <span className="text-xs font-bold text-white uppercase">{editingCategory ? 'Edit Category' : 'New Category'}</span>
                        <button onClick={() => setCategoryFormOpen(false)} className="text-gray-400">✕</button>
                      </div>
                      <form onSubmit={handleCategorySubmit} className="p-5 space-y-4">
                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Name</label>
                          <input type="text" required value={cName} onChange={(e) => setCName(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                        </div>
                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Emoji Icon</label>
                          <input type="text" required value={cEmoji} onChange={(e) => setCEmoji(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-xl text-xs">
                          Save Genre
                        </button>
                      </form>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 4: MEMBERSHIP PLAN MANAGER */}
            {activeTab === 'plans' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div className="flex justify-between items-center border-b border-blue-950 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase">Membership VIP Tiers</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">CRUD operations on available packages, durations, and promo clocks.</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingPlan(null);
                      setPName('');
                      setPPrice(300);
                      setPDuration('1 Month');
                      setPSavings('');
                      setPBadge('');
                      setPFeatures('');
                      setPCountdown(24);
                      setPlanFormOpen(true);
                    }}
                    className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" /> Add Plan
                  </button>
                </div>

                <div className="space-y-4">
                  {plans.map((p) => (
                    <div key={p.id} className="bg-[#111936] border border-blue-900/20 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{p.name}</h4>
                          {p.badge && <span className="bg-yellow-500/10 text-yellow-400 text-[9px] px-1.5 py-0.5 rounded font-black uppercase">{p.badge}</span>}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Duration: {p.duration} • PKR {p.price} • {p.features.length} Features</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingPlan(p);
                            setPName(p.name);
                            setPPrice(p.price);
                            setPDuration(p.duration);
                            setPSavings(p.savings || '');
                            setPBadge(p.badge || '');
                            setPFeatures(p.features.join('\n'));
                            setPCountdown(p.countdownHours || 24);
                            setPlanFormOpen(true);
                          }}
                          className="bg-blue-950 text-blue-400 hover:bg-blue-900 p-2 rounded border border-blue-900/35"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => deletePlan(p.id)} className="bg-red-950 text-red-400 hover:bg-red-900 p-2 rounded border border-red-900/35">
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {planFormOpen && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
                      <div className="bg-[#111936] p-4 border-b border-blue-950 flex justify-between items-center">
                        <span className="text-xs font-bold text-white uppercase">{editingPlan ? 'Edit Membership Plan' : 'New Plan Entry'}</span>
                        <button onClick={() => setPlanFormOpen(false)} className="text-gray-400">✕</button>
                      </div>
                      <form onSubmit={handlePlanSubmit} className="p-5 space-y-4 max-h-[85vh] overflow-y-auto">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Plan Name *</label>
                            <input type="text" required value={pName} onChange={(e) => setPName(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Duration *</label>
                            <input type="text" required value={pDuration} onChange={(e) => setPDuration(e.target.value)} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Price (PKR) *</label>
                            <input type="number" required value={pPrice} onChange={(e) => setPPrice(Number(e.target.value))} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Savings Badge</label>
                            <input type="text" value={pSavings} onChange={(e) => setPSavings(e.target.value)} placeholder="e.g. Save 17%" className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Badge Type</label>
                            <input type="text" value={pBadge} onChange={(e) => setPBadge(e.target.value)} placeholder="e.g. Most Popular" className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Countdown Clocks (Hours) *</label>
                            <input type="number" required value={pCountdown} onChange={(e) => setPCountdown(Number(e.target.value))} className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Features Checklist (One per line) *</label>
                          <textarea required rows={5} value={pFeatures} onChange={(e) => setPFeatures(e.target.value)} placeholder="Access to daily 6-7 HD movies&#10;Priority Support" className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30 resize-none leading-relaxed" />
                        </div>

                        <button type="submit" className="w-full bg-[#FACC15] text-[#0A1128] font-black py-2.5 rounded-xl text-xs">
                          Save Plan
                        </button>
                      </form>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 5: REVIEW MODERATION */}
            {activeTab === 'reviews' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div>
                  <h3 className="text-sm font-bold text-white uppercase">Review Approvals</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Approve, reject, or pin submitted user reviews to the landing page carousel.</p>
                </div>

                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="bg-[#111936] border border-blue-900/20 p-4 rounded-xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-white">{rev.name} ({rev.city})</h4>
                            <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                              rev.status === 'approved' ? 'bg-emerald-950 text-emerald-400' : rev.status === 'rejected' ? 'bg-red-950 text-red-400' : 'bg-yellow-950 text-yellow-400'
                            }`}>
                              {rev.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 mt-1">Date: {rev.date} • Subject: {rev.movieTitle}</p>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`h-3.5 w-3.5 ${star <= rev.rating ? 'fill-[#FACC15] text-[#FACC15]' : 'text-gray-700'}`} />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-gray-300 italic">"{rev.comment}"</p>

                      <div className="flex justify-between items-center pt-2 border-t border-blue-950/40">
                        <label className="flex items-center gap-1.5 text-[10px] text-gray-400 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={rev.isTestimonial}
                            onChange={() => toggleReviewTestimonial(rev.id)}
                            className="rounded text-blue-600 focus:ring-0"
                          />
                          <span>Pin as Testimonial on Homepage</span>
                        </label>

                        <div className="flex gap-1">
                          {rev.status !== 'approved' && (
                            <button onClick={() => approveReview(rev.id)} className="bg-emerald-950 text-emerald-400 hover:bg-emerald-900 text-[10px] font-bold px-2 py-1 rounded border border-emerald-900/40 flex items-center gap-0.5">
                              <Check className="h-3 w-3" /> Approve
                            </button>
                          )}
                          {rev.status !== 'rejected' && (
                            <button onClick={() => rejectReview(rev.id)} className="bg-yellow-950 text-yellow-400 hover:bg-yellow-900 text-[10px] font-bold px-2 py-1 rounded border border-yellow-900/40 flex items-center gap-0.5">
                              <X className="h-3 w-3" /> Reject
                            </button>
                          )}
                          <button onClick={() => deleteReview(rev.id)} className="bg-red-950 text-red-400 hover:bg-red-900 p-1.5 rounded border border-red-900/40">
                            <Trash className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 6: WHATSAPP ORDER / INQUIRY TRACKING */}
            {activeTab === 'inquiries' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div className="flex justify-between items-center border-b border-blue-950 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase">Inquiry Logs</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Log of all "Watch Now" or "Membership" click requests for easy tracking.</p>
                  </div>
                  <button
                    onClick={handleInquiryCSVExport}
                    className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="h-4 w-4" /> Export to CSV
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#111936] text-gray-400 font-bold uppercase text-[10px] border-b border-blue-950">
                        <th className="p-4">Item Type</th>
                        <th className="p-4">Title / Plan Name</th>
                        <th className="p-4 text-center">Amount</th>
                        <th className="p-4 text-center">Time</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-950/40">
                      {inquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4 capitalize font-semibold">{inq.type}</td>
                          <td className="p-4 text-white font-bold">{inq.itemTitle}</td>
                          <td className="p-4 text-center text-[#FACC15] font-bold">PKR {inq.price}</td>
                          <td className="p-4 text-center text-gray-400 font-mono text-[10px]">{inq.timestamp}</td>
                          <td className="p-4 text-center">
                            <select
                              value={inq.status}
                              onChange={(e) => updateInquiryStatus(inq.id, e.target.value as any)}
                              className={`text-[10px] font-black px-2 py-0.5 rounded border ${
                                inq.status === 'Fulfilled' ? 'bg-emerald-950 border-emerald-900 text-emerald-400' : inq.status === 'Contacted' ? 'bg-blue-950 border-blue-900 text-blue-400' : 'bg-yellow-950 border-yellow-900 text-yellow-400'
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Fulfilled">Fulfilled</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button onClick={() => deleteInquiry(inq.id)} className="bg-red-950 hover:bg-red-900 text-red-400 p-1.5 rounded border border-red-900/35">
                              <Trash className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* TAB 7: SITE CUSTOMIZATION */}
            {activeTab === 'settings' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div>
                  <h3 className="text-sm font-bold text-white uppercase">Site Configuration Settings</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Live content editors, colors, and WhatsApp contact helpline settings.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Basic text configs */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Site Title Name</label>
                      <input
                        type="text"
                        value={settings.siteName}
                        onChange={(e) => updateSettings({ ...settings, siteName: e.target.value })}
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Global WhatsApp Helpline Number</label>
                      <input
                        type="text"
                        value={settings.globalWhatsAppNumber}
                        onChange={(e) => updateSettings({ ...settings, globalWhatsAppNumber: e.target.value })}
                        placeholder="+92 324 9089745"
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Support Email</label>
                      <input
                        type="email"
                        value={settings.contactEmail}
                        onChange={(e) => updateSettings({ ...settings, contactEmail: e.target.value })}
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">WhatsApp Channel URL (واٹس ایپ چینل لنک)</label>
                      <input
                        type="text"
                        value={settings.whatsappChannelUrl}
                        onChange={(e) => updateSettings({ ...settings, whatsappChannelUrl: e.target.value })}
                        placeholder="https://whatsapp.com/channel/..."
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">TikTok Profile URL</label>
                      <input
                        type="text"
                        value={settings.tiktokUrl}
                        onChange={(e) => updateSettings({ ...settings, tiktokUrl: e.target.value })}
                        placeholder="https://tiktok.com/@..."
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Contact Helpline Phone</label>
                      <input
                        type="text"
                        value={settings.contactPhone}
                        onChange={(e) => updateSettings({ ...settings, contactPhone: e.target.value })}
                        placeholder="+92 324 9089745"
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Theme Live Colors Picker</label>
                      <div className="grid grid-cols-2 gap-3 mt-1.5">
                        <div className="flex items-center gap-2 bg-[#111936] border border-blue-900/35 p-2 rounded-xl">
                          <input
                            type="color"
                            value={settings.primaryColor}
                            onChange={(e) => updateSettings({ ...settings, primaryColor: e.target.value })}
                            className="w-8 h-8 rounded border-none cursor-pointer"
                          />
                          <span className="text-[10px] text-gray-300 font-bold uppercase">Primary color</span>
                        </div>
                        <div className="flex items-center gap-2 bg-[#111936] border border-blue-900/35 p-2 rounded-xl">
                          <input
                            type="color"
                            value={settings.accentColor}
                            onChange={(e) => updateSettings({ ...settings, accentColor: e.target.value })}
                            className="w-8 h-8 rounded border-none cursor-pointer"
                          />
                          <span className="text-[10px] text-gray-300 font-bold uppercase">Accent Gold</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hero texts and alerts */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Hero Title Heading</label>
                      <input
                        type="text"
                        value={settings.heroTitle}
                        onChange={(e) => updateSettings({ ...settings, heroTitle: e.target.value })}
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1">Hero Subtitle Detail</label>
                      <textarea
                        rows={3}
                        value={settings.heroSub}
                        onChange={(e) => updateSettings({ ...settings, heroSub: e.target.value })}
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30 resize-none leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-[11px] text-gray-400 uppercase font-bold mb-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.announcementActive}
                          onChange={(e) => updateSettings({ ...settings, announcementActive: e.target.checked })}
                          className="rounded text-blue-600 focus:ring-0"
                        />
                        <span>Announcement Bar Active</span>
                      </label>
                      <input
                        type="text"
                        disabled={!settings.announcementActive}
                        value={settings.announcementText}
                        onChange={(e) => updateSettings({ ...settings, announcementText: e.target.value })}
                        className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30 disabled:opacity-40"
                      />
                    </div>
                  </div>

                </div>

                <div className="p-4 bg-blue-950/20 border border-blue-900/25 rounded-2xl flex items-start gap-2.5 text-[11px] text-gray-400 leading-normal">
                  <Globe className="h-5 w-5 text-[#FACC15] shrink-0" />
                  <span>
                    <b>Instant Live Apply:</b> Modifying settings, colors, alerts, and prices above updates the customer-facing views in real-time. No codebase rebuild is required.
                  </span>
                </div>

                {/* Change Admin Password Section */}
                <div className="border-t border-blue-900/20 pt-6 mt-6">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#FACC15]" />
                    Change Admin Password (ایڈمن پاسورڈ تبدیل کریں)
                  </h4>
                  <p className="text-[10px] text-gray-400 mb-4">You can update the password used to log in to this administrative panel.</p>
                  
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (!newPasswordInput) {
                      setPasswordErrorMsg('Password cannot be empty');
                      setPasswordSuccessMsg('');
                      return;
                    }
                    if (newPasswordInput !== confirmPasswordInput) {
                      setPasswordErrorMsg('Passwords do not match (پاسورڈ مماثل نہیں ہیں)');
                      setPasswordSuccessMsg('');
                      return;
                    }
                    changeAdminPassword(newPasswordInput);
                    setPasswordSuccessMsg('Password updated successfully! (پاسورڈ کامیابی کے ساتھ تبدیل ہو گیا)');
                    setPasswordErrorMsg('');
                    setNewPasswordInput('');
                    setConfirmPasswordInput('');
                  }} className="max-w-md space-y-4 bg-blue-950/10 p-5 rounded-2xl border border-blue-900/20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1">New Password (نیا پاسورڈ)</label>
                        <input
                          type="password"
                          required
                          value={newPasswordInput}
                          onChange={(e) => setNewPasswordInput(e.target.value)}
                          placeholder="Enter new password"
                          className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30 focus:border-[#FACC15]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1">Confirm Password</label>
                        <input
                          type="password"
                          required
                          value={confirmPasswordInput}
                          onChange={(e) => setConfirmPasswordInput(e.target.value)}
                          placeholder="Confirm new password"
                          className="w-full bg-[#111936] text-white text-xs px-3.5 py-2 rounded-xl border border-blue-900/30 focus:border-[#FACC15]"
                        />
                      </div>
                    </div>

                    {passwordSuccessMsg && (
                      <p className="text-emerald-400 text-xs font-bold">{passwordSuccessMsg}</p>
                    )}
                    {passwordErrorMsg && (
                      <p className="text-red-400 text-xs font-bold">{passwordErrorMsg}</p>
                    )}

                    <button
                      type="submit"
                      className="bg-[#FACC15] hover:bg-yellow-500 text-[#0a1128] font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-yellow-500/10 hover:shadow-yellow-500/20"
                    >
                      Update Password
                    </button>
                  </form>
                </div>

              </div>
            )}

            {/* TAB 8: OTHER PRODUCTS MANAGEMENT */}
            {activeTab === 'products' && (
              <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-lg space-y-6">
                
                <div className="flex justify-between items-center border-b border-blue-950 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase">Other Products Store Manager</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Manage premium accounts & licenses (Netflix, CapCut, Canva etc.) showing below Trial Movies.</p>
                  </div>
                  <button
                    onClick={() => {
                      resetProductForm();
                      setEditingProduct(null);
                      setProductFormOpen(true);
                    }}
                    className="bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-yellow-500/10"
                  >
                    <Plus className="h-4 w-4" />
                    Add Product (نیا پروڈکٹ)
                  </button>
                </div>

                {/* List Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {otherProducts.map((p) => (
                    <div
                      key={p.id}
                      className="bg-[#111936] border border-blue-900/30 p-4 rounded-2xl flex gap-4 hover:border-yellow-500/30 transition-all"
                    >
                      {/* Thumbnail with check for custom uploaded pictures */}
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-blue-950">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Info details */}
                      <div className="flex-grow flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-bold text-white truncate uppercase">{p.title}</h4>
                            <span className={`text-[9px] font-black px-2 py-0.5 rounded ${
                              p.status === 'published' ? 'bg-emerald-950 text-emerald-400' : 'bg-gray-800 text-gray-400'
                            }`}>
                              {p.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 line-clamp-2 mt-1 leading-normal">{p.description}</p>
                        </div>

                        <div className="flex items-center justify-between gap-4 mt-2">
                          <span className="text-xs font-black text-yellow-400 font-mono">PKR {p.price}</span>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => openEditProduct(p)}
                              className="bg-blue-900/40 hover:bg-blue-900/60 text-blue-300 p-1.5 rounded-lg border border-blue-800/30 transition-colors"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to delete this product?')) {
                                  deleteOtherProduct(p.id);
                                }
                              }}
                              className="bg-red-950/40 hover:bg-red-950/60 text-red-400 p-1.5 rounded-lg border border-red-900/30 transition-colors"
                            >
                              <Trash className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                  
                  {otherProducts.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 bg-blue-950/10 rounded-2xl border border-blue-900/10">
                      No products added yet. Click "Add Product" to get started!
                    </div>
                  )}
                </div>

                {/* PRODUCT DIALOG FORM */}
                {productFormOpen && (
                  <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-6">
                      
                      <div className="flex items-center justify-between border-b border-blue-950 pb-3">
                        <h3 className="text-sm font-black text-white uppercase">
                          {editingProduct ? 'Edit Digital Product' : 'Add New Digital Product'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setProductFormOpen(false)}
                          className="bg-blue-950 hover:bg-blue-900 text-gray-400 p-1.5 rounded-lg cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <form onSubmit={handleProductSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Product Title Name *</label>
                            <input
                              type="text"
                              required
                              value={prodTitle}
                              onChange={(e) => setProdTitle(e.target.value)}
                              placeholder="e.g. Netflix Private Screen"
                              className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30 focus:border-[#FACC15]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Price (PKR) *</label>
                            <input
                              type="number"
                              required
                              value={prodPrice}
                              onChange={(e) => setProdPrice(Number(e.target.value))}
                              placeholder="e.g. 450"
                              className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30 focus:border-[#FACC15]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Description Specs *</label>
                          <textarea
                            rows={3}
                            required
                            value={prodDescription}
                            onChange={(e) => setProdDescription(e.target.value)}
                            placeholder="Provide profile access details, guarantee terms, device limits etc."
                            className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30 resize-none leading-relaxed focus:border-[#FACC15]"
                          />
                        </div>

                        {/* Image file selector and preview block */}
                        <div className="space-y-3">
                          <label className="block text-[10px] text-gray-400 uppercase font-bold">Product Image / Thumbnail (پروڈکٹ کی تصویر) *</label>
                          
                          {/* Quick Select Presets */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] text-gray-500 font-bold block uppercase">Quick Presets (پہلے سے موجود تصاویر):</span>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                              {[
                                { name: 'Netflix', url: 'https://images.unsplash.com/photo-1574375927938-d5a98e8edd86?w=600&q=80' },
                                { name: 'CapCut', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80' },
                                { name: 'Canva', url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80' },
                                { name: 'Pubg', url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80' },
                                { name: 'Premium Key', url: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=600&q=80' }
                              ].map((preset) => (
                                <button
                                  key={preset.name}
                                  type="button"
                                  onClick={() => setProdImage(preset.url)}
                                  className={`p-1.5 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                                    prodImage === preset.url
                                      ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400 shadow shadow-yellow-500/10'
                                      : 'bg-blue-950/40 border-blue-900/20 text-gray-400 hover:text-white hover:border-blue-800'
                                  }`}
                                >
                                  <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-900">
                                    <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                                  </div>
                                  <span>{preset.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#111936] p-4 rounded-2xl border border-blue-900/20">
                            {/* Upload area */}
                            <div className="space-y-2">
                              <span className="text-[9px] text-gray-500 font-bold block uppercase">Option 1: Upload Image (تصویر اپ لوڈ کریں)</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleProductImageUpload}
                                className="w-full text-[10px] text-gray-400 file:bg-blue-600 file:text-white file:border-none file:px-3 file:py-1.5 file:rounded-lg file:text-[10px] file:font-bold file:mr-2 cursor-pointer file:cursor-pointer"
                              />
                            </div>
                            {/* Text URL area */}
                            <div className="space-y-1">
                              <span className="text-[9px] text-gray-500 font-bold block uppercase">Option 2: Direct Image URL (تصویر کا لنک)</span>
                              <input
                                type="text"
                                value={prodImage}
                                onChange={(e) => setProdImage(e.target.value)}
                                placeholder="Paste unsplash or external photo link"
                                className="w-full bg-[#0d1430] text-white text-[10px] px-3 py-2 rounded-xl border border-blue-900/30"
                              />
                            </div>
                          </div>
                          {prodImage && (
                            <div className="flex items-center gap-3 bg-blue-950/20 border border-blue-900/10 p-2.5 rounded-xl">
                              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-blue-950">
                                <img src={prodImage} alt="Product Preview" className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-grow min-w-0">
                                <span className="text-[10px] text-emerald-400 font-bold block">✓ Image Loaded Successfully!</span>
                                <span className="text-[9px] text-gray-400 truncate block">{prodImage.startsWith('data:') ? 'Base64 Encoded Image' : prodImage}</span>
                                <button type="button" onClick={() => setProdImage('')} className="text-[9px] text-red-400 underline font-bold uppercase mt-0.5 block">Remove image</button>
                              </div>
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Publishing Status *</label>
                          <select
                            value={prodStatus}
                            onChange={(e) => setProdStatus(e.target.value as any)}
                            className="w-full bg-[#111936] text-white text-xs px-3.5 py-2.5 rounded-xl border border-blue-900/30 focus:border-[#FACC15]"
                          >
                            <option value="published">Published (Active in Store)</option>
                            <option value="draft">Draft (Hidden)</option>
                          </select>
                        </div>

                        <div className="flex gap-3 pt-3 border-t border-blue-950">
                          <button
                            type="button"
                            onClick={() => setProductFormOpen(false)}
                            className="flex-1 bg-blue-950 hover:bg-blue-900 text-gray-300 font-bold text-xs py-3 rounded-xl border border-blue-900/30 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="flex-1 bg-[#FACC15] hover:bg-yellow-500 text-[#0A1128] font-black text-xs py-3 rounded-xl transition-all shadow-md shadow-yellow-500/15 cursor-pointer"
                          >
                            Save Product Profile
                          </button>
                        </div>
                      </form>

                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
