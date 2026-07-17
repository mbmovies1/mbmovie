import React from 'react';
import { useAppStore } from '../context/StoreContext';
import { Star, MessageSquare, Play, ArrowLeft, Tv, ShieldAlert, Calendar, Disc, FileVideo } from 'lucide-react';
import MovieCard from './MovieCard';

export default function TitleDetailPage() {
  const { currentSlug, movies, setPath, settings, incrementClicks, addInquiry } = useAppStore();

  const movie = movies.find((m) => m.slug === currentSlug);

  if (!movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-black text-white">Title Not Found</h2>
        <p className="text-gray-400 mt-2 text-sm">The catalog item you are looking for does not exist or was deleted.</p>
        <button
          onClick={() => setPath('home')}
          className="mt-6 bg-[#FACC15] text-[#0A1128] font-black text-xs px-5 py-2.5 rounded-xl"
        >
          Return to Catalog Home
        </button>
      </div>
    );
  }

  // Related movies
  const relatedMovies = movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 4);

  const handleOrder = () => {
    incrementClicks(movie.id);
    addInquiry({
      type: movie.type,
      itemTitle: movie.title,
      price: movie.price,
      phone: 'WhatsApp Click',
    });

    const isSeries = movie.type === 'series';
    const message = `Assalam-o-Alaikum! I want to watch the ${
      isSeries ? 'Web Series' : 'Movie'
    }: "${movie.title}" (${movie.year}) in HD. Language: ${
      movie.language
    }. Please send me the payment details for PKR ${movie.price}.`;
    
    const cleanNum = settings.globalWhatsAppNumber.replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Mock cast for premium UI feel
  const mockCast = [
    { name: 'Humayun Saeed', character: 'Sher Khan', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80' },
    { name: 'Hamza Ali Abbasi', character: 'Noori Natt', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80' },
    { name: 'Mahira Khan', character: 'Mukhoo Jattni', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80' },
    { name: 'Fawad Khan', character: 'Maula Jatt', img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&q=80' }
  ];

  return (
    <div id="title-detail-wrapper" className="pt-20 pb-12">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button
          onClick={() => setPath(movie.type === 'series' ? 'web-series' : 'movies')}
          className="flex items-center gap-1.5 text-xs font-bold text-[#FACC15] hover:text-white transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {movie.type === 'series' ? 'Web Series' : 'Movies'}
        </button>
      </div>

      {/* Cinematic Banner Block */}
      <div className="relative w-full h-[320px] sm:h-[450px] overflow-hidden bg-slate-950">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover opacity-25 blur-sm scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-[#0a1128]/80 to-transparent" />
        
        {/* Absolute Centered Header Elements overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 sm:gap-8">
              
              {/* Overlapping Poster */}
              <div className="relative w-36 sm:w-56 aspect-[2/3] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-blue-900/40 shrink-0 z-10 hidden sm:block">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded shadow">
                  1080p HD
                </span>
              </div>

              {/* Title Info Header */}
              <div className="flex-1 space-y-3 z-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-blue-950/80 border border-blue-800/40 text-[#FACC15] text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full tracking-wider">
                    {movie.type === 'series' ? 'Web Series' : 'Full Movie'}
                  </span>
                  {movie.tags.map((tag) => (
                    <span key={tag} className="bg-rose-950/80 border border-rose-800/40 text-rose-400 text-[9px] uppercase font-bold px-2 py-0.5 rounded-full tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {movie.title}
                </h1>

                <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-gray-300">
                  <div className="flex items-center gap-1 text-[#FACC15] font-bold">
                    <Star className="h-4 w-4 fill-[#FACC15]" />
                    <span>{movie.rating.toFixed(1)} / 5</span>
                  </div>
                  <span>•</span>
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span>{movie.language}</span>
                  {movie.seasonsCount && (
                    <>
                      <span>•</span>
                      <span className="text-[#FACC15] font-semibold">{movie.seasonsCount} Complete Seasons</span>
                    </>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Main Content Info Rows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Synopsis, Tech Details, Cast */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Poster for Mobile View (Since hidden in hero) */}
            <div className="sm:hidden flex justify-center mb-6">
              <div className="relative w-48 aspect-[2/3] bg-neutral-900 rounded-2xl overflow-hidden shadow-xl border border-blue-900/30">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Synopsis */}
            <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-md">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5 border-l-2 border-[#FACC15] pl-2">
                Synopsis
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                {movie.synopsis}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-5">
                {movie.genres.map((g) => (
                  <span key={g} className="bg-blue-950 text-blue-300 border border-blue-900/40 text-[10px] px-2.5 py-1 rounded-lg font-semibold">
                    {g}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Specifications */}
            <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-md">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
                Technical Specifications
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="bg-[#111936] p-3.5 rounded-xl border border-blue-900/20 text-center">
                  <Tv className="h-5 w-5 text-blue-400 mx-auto mb-1.5" />
                  <span className="text-[10px] text-gray-500 block font-semibold uppercase leading-none">Resolution</span>
                  <span className="font-bold text-white mt-1 block">Full 1080p HD</span>
                </div>
                <div className="bg-[#111936] p-3.5 rounded-xl border border-blue-900/20 text-center">
                  <Calendar className="h-5 w-5 text-yellow-500 mx-auto mb-1.5" />
                  <span className="text-[10px] text-gray-500 block font-semibold uppercase leading-none">Released</span>
                  <span className="font-bold text-white mt-1 block">{movie.year}</span>
                </div>
                <div className="bg-[#111936] p-3.5 rounded-xl border border-blue-900/20 text-center">
                  <FileVideo className="h-5 w-5 text-emerald-400 mx-auto mb-1.5" />
                  <span className="text-[10px] text-gray-500 block font-semibold uppercase leading-none">File Size</span>
                  <span className="font-bold text-white mt-1 block">{movie.type === 'series' ? '800MB/ep' : '1.8 GB'}</span>
                </div>
                <div className="bg-[#111936] p-3.5 rounded-xl border border-blue-900/20 text-center">
                  <Disc className="h-5 w-5 text-rose-400 mx-auto mb-1.5" />
                  <span className="text-[10px] text-gray-500 block font-semibold uppercase leading-none">Host Provider</span>
                  <span className="font-bold text-white mt-1 block">Mega / GDrive</span>
                </div>
              </div>
            </div>

            {/* Cast & Crew list (Mock Pakistani Star Power) */}
            <div className="bg-[#0d1430] border border-blue-900/15 rounded-2xl p-6 shadow-md">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
                Starring Cast
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {mockCast.map((cast, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-blue-950/20 p-2.5 rounded-xl border border-blue-900/10">
                    <img
                      src={cast.img}
                      alt={cast.name}
                      className="w-10 h-10 rounded-full object-cover border border-blue-800/40"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate leading-tight">{cast.name}</p>
                      <p className="text-[10px] text-gray-400 truncate mt-0.5">{cast.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Checkout Pricing and Safe Delivery Warning */}
          <div className="space-y-6">
            
            {/* Purchase CTA Panel */}
            <div className="bg-[#0d1430] border-2 border-[#FACC15] rounded-3xl p-6 shadow-xl shadow-yellow-500/5 relative overflow-hidden">
              
              {/* Highlight background light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FACC15]/5 rounded-full blur-3xl" />
              
              <div className="text-center mb-6">
                <span className="text-[10px] font-black uppercase text-[#FACC15] tracking-widest block mb-1">
                  SECURE WHATSAPP ORDERING
                </span>
                <p className="text-2xl font-black text-white">PKR {movie.price}</p>
                <span className="text-xs text-emerald-400 font-bold block mt-0.5">
                  ✓ Instant Link Access Included
                </span>
              </div>

              {/* Order points */}
              <ul className="space-y-2 text-[11px] text-gray-300 border-t border-blue-950 pt-4 mb-6 leading-relaxed">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
                  <span>Permanent link lifetime cloud access</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
                  <span>No login, ads, or cookies required</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
                  <span>Direct play inside VLC/MX Player or browser</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
                  <span>Pay with Easypaisa, JazzCash, or Nayapay</span>
                </li>
              </ul>

              {/* Main Button */}
              <button
                onClick={handleOrder}
                className="w-full bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20 hover:scale-[1.02] transition-all"
              >
                <MessageSquare className="h-4 w-4 fill-[#0A1128]" />
                Get on WhatsApp Now
              </button>
            </div>

            {/* Helpline and trust banner */}
            <div className="bg-[#080d24] border border-blue-900/15 rounded-2xl p-5 space-y-3.5">
              <h4 className="text-xs font-black text-white uppercase tracking-wider">
                How It Works?
              </h4>
              <ol className="space-y-2.5 text-[11px] text-gray-400 leading-normal list-decimal pl-4">
                <li>Click <b>"Get on WhatsApp"</b> to start chat.</li>
                <li>Send pre-filled message of title choice.</li>
                <li>Our support sends Easypaisa / JazzCash payment numbers.</li>
                <li>Send screenshot of transfer of <b>PKR {movie.price}</b>.</li>
                <li>Receive premium, safe download/streaming cloud links immediately.</li>
              </ol>
            </div>

          </div>

        </div>

        {/* Related Titles Recommendations */}
        {relatedMovies.length > 0 && (
          <div className="mt-16 pt-8 border-t border-blue-950">
            <h3 className="text-lg font-black text-white tracking-tight mb-6">
              You May Also Like
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {relatedMovies.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
