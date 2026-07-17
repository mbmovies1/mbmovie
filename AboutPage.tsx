import React from 'react';
import { useAppStore } from '../context/StoreContext';
import { Play, Shield, Tv, Sparkles, Zap, Award } from 'lucide-react';

export default function AboutPage() {
  const { settings, setPath } = useAppStore();

  return (
    <div id="about-page-wrapper" className="pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Banner/Header */}
        <div className="text-center space-y-4">
          <span className="bg-blue-500/10 text-blue-400 text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-blue-500/20">
            🎬 OUR MISSION
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            About {settings.siteName}
          </h1>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Revolutionizing how movie lovers in Pakistan watch and enjoy premium high-definition content without ads or subscription hurdles.
          </p>
        </div>

        {/* Why WhatsApp over Streaming Comparison Grid */}
        <div className="bg-[#0d1430] border border-blue-900/15 rounded-3xl p-8 shadow-xl">
          <h2 className="text-xl font-black text-white text-center mb-8 uppercase tracking-wide">
            Direct Cloud Download vs. Buffer Streaming
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-blue-950/60">
            
            {/* Direct Downloads (Pros) */}
            <div className="space-y-6 md:pr-8">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 uppercase tracking-wider">
                <Zap className="h-4 w-4" /> MB Movies Direct Links (The Best Way)
              </h3>
              <ul className="space-y-4 text-xs leading-relaxed text-gray-300">
                <li className="flex items-start gap-2.5">
                  <span className="bg-emerald-500/10 text-emerald-400 p-1 rounded font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-white">Full 1080p Crystal Clear HD</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">High bit-rate video with 5.1 Dolby audio. Exactly like Netflix.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="bg-emerald-500/10 text-emerald-400 p-1 rounded font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-white">Zero Buffering, Fast Speeds</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">Hosted on premium Google Drive / Mega cloud servers. Download in minutes.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="bg-emerald-500/10 text-emerald-400 p-1 rounded font-bold">✓</span>
                  <div>
                    <h4 className="font-bold text-white">100% Ad-Free Experience</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">No popup redirect advertisements, no redirects, no adult banners. Kid safe.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Typical Streaming (Cons) */}
            <div className="space-y-6 pt-6 md:pt-0 md:pl-8">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2 uppercase tracking-wider">
                <Shield className="h-4 w-4" /> Free Streaming Sites (The Dangerous Way)
              </h3>
              <ul className="space-y-4 text-xs leading-relaxed text-gray-400">
                <li className="flex items-start gap-2.5">
                  <span className="bg-red-500/10 text-red-400 p-1 px-2 rounded font-bold">✗</span>
                  <div>
                    <h4 className="font-bold text-gray-300">Pathetic 360p Cam-Print Quality</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Blurry, pixelated images and horrible, echoey sound recording.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="bg-red-500/10 text-red-400 p-1 px-2 rounded font-bold">✗</span>
                  <div>
                    <h4 className="font-bold text-gray-300">Continuous Loading & Lag</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Buffers every 10 seconds because of overloaded, slow illegal hosts.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="bg-red-500/10 text-red-400 p-1 px-2 rounded font-bold">✗</span>
                  <div>
                    <h4 className="font-bold text-gray-300">Flooded with Trojans & Malware</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Constant popup ads, script triggers, and ransomware risks.</p>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Detailed Brand Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h3 className="text-xl font-extrabold text-white uppercase tracking-wide border-l-3 border-[#FACC15] pl-3">
              Our Journey & Pakistan Focus
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              {settings.aboutText}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              We focus heavily on providing content optimized for standard local internet connections in Pakistan. Whether you have StormFiber, Nayatel, PTCL, or are using Mobilink 4G, our direct high-speed server links download content smoothly and allow full offline playback inside MX Player or VLC.
            </p>
            <div className="pt-3">
              <button
                onClick={() => setPath('membership')}
                className="bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black text-xs px-6 py-3 rounded-xl shadow-lg shadow-yellow-500/10"
              >
                Join VIP Club Member
              </button>
            </div>
          </div>

          {/* Visual features metrics list */}
          <div className="bg-[#080d24] border border-blue-900/10 rounded-3xl p-6 grid grid-cols-2 gap-4">
            <div className="bg-[#0d1430] p-5 rounded-2xl text-center border border-blue-900/15">
              <Tv className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <span className="text-xl font-black text-white block">2,500+</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mt-0.5">Catalog Titles</span>
            </div>
            <div className="bg-[#0d1430] p-5 rounded-2xl text-center border border-blue-900/15">
              <Zap className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
              <span className="text-xl font-black text-white block">2 Minutes</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mt-0.5">Delivery Time</span>
            </div>
            <div className="bg-[#0d1430] p-5 rounded-2xl text-center border border-blue-900/15">
              <Award className="h-6 w-6 text-rose-500 mx-auto mb-2" />
              <span className="text-xl font-black text-white block">10,000+</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mt-0.5">Happy Users</span>
            </div>
            <div className="bg-[#0d1430] p-5 rounded-2xl text-center border border-blue-900/15">
              <Sparkles className="h-6 w-6 text-[#FACC15] mx-auto mb-2" />
              <span className="text-xl font-black text-white block">100%</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mt-0.5">Safe Links</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
