import React from 'react';
import { MapPin, Calendar, DollarSign, Sparkles, Compass, Sun, Ship, ArrowRight } from 'lucide-react';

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
    <section id="home" className="relative min-h-screen pt-28 pb-32 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50/50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      
      {/* ── Layer 1: Animated Clouds ── */}
      <div className="absolute top-16 left-[5%] opacity-30 dark:opacity-10 pointer-events-none animate-cloud-drift-slow">
        <svg className="h-10 w-24 text-white fill-current" viewBox="0 0 100 50">
          <path d="M10,40 Q10,25 25,25 Q32,15 45,20 Q55,10 70,20 Q85,15 85,30 Q95,32 90,45 Z" />
        </svg>
      </div>
      <div className="absolute top-28 right-[10%] opacity-40 dark:opacity-15 pointer-events-none animate-cloud-drift-fast">
        <svg className="h-12 w-28 text-white fill-current" viewBox="0 0 100 50">
          <path d="M10,40 Q10,25 25,25 Q32,15 45,20 Q55,10 70,20 Q85,15 85,30 Q95,32 90,45 Z" />
        </svg>
      </div>

      {/* ── Layer 2: Animated Seagulls & Flying Plane ── */}
      <div className="absolute top-20 left-0 pointer-events-none animate-seagull-arc">
        <svg className="h-8 w-12 text-sky-400/50 dark:text-slate-700/30 fill-none stroke-current stroke-2" viewBox="0 0 50 30">
          <path d="M 2 12 Q 12 2 25 12 Q 38 2 48 12" />
          <path d="M 6 18 Q 15 8 25 18 Q 35 8 44 18" />
        </svg>
      </div>
      <div className="absolute top-12 left-0 pointer-events-none animate-plane-fly" style={{ animationDelay: '6s' }}>
        <span className="text-3xl opacity-20 dark:opacity-5">✈️</span>
      </div>

      {/* ── Layer 3: Sun / Sunset Glow ── */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/20 dark:bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-24 right-1/4 opacity-15 dark:opacity-5 animate-spin-slow pointer-events-none">
        <Sun className="w-24 h-24 text-amber-400" />
      </div>

      {/* ── Layer 4: Left Palm Tree ── */}
      <div className="absolute bottom-0 left-0 w-44 sm:w-64 h-72 sm:h-[450px] pointer-events-none z-10 origin-bottom animate-palm-sway-left">
        <svg viewBox="0 0 120 200" className="w-full h-full drop-shadow-lg">
          {/* Trunk */}
          <path d="M15,200 Q20,130 45,85 T70,55" fill="none" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
          {/* Coconuts */}
          <circle cx="66" cy="62" r="5" fill="#451a03" />
          <circle cx="74" cy="64" r="5.5" fill="#451a03" />
          {/* Fronds */}
          <g transform="translate(70, 55)">
            <path d="M0,0 Q-30,-22 -65,-12 Q-30,-5 0,0" fill="#15803d" />
            <path d="M0,0 Q-45,3 -75,30 Q-35,14 0,0" fill="#166534" />
            <path d="M0,0 Q-18,-40 -35,-65 Q-18,-32 0,0" fill="#22c55e" />
            <path d="M0,0 Q22,-35 48,-55 Q20,-22 0,0" fill="#15803d" />
            <path d="M0,0 Q45,-12 75,-12 Q38,-5 0,0" fill="#22c55e" />
            <path d="M0,0 Q38,18 65,38 Q28,18 0,0" fill="#166534" />
          </g>
        </svg>
      </div>

      {/* ── Layer 5: Right Palm Tree & Umbrella ── */}
      <div className="absolute bottom-0 right-0 w-44 sm:w-64 h-72 sm:h-[450px] pointer-events-none z-10 origin-bottom animate-palm-sway-right">
        <svg viewBox="0 0 120 200" className="w-full h-full drop-shadow-lg scale-x-[-1]">
          {/* Trunk */}
          <path d="M15,200 Q20,130 45,85 T70,55" fill="none" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
          {/* Fronds */}
          <g transform="translate(70, 55)">
            <path d="M0,0 Q-30,-22 -65,-12 Q-30,-5 0,0" fill="#15803d" />
            <path d="M0,0 Q-45,3 -75,30 Q-35,14 0,0" fill="#166534" />
            <path d="M0,0 Q-18,-40 -35,-65 Q-18,-32 0,0" fill="#22c55e" />
            <path d="M0,0 Q22,-35 48,-55 Q20,-22 0,0" fill="#15803d" />
            <path d="M0,0 Q45,-12 75,-12 Q38,-5 0,0" fill="#22c55e" />
            <path d="M0,0 Q38,18 65,38 Q28,18 0,0" fill="#166534" />
          </g>
        </svg>
      </div>

      {/* Beach Towel / Chair Beach Decorations */}
      <div className="absolute bottom-4 left-[20%] opacity-20 sm:opacity-30 pointer-events-none text-3xl sm:text-4xl animate-float-slow">
        🏖️
      </div>
      <div className="absolute bottom-8 right-[22%] opacity-25 sm:opacity-40 pointer-events-none text-2xl sm:text-3xl animate-float-slow" style={{ animationDelay: '2s' }}>
        🍹
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col items-center text-center">
        {/* Animated Feature Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism border border-white/40 dark:border-slate-800/40 text-sky-700 dark:text-sky-300 font-semibold text-xs tracking-wider uppercase mb-8 shadow-md hover:scale-105 transition-all">
          <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
          <span>Plan Your Dream Island & City Getaways</span>
        </div>

        {/* Large Luxury Serif Heading */}
        <h1 className="font-serif font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-normal text-sky-950 dark:text-white leading-[1.15] mb-8 max-w-4xl animate-slide-up">
          Plan Your Perfect Trip with <span className="text-gradient">AI Travel Intelligence</span>
        </h1>

        {/* Dynamic Subheading */}
        <p className="max-w-2xl text-base sm:text-xl text-slate-700 dark:text-slate-300 font-normal leading-relaxed mb-12 animate-slide-up-delayed">
          Tell Explora your ideal destination, budget, and travel style. Our bespoke AI engine instantly drafts beautiful, highly curated itineraries complete with real-world budget insights.
        </p>

        {/* Interactive Trip Planner Widget */}
        <div className="w-full max-w-4xl p-6 sm:p-8 rounded-3xl glassmorphism-card shadow-2xl animate-fade-in-delayed border border-white/50 dark:border-slate-800/30">
          <form onSubmit={handleGenerateClick} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Destination Search Input */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-2.5 items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  Where is your next escape?
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Bali, Maldives, Paris..."
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 rounded-2xl border border-sky-100 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all font-medium"
                    required
                  />
                  <Compass className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-sky-400 pointer-events-none" />
                </div>
              </div>

              {/* Duration Select */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-2.5 items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  Trip Duration
                </label>
                <div className="relative">
                  <select
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-sky-100 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="3">3 Days (Weekend Getaway)</option>
                    <option value="5">5 Days (Perfect Retreat)</option>
                    <option value="7">7 Days (Full Vacation)</option>
                    <option value="10">10 Days (Grand Escape)</option>
                    <option value="14">14 Days (Tropical Journey)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-sky-600">
                    <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* Budget Range Slider */}
              <div className="text-left relative">
                <label className="flex text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-2.5 items-center gap-1.5 justify-between">
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    Trip Budget
                  </span>
                  <span className="text-sky-700 dark:text-sky-300 font-bold font-display text-sm">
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
                    className="w-full h-2 bg-sky-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-600 dark:accent-sky-400 focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-sky-600/70 dark:text-slate-400 mt-2">
                    <span>$500</span>
                    <span>$5,000</span>
                    <span>$10,000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Travel Style Selector */}
            <div className="text-left border-t border-sky-100/50 dark:border-slate-800/40 pt-5">
              <label className="flex text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-3 items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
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
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 border ${
                        active
                          ? 'bg-sky-600 border-sky-600 text-white shadow-md shadow-sky-500/20'
                          : 'bg-white/40 dark:bg-slate-900/30 border-sky-100 dark:border-slate-800/40 text-sky-900 dark:text-slate-300 hover:border-sky-500/40 hover:bg-white/70 dark:hover:bg-slate-800/30'
                      }`}
                    >
                      {interest.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generate CTA Button (Beautiful Sunset/Sunrise Gradient) */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 font-bold rounded-2xl text-white bg-linear-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 active:scale-95 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-2.5 mx-auto text-base"
              >
                <Sparkles className="h-5 w-5 text-amber-200 animate-pulse" />
                Generate AI Travel Itinerary
                <ArrowRight className="h-5 w-5 ml-1 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ── Layer 6: Ocean Wave Divider at bottom ── */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-10 overflow-hidden">
        {/* Wave 2 - Back wave (deep ocean, slightly slower) */}
        <svg className="absolute bottom-3 left-0 w-[200%] h-16 fill-sky-400/20 dark:fill-slate-900/40 animate-wave-move-slow" viewBox="0 0 1440 74" preserveAspectRatio="none">
          <path d="M0,32L120,37.3C240,43,480,53,720,53.3C960,53,1200,43,1320,37.3L1440,32L1440,74L1320,74C1200,74,960,74,720,74C480,74,240,74,120,74L0,74Z" />
        </svg>
        
        {/* Wave 1 - Front wave (light sand-colored or light water foam) */}
        <svg className="absolute bottom-0 left-0 w-[200%] h-12 fill-amber-50/40 dark:fill-slate-950/70 animate-wave-move-fast" viewBox="0 0 1440 74" preserveAspectRatio="none">
          <path d="M0,32L120,37.3C240,43,480,53,720,53.3C960,53,1200,43,1320,37.3L1440,32L1440,74L1320,74C1200,74,960,74,720,74C480,74,240,74,120,74L0,74Z" />
        </svg>
      </div>
    </section>
  );
}
