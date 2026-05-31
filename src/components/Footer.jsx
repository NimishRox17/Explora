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
    <footer id="contact" className="relative border-t border-slate-200/50 dark:border-slate-800/40 bg-slate-100/50 dark:bg-slate-950/40 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top multi-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Signature Column */}
          <div className="lg:col-span-2 text-left">
            <a href="#home" className="flex items-center gap-2 group mb-6">
              <div className="p-2 rounded-xl bg-violet-600 text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-all">
                <Compass className="h-5 w-5 animate-spin-slow" />
              </div>
              <span className="font-display font-bold text-2xl tracking-wide text-slate-800 dark:text-white">
                Explora
              </span>
            </a>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6 max-w-sm">
              Discover customized, budget-optimized travel itineraries tailored perfectly to your vacations using advanced artificial travel intelligence.
            </p>
            
            {/* Social media icons */}
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/40 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 hover:scale-110 active:scale-95 transition-all" aria-label="Twitter">
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/40 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 hover:scale-110 active:scale-95 transition-all" aria-label="Instagram">
                <Heart className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/40 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 hover:scale-110 active:scale-95 transition-all" aria-label="GitHub">
                <Globe className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/40 text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 hover:scale-110 active:scale-95 transition-all" aria-label="LinkedIn">
                <Share2 className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div className="text-left md:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-800 dark:text-white mb-6">
              Product
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-slate-500 dark:text-slate-450">
              <li><a href="#home" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">AI Planner</a></li>
              <li><a href="#destinations" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Destinations</a></li>
              <li><a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Pricing Options</a></li>
            </ul>
          </div>

          {/* Company links */}
          <div className="text-left md:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-800 dark:text-white mb-6">
              Company
            </h4>
            <ul className="space-y-3.5 text-sm font-semibold text-slate-500 dark:text-slate-450">
              <li><a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Newsletter subscription widget */}
          <div className="text-left lg:col-span-1">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-800 dark:text-white mb-6">
              Newsletter
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Get notified of travel discounts and AI updates.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Your email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-4 pr-12 py-3 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white dark:bg-slate-900/30 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all text-sm font-medium"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-violet-600 text-white hover:bg-violet-700 active:scale-95 shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 transition-all"
                aria-label="Subscribe"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold mt-2.5 animate-pulse">
                ✓ Successfully subscribed! Check your inbox.
              </p>
            )}
          </div>

        </div>

        {/* Bottom credits */}
        <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-550">
            © {new Date().getFullYear()} Explora Inc. All rights reserved. Travel Smart with Artificial Intelligence.
          </p>
          <div className="flex gap-6 text-xs font-semibold text-slate-450 dark:text-slate-500">
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-250">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-250">Terms of Service</a>
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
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
