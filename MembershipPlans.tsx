import React, { useState, useEffect } from 'react';
import { useAppStore } from '../context/StoreContext';
import { Check, Flame, Clock, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';

export default function MembershipPlans() {
  const { plans, settings, addInquiry } = useAppStore();
  const [timers, setTimers] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const newTimers: { [key: string]: string } = {};

      plans.forEach((plan) => {
        // We simulate a countdown timer based on the plan's countdownHours
        // We'll calculate a target timestamp ending at the end of the current local day (or custom duration)
        const hours = plan.countdownHours || 24;
        const targetTime = new Date();
        targetTime.setHours(targetTime.getHours() + hours);
        
        // To make it look like a real, continuous countdown that updates every second and stays consistent:
        // We can use a deterministic formula based on current timestamp so it does not reset on page refresh.
        // e.g. Countdown to the nearest 12-hour or 24-hour interval
        const secondsInCycle = hours * 3600;
        const currentSeconds = Math.floor(now / 1000) % secondsInCycle;
        const remainingSeconds = secondsInCycle - currentSeconds;

        const h = Math.floor(remainingSeconds / 3600);
        const m = Math.floor((remainingSeconds % 3600) / 60);
        const s = remainingSeconds % 60;

        newTimers[plan.id] = `${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`;
      });

      setTimers(newTimers);
    }, 1000);

    return () => clearInterval(interval);
  }, [plans]);

  const handleJoinPlan = (planName: string, price: number) => {
    // Log Inquiry
    addInquiry({
      type: 'membership',
      itemTitle: planName,
      price: price,
      phone: 'WhatsApp Click',
    });

    const message = `Assalam-o-Alaikum! I want to join the Membership Plan: "${planName}" for PKR ${price}. Please guide me on payment details (Easypaisa/JazzCash) and activation.`;
    const cleanNum = settings.globalWhatsAppNumber.replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Helper to calculate monthly equivalent cost
  const getMonthlyEquivalent = (planName: string, price: number) => {
    if (planName.toLowerCase().includes('2 years') || planName.toLowerCase().includes('24 month')) return Math.round(price / 24);
    if (planName.toLowerCase().includes('1 year') || planName.toLowerCase().includes('12 month')) return Math.round(price / 12);
    if (planName.toLowerCase().includes('6 month')) return Math.round(price / 6);
    if (planName.toLowerCase().includes('3 month')) return Math.round(price / 3);
    return price;
  };

  return (
    <div id="membership-plans-container" className="py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-yellow-500/10 text-[#FACC15] text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-yellow-500/20">
          🔥 VIP MEMBERSHIP PASS
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-3">
          Get Unlimited Access with Premium Plans
        </h2>
        <p className="text-sm text-gray-400 mt-3 leading-relaxed">
          Don't buy individually. Save big and stream thousands of movies & web series with our value-packed VIP memberships. Delivered direct to your WhatsApp 24/7.
        </p>
      </div>

      {/* Pricing Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {plans.map((plan) => {
          const isFeatured = plan.badge === 'Most Popular' || plan.badge === 'Best Value';
          const monthlyPrice = getMonthlyEquivalent(plan.name, plan.price);

          return (
            <div
              key={plan.id}
              className={`relative bg-[#0d1430] rounded-2xl border ${
                isFeatured
                  ? 'border-yellow-500 shadow-xl shadow-yellow-500/5 lg:-translate-y-2'
                  : 'border-blue-900/30'
              } p-6 flex flex-col justify-between transition-all hover:scale-[1.02] duration-300`}
            >
              {/* Badge */}
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FACC15] text-[#0A1128] text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full shadow-lg shadow-yellow-500/20 whitespace-nowrap">
                  {plan.badge}
                </span>
              )}

              {/* Header */}
              <div>
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider text-center">
                  {plan.duration}
                </h3>
                <div className="text-center mt-4">
                  <span className="text-3xl font-black text-white">PKR {plan.price}</span>
                  {plan.savings && (
                    <span className="block mt-1 text-[11px] text-emerald-400 font-bold uppercase">
                      {plan.savings}
                    </span>
                  )}
                </div>

                {/* Monthly Equivalent */}
                <div className="bg-blue-950/40 border border-blue-900/20 rounded-lg p-2 mt-3.5 text-center">
                  <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">
                    Monthly cost
                  </span>
                  <span className="text-sm font-extrabold text-white">PKR {monthlyPrice}/mo</span>
                </div>

                {/* Timer countdown promo */}
                <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-[#FACC15] bg-[#FACC15]/10 border border-[#FACC15]/20 py-1.5 rounded-lg">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-mono font-bold tracking-wider">
                    ENDS IN: {timers[plan.id] || 'Loading...'}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-blue-950 my-5" />

                {/* Features Checklist */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feat, index) => (
                    <li key={index} className="flex items-start text-[11px] leading-relaxed text-gray-300">
                      <Check className="h-3.5 w-3.5 text-[#FACC15] shrink-0 mr-1.5 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => handleJoinPlan(plan.name, plan.price)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${
                  isFeatured
                    ? 'bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] shadow-lg shadow-yellow-500/20 hover:scale-[1.03]'
                    : 'bg-blue-900/30 hover:bg-blue-900/50 text-[#FACC15] border border-blue-800/40'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Join Now (WhatsApp)
              </button>
            </div>
          );
        })}
      </div>

      {/* Trust guarantees bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 bg-[#080d24] border border-blue-900/20 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/10 p-2.5 rounded-xl border border-blue-500/20 text-blue-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase">Guaranteed Safe Delivery</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">High speed, direct cloud servers with no spam files.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500/10 p-2.5 rounded-xl border border-yellow-500/20 text-[#FACC15]">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase">Instant Activation</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">Start getting high speed movie link catalog within minutes.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase">24/7 Support Desk</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">Have questions regarding Easypaisa or Drive? Chat live.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
