import React from 'react';
import { useAppStore } from '../context/StoreContext';
import { MessageSquare, Phone, Mail, ChevronRight, Play, ExternalLink } from 'lucide-react';

export default function Footer() {
  const { setPath, settings, categories } = useAppStore();

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(`Hi ${settings.siteName}! I want to inquire about custom movies/membership plans.`);
    const cleanNum = settings.globalWhatsAppNumber.replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank');
  };

  return (
    <footer id="main-footer" className="bg-[#050814] border-t border-blue-900/30 text-gray-400 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand & Story */}
          <div className="space-y-4">
            <div onClick={() => setPath('home')} className="flex items-center cursor-pointer">
              <span className="text-xl font-black text-white tracking-tight">
                MB <span className="text-[#FACC15]">MOVIES</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              {settings.aboutText.slice(0, 160)}...
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href={settings.whatsappChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-green-950/30 hover:bg-green-900/40 text-green-400 p-2 rounded-lg border border-green-900/30 text-xs flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Channel
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-900 hover:bg-neutral-800 text-white p-2 rounded-lg border border-neutral-800 text-xs flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-red-500" />
                TikTok Page
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { name: 'Home Catalog', path: 'home' },
                { name: 'Movies Listing', path: 'movies' },
                { name: 'Web Series Seasons', path: 'web-series' },
                { name: 'Premium Store & Products', path: 'other-products' },
                { name: 'Membership Pricing', path: 'membership' },
                { name: 'User Testimonials', path: 'reviews' },
                { name: 'About Brand Story', path: 'about' },
                { name: 'Contact & Support', path: 'contact' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => setPath(link.path)}
                    className="hover:text-white flex items-center transition-colors hover:translate-x-1 duration-200"
                  >
                    <ChevronRight className="h-3 w-3 text-[#FACC15] mr-1.5" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Browse */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
              Browse Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setPath('movies')}
                  className="bg-blue-950/20 hover:bg-blue-900/30 border border-blue-900/30 text-xs px-2.5 py-1.5 rounded-lg text-gray-300 transition-colors flex items-center gap-1"
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-950/20 border border-blue-900/30 rounded-xl">
              <span className="text-[10px] text-[#FACC15] uppercase font-bold tracking-widest block mb-1">
                Prices in Pakistan
              </span>
              <p className="text-[11px] text-gray-300 leading-normal">
                🎬 Movies: <b>PKR 50</b> / each <br />
                📺 Web Series: <b>PKR 100</b> / season
              </p>
            </div>
          </div>

          {/* Direct Support */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FACC15] pl-2">
              24/7 Helpline
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start space-x-3">
                <MessageSquare className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">WhatsApp Ordering</p>
                  <button onClick={handleWhatsAppChat} className="text-white hover:text-[#FACC15] font-bold text-left hover:underline">
                    {settings.globalWhatsAppNumber}
                  </button>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">Call Helpline</p>
                  <a href={`tel:${settings.contactPhone}`} className="text-gray-300 hover:text-white">
                    {settings.contactPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">Email Support</p>
                  <a href={`mailto:${settings.contactEmail}`} className="text-gray-300 hover:text-white">
                    {settings.contactEmail}
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-blue-900/20 flex flex-col sm:flex-row justify-between items-center text-center gap-4">
          <p className="text-xs text-gray-500">
            {settings.footerText}
          </p>
          <div className="flex space-x-4 text-xs font-semibold">
            <button onClick={() => setPath('about')} className="hover:text-white">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setPath('contact')} className="hover:text-white">Refund Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
