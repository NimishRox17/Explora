import React, { useState } from 'react';
import { Compass, Send, Globe, MessageCircle, Heart, Share2, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-sky-950 dark:bg-slate-950 pt-24 pb-12 overflow-hidden border-t border-sky-900/40">
      
      {/* ── Tropical wave divider at top ── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg className="relative block w-full h-[40px] fill-sky-50/10 dark:fill-slate-900/10" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" />
        </svg>
      </div>

      {/* Decorative palm silhouettes at the footer corners */}
      <div className="absolute bottom-0 left-0 w-32 h-44 opacity-[0.03] dark:opacity-[0.02] pointer-events-none">
        <svg viewBox="0 0 120 200" className="w-full h-full fill-white">
          <path d="M15,200 Q20,130 45,85 T70,55" fill="none" stroke="white" strokeWidth="6" />
          <g transform="translate(70, 55)">
            <path d="M0,0 Q-30,-22 -65,-12 Q-30,-5 0,0" />
            <path d="M0,0 Q-45,3 -75,30 Q-35,14 0,0" />
            <path d="M0,0 Q-18,-40 -35,-65 Q-18,-32 0,0" />
            <path d="M0,0 Q22,-35 48,-55 Q20,-22 0,0" />
            <path d="M0,0 Q45,-12 75,-12 Q38,-5 0,0" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top multi-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 text-left">
          
          {/* Brand Signature Column */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 group mb-6">
              <div className="p-2 rounded-xl bg-sky-600 text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-all">
                <Compass className="h-5 w-5 animate-spin-slow" />
              </div>
              <span className="font-display font-bold text-2xl tracking-wide text-white">
                Explora
              </span>
            </a>
            <p className="text-sm sm:text-base text-sky-200/70 dark:text-slate-400 leading-relaxed mb-6 max-w-sm">
              Discover customized, budget-optimized travel itineraries tailored perfectly to your vacations using advanced artificial travel intelligence.
            </p>
            
            {/* Social media icons (Orange Accent on Hover) */}
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-xl bg-sky-900/60 dark:bg-slate-900 border border-sky-800/40 text-sky-200 hover:text-orange-400 dark:text-slate-400 dark:hover:text-orange-400 hover:scale-110 active:scale-95 transition-all" aria-label="Twitter">
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-sky-900/60 dark:bg-slate-900 border border-sky-800/40 text-sky-200 hover:text-orange-400 dark:text-slate-400 dark:hover:text-orange-400 hover:scale-110 active:scale-95 transition-all" aria-label="Instagram">
                <Heart className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-sky-900/60 dark:bg-slate-900 border border-sky-800/40 text-sky-200 hover:text-orange-400 dark:text-slate-400 dark:hover:text-orange-400 hover:scale-110 active:scale-95 transition-all" aria-label="GitHub">
                <Globe className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-sky-900/60 dark:bg-slate-900 border border-sky-800/40 text-sky-200 hover:text-orange-400 dark:text-slate-400 dark:hover:text-orange-400 hover:scale-110 active:scale-95 transition-all" aria-label="LinkedIn">
                <Share2 className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div className="md:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-amber-200 mb-6">
              Product
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-sky-200/60 dark:text-slate-400">
              <li><a href="#home" className="hover:text-amber-200 transition-colors">AI Planner</a></li>
              <li><a href="#destinations" className="hover:text-amber-200 transition-colors">Destinations</a></li>
              <li><a href="#features" className="hover:text-amber-200 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-amber-200 transition-colors">Pricing Options</a></li>
            </ul>
          </div>

          {/* Company links */}
          <div className="md:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-amber-200 mb-6">
              Company
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-sky-200/60 dark:text-slate-400">
              <li><a href="#" className="hover:text-amber-200 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber-200 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-amber-200 transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-amber-200 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Newsletter subscription widget (Orange/Sunset button) */}
          <div className="lg:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-amber-200 mb-6">
              Newsletter
            </h4>
            <p className="text-xs sm:text-sm text-sky-200/60 dark:text-slate-455 mb-4">
              Get notified of travel discounts and AI updates.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Your email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-4 pr-12 py-3 rounded-2xl border border-sky-900 bg-sky-950 dark:bg-slate-900 text-sky-100 placeholder-sky-300/40 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all text-sm font-medium"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-orange-500 text-white hover:bg-orange-600 active:scale-95 shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all"
                aria-label="Subscribe"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-amber-200 font-semibold mt-2.5 animate-pulse">
                ✓ Successfully subscribed! Check your inbox.
              </p>
            )}
          </div>

        </div>

        {/* Bottom credits */}
        <div className="border-t border-sky-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-semibold text-sky-200/40 dark:text-slate-500">
            © {new Date().getFullYear()} Explora Inc. All rights reserved. Travel Smart with Artificial Intelligence.
          </p>
          <div className="flex gap-6 text-xs font-semibold text-sky-200/40 dark:text-slate-500">
            <a href="#" className="hover:text-sky-200">Privacy Policy</a>
            <a href="#" className="hover:text-sky-200">Terms of Service</a>
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
