import React, { useState } from 'react';
import { useAppStore } from '../context/StoreContext';
import { MessageSquare, Mail, Phone, Clock, Send, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

export default function ContactPage() {
  const { settings, addInquiry, movies } = useAppStore();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formType, setFormType] = useState<'request' | 'payment' | 'query'>('request');

  // Input states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requestedTitle, setRequestedTitle] = useState('');
  const [requestedYear, setRequestedYear] = useState('2024');
  const [paymentPlan, setPaymentPlan] = useState('6 Months Membership (PKR 1400)');
  const [paymentTrxId, setPaymentTrxId] = useState('');
  const [messageText, setMessageText] = useState('');

  // FAQ Accordion states
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How long does it take to deliver links on WhatsApp?',
      a: 'We send download and streaming links within 2 to 5 minutes after payment verification. Our support team is active 24/7 to fulfill orders immediately.'
    },
    {
      q: 'What payment options do you support?',
      a: 'We support all major payment platforms in Pakistan, including Easypaisa, JazzCash, Nayapay, Sadapay, and direct bank transfers.'
    },
    {
      q: 'Do I have to download the movie, or can I play it online?',
      a: 'You can do both! Our direct premium cloud links support high-speed direct downloading or instant online play inside video players like VLC, MX Player, or your mobile browser.'
    },
    {
      q: 'Can I request a movie/series that is not in the catalog?',
      a: 'Absolutely! That is our signature feature. Simply fill out the "Custom Title Request" form below or click the WhatsApp button to tell us what movie you need. We will fetch and upload it for you.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Compute valuation
    let price = 50;
    let itemTitle = 'Query';

    if (formType === 'request') {
      itemTitle = `Custom Title Request: "${requestedTitle}" (${requestedYear})`;
      price = 50; // default movie charge
    } else if (formType === 'payment') {
      itemTitle = `Payment Proof Upload - TrxID: ${paymentTrxId} (${paymentPlan})`;
      price = paymentPlan.includes('1400') ? 1400 : paymentPlan.includes('300') ? 300 : paymentPlan.includes('750') ? 750 : paymentPlan.includes('2600') ? 2600 : 4000;
    } else {
      itemTitle = `Contact Query: "${messageText.slice(0, 30)}..."`;
      price = 0;
    }

    // Add inquiry log
    addInquiry({
      type: 'custom',
      itemTitle,
      price,
      phone: phone || 'Form Submission',
    });

    setFormSubmitted(true);

    // Reset fields
    setTimeout(() => {
      setFormSubmitted(false);
      setName('');
      setPhone('');
      setRequestedTitle('');
      setPaymentTrxId('');
      setMessageText('');
    }, 4000);
  };

  return (
    <div id="contact-page-wrapper" className="pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <span className="bg-yellow-500/10 text-[#FACC15] text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full border border-yellow-500/20">
            📞 SUPPORT HELPDESK
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Connect With Our Support Team
          </h1>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Submit custom catalog movie requests, Easypaisa payment screenshots, or queries. Our active operators will respond instantly.
          </p>
        </div>

        {/* Contact Info blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-[#0d1430] border border-blue-900/15 p-5 rounded-2xl flex items-center space-x-3.5 shadow">
            <MessageSquare className="h-6 w-6 text-green-400 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">WhatsApp Order</p>
              <a href={`https://wa.me/${settings.globalWhatsAppNumber.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="text-xs font-bold text-white hover:text-[#FACC15]">
                {settings.globalWhatsAppNumber}
              </a>
            </div>
          </div>
          <a href={settings.whatsappChannelUrl} target="_blank" rel="noreferrer" className="bg-gradient-to-br from-[#0d1430] to-green-950/20 border border-green-500/20 hover:border-green-500/40 p-5 rounded-2xl flex items-center space-x-3.5 shadow transition-all hover:scale-[1.02] cursor-pointer group">
            <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 fill-green-400" viewBox="0 0 24 24">
                <path d="M12.004 2c-5.518 0-9.996 4.477-9.996 9.995 0 1.763.458 3.42 1.258 4.87L2 22l5.313-1.395c1.405.766 3.012 1.204 4.717 1.204 5.518 0 9.996-4.477 9.996-9.995 0-5.518-4.478-9.995-9.996-9.995zm.02 18.238c-1.572 0-3.045-.436-4.312-1.196l-.31-.184-3.21.843.858-3.127-.202-.32a8.214 8.214 0 0 1-1.258-4.394c0-4.54 3.692-8.23 8.235-8.23 4.54 0 8.231 3.69 8.231 8.23 0 4.54-3.69 8.23-8.231 8.23zm4.515-6.195c-.247-.124-1.463-.722-1.688-.804-.225-.082-.39-.124-.555.124-.165.247-.64.804-.784.969-.144.165-.29.185-.536.062-.247-.124-.94-.346-1.79-1.104-.66-.589-1.107-1.317-1.237-1.545-.13-.227-.014-.35.11-.473.111-.11.247-.29.37-.435.124-.144.166-.248.248-.413.082-.165.04-.31-.02-.433-.062-.124-.555-1.34-.76-1.835-.2-.48-.403-.414-.554-.422-.144-.008-.31-.008-.475-.008a.912.912 0 0 0-.66.309c-.227.248-.867.846-.867 2.064 0 1.219.886 2.394 1.01 2.56.124.165 1.74 2.656 4.215 3.723.589.254 1.048.406 1.406.52.592.188 1.13.161 1.557.098.475-.07 1.464-.6 1.67-.175.206-.577.206-1.072.144-1.155-.062-.083-.227-.124-.474-.247z"/>
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase group-hover:text-green-400 transition-colors">WhatsApp Channel</p>
              <span className="text-xs font-black text-white group-hover:text-[#FACC15] transition-colors block">
                Join Channel ➔
              </span>
            </div>
          </a>
          <div className="bg-[#0d1430] border border-blue-900/15 p-5 rounded-2xl flex items-center space-x-3.5 shadow">
            <Phone className="h-5 w-5 text-blue-400 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">Call Helpline</p>
              <a href={`tel:${settings.contactPhone}`} className="text-xs font-bold text-white hover:text-[#FACC15]">
                {settings.contactPhone}
              </a>
            </div>
          </div>
          <div className="bg-[#0d1430] border border-blue-900/15 p-5 rounded-2xl flex items-center space-x-3.5 shadow">
            <Mail className="h-5 w-5 text-yellow-500 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">Email Support</p>
              <a href={`mailto:${settings.contactEmail}`} className="text-xs font-bold text-white hover:text-[#FACC15]">
                {settings.contactEmail}
              </a>
            </div>
          </div>
          <div className="bg-[#0d1430] border border-blue-900/15 p-5 rounded-2xl flex items-center space-x-3.5 shadow">
            <Clock className="h-5 w-5 text-rose-500 shrink-0" />
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">Active Status</p>
              <span className="text-xs font-bold text-emerald-400">● Live 24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* FAQ Accordion Column */}
          <div className="lg:col-span-2 bg-[#0d1430] border border-blue-900/15 rounded-3xl p-6 shadow-md h-fit space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider mb-2 border-l-2 border-[#FACC15] pl-2">
              Frequently Asked Questions
            </h3>
            
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="border-b border-blue-950 pb-3 last:border-none">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex justify-between items-center text-xs font-bold text-white hover:text-[#FACC15] text-left transition-colors"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
                    </button>
                    {isOpen && (
                      <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Request Form Column */}
          <div className="lg:col-span-3 bg-[#0d1430] border border-blue-900/15 rounded-3xl p-8 shadow-xl relative overflow-hidden">
            
            {/* Header Form Selector tabs */}
            <div className="flex gap-2 border-b border-blue-950 pb-4 mb-6">
              {[
                { type: 'request', label: 'Custom Movie Request' },
                { type: 'payment', label: 'Submit Payment Receipt' },
                { type: 'query', label: 'General Query' }
              ].map((tab) => (
                <button
                  key={tab.type}
                  onClick={() => {
                    setFormType(tab.type as any);
                    setFormSubmitted(false);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    formType === tab.type
                      ? 'bg-blue-600 text-white shadow shadow-blue-500/10'
                      : 'bg-blue-950/40 text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center text-green-400 mx-auto animate-bounce">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="text-base font-bold text-white">Form Dispatched Successfully!</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Your details have been registered into our tracking log and forwarded to support. We will ping your phone or contact you directly on WhatsApp in a few minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Zain Malik"
                      className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">WhatsApp / Phone Number *</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +92 300 1234567"
                      className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                    />
                  </div>
                </div>

                {/* Conditional Fields based on formType */}
                {formType === 'request' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Movie / Series Title *</label>
                      <input
                        type="text"
                        required
                        value={requestedTitle}
                        onChange={(e) => setRequestedTitle(e.target.value)}
                        placeholder="e.g. Money Heist Season 5"
                        className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Release Year</label>
                      <input
                        type="number"
                        value={requestedYear}
                        onChange={(e) => setRequestedYear(e.target.value)}
                        placeholder="e.g. 2018"
                        className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                      />
                    </div>
                  </div>
                )}

                {formType === 'payment' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Select Joined Plan *</label>
                      <select
                        value={paymentPlan}
                        onChange={(e) => setPaymentPlan(e.target.value)}
                        className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                      >
                        <option>1 Month Membership (PKR 300)</option>
                        <option>3 Months Membership (PKR 750)</option>
                        <option>6 Months Membership (PKR 1400)</option>
                        <option>1 Year Membership (PKR 2600)</option>
                        <option>2 Years Membership (PKR 4000)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">Easypaisa Transaction ID (TrxID) *</label>
                      <input
                        type="text"
                        required
                        value={paymentTrxId}
                        onChange={(e) => setPaymentTrxId(e.target.value)}
                        placeholder="11-digit number e.g. 29384756201"
                        className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15]"
                      />
                    </div>
                  </div>
                )}

                {formType === 'query' && (
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1.5">What can we help you with? *</label>
                    <textarea
                      required
                      rows={4}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Please type your message in detail..."
                      className="w-full bg-[#111936] text-white border border-blue-900/30 rounded-xl px-4 py-2.5 text-xs focus:border-[#FACC15] resize-none leading-relaxed"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#FACC15] hover:bg-[#eab308] text-[#0A1128] font-black py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20 hover:scale-[1.01] transition-all"
                >
                  <Send className="h-4 w-4" />
                  Dispatch Form to Helpdesk
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
