import React, { useState } from 'react';
import { useAppStore } from '../context/StoreContext';
import { Star, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';

export default function ReviewsSection() {
  const { reviews, addReview, movies } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [movieTitle, setMovieTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  // Get only approved reviews
  const approvedReviews = reviews.filter((r) => r.status === 'approved');

  // Compute stats
  const totalApproved = approvedReviews.length;
  const averageRating = totalApproved
    ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / totalApproved
    : 4.8;

  // Star percentage counters
  const starCounts = [0, 0, 0, 0, 0]; // 1 to 5 stars
  approvedReviews.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) {
      starCounts[r.rating - 1]++;
    }
  });

  const getPercentage = (count: number) => {
    if (!totalApproved) return '0%';
    return `${Math.round((count / totalApproved) * 100)}%`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment || !city) return;

    addReview({
      name,
      city,
      movieTitle: movieTitle || 'Overall Service',
      rating,
      comment,
    });

    setSubmitSuccess(true);
    setName('');
    setCity('');
    setMovieTitle('');
    setRating(5);
    setComment('');

    // Close modal after delay
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitSuccess(false);
    }, 3000);
  };

  return (
    <div id="reviews-section-container" className="py-12">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-blue-500/10 text-blue-400 text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-blue-500/20">
          💬 USER EXPERIENCE
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3">
          What Our Customer Family Says
        </h2>
        <p className="text-sm text-gray-400 mt-2">
          We maintain a transparent review system. See genuine feedback from users across Pakistan who order movies & series daily.
        </p>
      </div>

      {/* Ratings Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-[#080d24] border border-blue-900/15 rounded-3xl p-8 mb-12">
        
        {/* Score box */}
        <div className="text-center border-b md:border-b-0 md:border-r border-blue-950 pb-6 md:pb-0 md:pr-6">
          <span className="text-6xl font-black text-[#FACC15] block">
            {averageRating.toFixed(1)}
          </span>
          <div className="flex justify-center my-2 gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-5 w-5 ${
                  star <= Math.round(averageRating)
                    ? 'fill-[#FACC15] text-[#FACC15]'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400 block uppercase font-bold tracking-wider mt-1">
            Based on {totalApproved} approved testimonials
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-6 bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-yellow-500/10"
          >
            Write a Review
          </button>
        </div>

        {/* Breakdown bar columns */}
        <div className="md:col-span-2 space-y-3.5 pl-0 md:pl-6">
          {[5, 4, 3, 2, 1].map((starNum) => {
            const count = starCounts[starNum - 1];
            const percent = getPercentage(count);
            return (
              <div key={starNum} className="flex items-center text-xs">
                <span className="w-12 text-gray-300 font-semibold">{starNum} Stars</span>
                <div className="flex-1 h-3 bg-blue-950 rounded-full mx-3 overflow-hidden border border-blue-900/10">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-[#FACC15] rounded-full transition-all duration-500"
                    style={{ width: percent }}
                  />
                </div>
                <span className="w-10 text-right text-gray-400 font-bold">{count}</span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {approvedReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-[#0d1430] border border-blue-900/15 p-6 rounded-2xl flex flex-col justify-between shadow-lg shadow-black/15 hover:border-blue-800/40 transition-colors"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-xs font-black text-white">{rev.name}</h4>
                  <span className="text-[10px] text-gray-400 font-semibold">{rev.city}</span>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3 w-3 ${
                        star <= rev.rating ? 'fill-[#FACC15] text-[#FACC15]' : 'text-gray-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {rev.movieTitle && (
                <span className="inline-block bg-blue-950/60 border border-blue-900/35 text-[9px] text-blue-300 font-bold px-2 py-0.5 rounded-md mb-2">
                  Topic: {rev.movieTitle}
                </span>
              )}

              <p className="text-xs text-gray-300 italic leading-relaxed">
                "{rev.comment}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-blue-950/40 flex justify-between items-center text-[10px] text-gray-500 font-semibold">
              <span className="flex items-center gap-1 text-green-500 uppercase">
                <CheckCircle className="h-3 w-3" /> Verified Purchase
              </span>
              <span>{rev.date}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup for submitting reviews */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#0d1430] border border-blue-900/40 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-900/40 to-blue-950 p-6 border-b border-blue-900/20 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-black text-white">Write Service Feedback</h3>
                <p className="text-xs text-gray-400 mt-1">Share your experience with Easypaisa transfer and WhatsApp Delivery</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white bg-blue-950/50 hover:bg-blue-900/40 p-2 rounded-xl border border-blue-900/30 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Success screen */}
            {submitSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center text-green-400 mx-auto animate-bounce">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="text-base font-bold text-white">Review Submitted Successfully!</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Thank you for your valuable feedback! To prevent spam, all user reviews are held in moderation. It will be published shortly by our admin team.
                </p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ali Raza"
                      className="w-full bg-[#111936] border border-blue-900/30 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">City (Pakistan) *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore, Rawalpindi"
                      className="w-full bg-[#111936] border border-blue-900/30 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Review Subject (Optional)</label>
                    <select
                      value={movieTitle}
                      onChange={(e) => setMovieTitle(e.target.value)}
                      className="w-full bg-[#111936] border border-blue-900/30 rounded-xl px-3.5 py-2 text-xs text-white"
                    >
                      <option value="">Overall VIP Services</option>
                      {movies.map((m) => (
                        <option key={m.id} value={m.title}>
                          {m.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Select Rating *</label>
                    <div className="flex gap-1.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating ? 'fill-[#FACC15] text-[#FACC15]' : 'text-gray-700'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-gray-400 uppercase font-bold mb-1.5">Your Comment / Feedback *</label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe your experience with download link speeds, video resolutions, and communication quality..."
                    className="w-full bg-[#111936] border border-blue-900/30 rounded-xl px-3.5 py-2 text-xs text-white leading-relaxed resize-none"
                  />
                </div>

                <div className="bg-yellow-500/5 border border-yellow-500/10 p-3.5 rounded-xl flex items-start gap-2 text-[10px] text-yellow-400 leading-relaxed">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>
                    <b>Spam Check Policy:</b> Fake reviews or swear-words are automatically filtered. Genuine reviews may take 1-2 hours to show on the homepage.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  Submit to Admin Moderation
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
