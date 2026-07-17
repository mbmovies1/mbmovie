import React from 'react';
import { useAppStore } from '../context/StoreContext';
import { Sparkles, ShoppingBag, Smartphone, ShieldCheck, Check } from 'lucide-react';

export default function FreeMoviesPage() {
  const { otherProducts, settings, addInquiry } = useAppStore();

  const publishedProducts = otherProducts.filter((p) => p.status === 'published');

  const handleBuyProduct = (productName: string, price: number) => {
    // Log Inquiry for analytics / admin monitoring
    addInquiry({
      type: 'product',
      itemTitle: productName,
      price: price,
      phone: 'WhatsApp Click',
    });

    const message = `Assalam-o-Alaikum! I want to buy the Premium Product: "${productName}" for PKR ${price}. Please guide me on payment details (Easypaisa/JazzCash) and how I will receive access details.`;
    const cleanNum = settings.globalWhatsAppNumber.replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div id="premium-products-container" className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="bg-[#FACC15]/10 text-[#FACC15] text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full border border-[#FACC15]/20 flex items-center gap-1.5 w-fit mx-auto">
            <ShoppingBag className="h-4 w-4" /> PREMIUM STORE
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Premium Digital Accounts & Subscriptions
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            Get premium digital accounts like Netflix private profile screens & CapCut Pro subscriptions at the best cheap rates in Pakistan!
          </p>
        </div>

        {/* PRODUCTS GRID */}
        <div className="space-y-8">
          {publishedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#0d1430] border border-blue-900/20 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-yellow-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-500/5 group"
                >
                  
                  {/* Product Image Panel with beautiful dark overlay */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1430] via-transparent to-transparent" />
                    
                    <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[9px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full shadow">
                      ✓ INSTANT DELIVERY
                    </span>
                  </div>

                  {/* Content specs details */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-black text-white group-hover:text-yellow-400 transition-colors uppercase tracking-tight">
                        {p.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                        {p.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <div className="space-y-2 pt-2 border-t border-blue-950 text-xs text-gray-300">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Full Warranty & Guarantee</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-blue-400 shrink-0" />
                        <span>Use on Phone, TV, or Laptop</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-[#FACC15] shrink-0" />
                        <span>Instant delivery on WhatsApp</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Price box styling */}
                      <div className="flex items-center justify-between bg-blue-950/40 border border-blue-900/20 px-4 py-3 rounded-2xl">
                        <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">Special Rate</span>
                        <span className="text-xl font-black text-yellow-400 font-mono">PKR {p.price}</span>
                      </div>

                      {/* Order WhatsApp CTA Button */}
                      <button
                        onClick={() => handleBuyProduct(p.title, p.price)}
                        className="w-full bg-green-600 hover:bg-green-700 active:scale-95 text-white py-3 px-5 rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 transition-all cursor-pointer"
                      >
                        <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.021 14.128.996 11.51.996c-5.44 0-9.865 4.371-9.87 9.8-.002 1.83.515 3.616 1.498 5.161l-.98 3.575 3.73-.969zM16.571 14.1c-.248-.124-1.472-.724-1.698-.806-.228-.084-.393-.124-.558.124-.166.248-.641.806-.784.969-.145.166-.29.185-.538.062-.248-.125-.947-.35-1.807-1.112-.668-.593-1.12-1.324-1.25-1.553-.131-.228-.014-.351.11-.474.111-.11.248-.29.372-.435.125-.145.166-.248.248-.414.084-.166.04-.312-.02-.436-.062-.124-.558-1.344-.764-1.84-.2-.486-.403-.421-.558-.429-.145-.007-.31-.007-.475-.007a.915.915 0 0 0-.662.31c-.228.248-.868.847-.868 2.067 0 1.22.888 2.397 1.013 2.56.125.167 1.748 2.668 4.234 3.74.59.255 1.05.408 1.41.523.593.188 1.134.161 1.562.097.477-.071 1.472-.6 1.678-1.18.207-.58.207-1.077.145-1.18-.062-.101-.227-.163-.475-.285z"/>
                        </svg>
                        <span>Order on WhatsApp (واٹس ایپ پر آرڈر کریں)</span>
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 text-gray-500 bg-[#0d1430] rounded-2xl border border-blue-900/10">
              No premium products are listed at the moment. Please check back soon!
            </div>
          )}
        </div>

        {/* Information support board */}
        <div className="bg-[#080d24] border border-blue-900/10 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="h-4 w-4 text-[#FACC15]" /> Premium Membership & Support
            </h3>
            <p className="text-xs text-gray-400 max-w-xl">
              Get 24/7 priority support and secure delivery within minutes on our safe networks. All digital credentials and movie links are verified and protected.
            </p>
          </div>
          <button
            onClick={() => {
              window.location.hash = '#/membership';
            }}
            className="bg-[#FACC15] text-[#0A1128] font-black text-xs px-5 py-2.5 rounded-xl whitespace-nowrap"
          >
            Explore VIP Memberships
          </button>
        </div>

      </div>
    </div>
  );
}
