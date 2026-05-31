import React from 'react';
import { MapPin, Calendar, DollarSign, Sparkles, Compass } from 'lucide-react';

export default function Hero({ 
  destination, 
  setDestination, 
  budget, 
  setBudget, 
  duration, 
  setDuration, 
  interests, 
  toggleInterest, 
  onGenerate 
}) {
  const availableInterests = [
    { id: 'adventure', label: '🧗 Adventure' },
    { id: 'foodie', label: '🍳 Foodie' },
    { id: 'culture', label: '🏛️ Culture' },
    { id: 'relax', label: '🏖️ Relaxation' },
    { id: 'nature', label: '🌲 Nature' },
    { id: 'luxury', label: '💎 Luxury' },
  ];

  const handleGenerateClick = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Premium Floating Gradient Blurs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-140 h-140 bg-violet-500/10 dark:bg-violet-500/5 rounded-full filter blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-140 h-140 bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-[100px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '-4s' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center">
        {/* Animated Feature Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism border border-slate-200/50 dark:border-slate-800/40 text-violet-600 dark:text-violet-400 font-semibold text-xs tracking-wider uppercase mb-6 shadow-sm animate-fade-in">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Meet the Future of Travel</span>
        </div>

        {/* Large Premium Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6 max-w-4xl animate-slide-up">
          Plan Your Perfect Trip with <span className="text-gradient">AI Power</span>
        </h1>

        {/* Dynamic Subheading */}
        <p className="max-w-2xl text-base sm:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed mb-10 animate-slide-up-delayed">
          Tell Explora your ideal destination, budget, and travel interests. Our AI will instantly craft a comprehensive, day-by-day customized itinerary complete with real-world budgeting!
        </p>

        {/* Interactive Trip Planner Widget */}
        <div className="w-full max-w-4xl p-6 sm:p-8 rounded-3xl glassmorphism-card shadow-2xl animate-fade-in-delayed border border-white/20 dark:border-slate-800/20">
          <form onSubmit={handleGenerateClick} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Destination Search Input */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-violet-500" />
                  Where to?
                </label>
                <input
                  type="text"
                  placeholder="e.g. Paris, Tokyo, Bali..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium"
                  required
                />
              </div>

              {/* Duration Select */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-violet-500" />
                  Trip Duration
                </label>
                <div className="relative">
                  <select
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="3">3 Days (Quick Getaway)</option>
                    <option value="5">5 Days (Perfect Week)</option>
                    <option value="7">7 Days (Full Experience)</option>
                    <option value="10">10 Days (Deep Exploration)</option>
                    <option value="14">14 Days (Grand Voyage)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* Budget Range Slider */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 items-center gap-1.5 justify-between">
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5 text-violet-500" />
                    Trip Budget
                  </span>
                  <span className="text-violet-600 dark:text-violet-400 font-bold font-display text-sm">
                    ${budget.toLocaleString()}
                  </span>
                </label>
                <div className="pt-2 px-1 flex flex-col justify-center">
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="250"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-600 dark:accent-violet-500 focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-2">
                    <span>$500</span>
                    <span>$5,000</span>
                    <span>$10,000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Travel Style Selector */}
            <div className="text-left border-t border-slate-200/50 dark:border-slate-800/40 pt-5">
              <label className="flex text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-violet-500" />
                Select Interests & Travel Style
              </label>
              <div className="flex flex-wrap gap-2.5">
                {availableInterests.map((interest) => {
                  const active = interests.includes(interest.id);
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => toggleInterest(interest.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 border ${
                        active
                          ? 'bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-500/20'
                          : 'bg-white/40 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800/40 text-slate-600 dark:text-slate-300 hover:border-violet-500/40 hover:bg-slate-100/50 dark:hover:bg-slate-800/30'
                      }`}
                    >
                      {interest.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generate CTA Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 font-bold rounded-2xl text-white bg-linear-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600 active:scale-95 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 transition-all flex items-center justify-center gap-2 mx-auto text-base"
              >
                <Sparkles className="h-5 w-5 animate-pulse" />
                Generate AI Travel Itinerary
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
