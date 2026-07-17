import React from 'react';
import { Movie } from '../types';
import { useAppStore } from '../context/StoreContext';
import { Star, MessageSquare, Play, Sparkles } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  key?: string;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { setPath, settings, incrementClicks, addInquiry } = useAppStore();

  const handleOrder = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card details click
    
    // Log click inquiry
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

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'new':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
      case 'trending':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
      case 'hot':
        return 'bg-rose-500/20 text-rose-400 border border-rose-500/30';
      case 'free':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div
      id={`movie-card-${movie.id}`}
      onClick={() => setPath('title-detail', movie.slug)}
      className="group card-3d bg-[#0d1430] rounded-2xl border border-blue-900/15 overflow-hidden shadow-md shadow-black/20 flex flex-col h-full cursor-pointer preserve-3d"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900 shrink-0 preserve-3d">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1430] via-transparent to-black/40 opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Quality Badges top left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 transition-transform duration-300 group-hover:translate-z-30 group-hover:translate-x-1 group-hover:translate-y-1">
          <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow shadow-black uppercase tracking-wider border border-blue-400/20">
            Full HD
          </span>
          {movie.seasonsCount && (
            <span className="bg-[#FACC15] text-[#0A1128] text-[9px] font-extrabold px-1.5 py-0.5 rounded shadow shadow-black uppercase tracking-wider">
              {movie.seasonsCount} {movie.seasonsCount > 1 ? 'Seasons' : 'Season'}
            </span>
          )}
        </div>

        {/* Rating and custom tags top right */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 z-10 transition-transform duration-300 group-hover:translate-z-30 group-hover:-translate-x-1 group-hover:translate-y-1">
          <div className="bg-black/60 backdrop-blur-md text-[#FACC15] text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow">
            <Star className="h-3 w-3 fill-[#FACC15] text-[#FACC15]" />
            <span>{movie.rating.toFixed(1)}</span>
          </div>
          {movie.tags.map((tag) => (
            <span key={tag} className={`text-[8px] uppercase font-black px-1.5 py-0.5 rounded shadow tracking-widest ${getTagColor(tag)}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Play button hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="bg-[#FACC15] text-[#0A1128] p-3.5 rounded-full shadow-lg shadow-yellow-500/30 hover:scale-110 transition-transform translate-z-30">
            <Play className="h-5 w-5 fill-[#0A1128]" />
          </div>
        </div>

        {/* Price tag over photo */}
        <div className="absolute bottom-3 left-3 z-10 bg-[#0d1430]/90 backdrop-blur-sm border border-blue-900/30 px-2 py-1 rounded-lg transition-transform duration-300 group-hover:translate-z-20 group-hover:translate-x-1">
          <span className="text-[10px] text-gray-400 block font-semibold leading-none">Price</span>
          <span className="text-xs font-black text-[#FACC15]">PKR {movie.price}</span>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-4 flex flex-col justify-between flex-1 preserve-3d">
        <div className="transition-transform duration-300 group-hover:translate-z-20">
          <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
            <span>{movie.language}</span>
            <span>{movie.year}</span>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-[#FACC15] transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
            {movie.synopsis}
          </p>
        </div>

        {/* Quick Order Action */}
        <div className="mt-4 pt-3 border-t border-blue-950 flex gap-2 transition-transform duration-300 group-hover:translate-z-30">
          <button
            onClick={handleOrder}
            className="flex-1 bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] text-xs font-black py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-yellow-500/10 flex items-center justify-center gap-1.5 transition-all btn-3d"
          >
            <MessageSquare className="h-3.5 w-3.5 fill-[#0A1128]" />
            Watch in PKR {movie.price}
          </button>
        </div>
      </div>
    </div>
  );
}
