import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  DollarSign, 
  Calendar, 
  CheckSquare, 
  Square, 
  Clock, 
  Map, 
  Luggage, 
  TrendingUp, 
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function ItineraryPlanner({ 
  destination, 
  budget, 
  duration, 
  interests, 
  isGenerating, 
  setIsGenerating, 
  hasPlan, 
  setHasPlan 
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [loadingStep, setLoadingStep] = useState(0);
  const [expandedDay, setExpandedDay] = useState(1);
  const [checkedActivities, setCheckedActivities] = useState({});
  const [checkedPackItems, setCheckedPackItems] = useState({});

  const loadingSteps = [
    "Reading flight patterns and weather models...",
    "Scanning premier accommodation portals within budget...",
    "Curating culinary hotspots and high-rated experiences...",
    "Designing logical daily route progressions...",
    "Finalizing customized Explora digital itinerary..."
  ];

  // Simulating the AI plan generation
  useEffect(() => {
    if (isGenerating) {
      setLoadingStep(0);
      const timer = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev >= loadingSteps.length - 1) {
            clearInterval(timer);
            setTimeout(() => {
              setIsGenerating(false);
              setHasPlan(true);
              // Scroll down to the planner section
              const element = document.getElementById('planner');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 800);
            return prev;
          }
          return prev + 1;
        });
      }, 900);
      return () => clearInterval(timer);
    }
  }, [isGenerating]);

  if (!isGenerating && !hasPlan) return null;

  // Let's dynamically calculate pricing splits based on budget
  const accomodationCost = Math.round(budget * 0.35);
  const flightCost = Math.round(budget * 0.25);
  const foodCost = Math.round(budget * 0.20);
  const activitiesCost = Math.round(budget * 0.20);
  const totalCost = accomodationCost + flightCost + foodCost + activitiesCost;
  const dailySpend = Math.round((foodCost + activitiesCost) / duration);

  // Generate packing list items dynamically based on interests & destination
  const getPackingList = () => {
    const list = [
      { category: 'Essentials', items: ['Passport & Travel Visas', 'Credit Cards & Local Currency', 'Phone & Chargers', 'Universal Power Adapter', 'Basic toiletries & medications'] },
      { category: 'Clothing', items: ['Comfortable walking shoes', 'Versatile layering jackets', 'Casual outfits', 'Sunglasses & Sunscreen'] }
    ];

    const specificItems = [];
    if (interests.includes('adventure')) {
      specificItems.push('Hiking boots & trail gear', 'Waterproof windbreaker', 'Refillable insulated water bottle');
    }
    if (interests.includes('foodie')) {
      specificItems.push('Digestive enzymes/antacids', 'Elegant dining attire');
    }
    if (interests.includes('culture')) {
      specificItems.push('Notebook & pen', 'Noise-canceling headphones', 'Light scarf (for temple visits)');
    }
    if (interests.includes('relax')) {
      specificItems.push('Swimwear & beach cover-ups', 'E-reader or books', 'Comfortable sandals');
    }
    if (interests.includes('nature')) {
      specificItems.push('Bug repellent spray', 'Binoculars', 'Durable day-pack');
    }
    if (interests.includes('luxury')) {
      specificItems.push('Formal evening wear', 'Premium sunglasses', 'Travel steamer');
    }

    if (specificItems.length > 0) {
      list.push({ category: 'Style Specific', items: specificItems });
    }

    return list;
  };

  // Generate activities based on duration and interests
  const getActivities = () => {
    const days = [];
    
    // Style presets based on interests
    const morningActivities = [
      { text: "Sunrise walking tour of scenic spots", category: "culture" },
      { text: "Guided hike up local nature trails", category: "nature" },
      { text: "Local breakfast safari at organic markets", category: "foodie" },
      { text: "Coastal beach meditation & paddleboarding", category: "relax" },
      { text: "Thrilling morning canopy zip-lining", category: "adventure" },
      { text: "Private VIP art gallery showing", category: "luxury" }
    ];

    const afternoonActivities = [
      { text: "Hidden boutique and craft market exploration", category: "culture" },
      { text: "Riverside kayaking and waterfall exploration", category: "adventure" },
      { text: "Gourmet culinary cooking workshop", category: "foodie" },
      { text: "Leisurely afternoon spa recovery & hot springs", category: "relax" },
      { text: "Botanical gardens and bird sanctuary tour", category: "nature" },
      { text: "Private luxury yacht cruise along the bay", category: "luxury" }
    ];

    const eveningActivities = [
      { text: "Sunset dining overlooking iconic historical sites", category: "culture" },
      { text: "Fine dining Michelin-starred dinner tasting menu", category: "foodie" },
      { text: "Night hike to witness bioluminescence or stars", category: "nature" },
      { text: "Ambient lounge jazz session with signature cocktails", category: "relax" },
      { text: "Night food street-market exploration tour", category: "adventure" },
      { text: "High-end skyline bar pairing and networking", category: "luxury" }
    ];

    const filterActivity = (list, dayIndex) => {
      // Find matching interest categories or fall back to index cycling
      const matches = list.filter(act => interests.includes(act.category));
      if (matches.length > 0) {
        return matches[dayIndex % matches.length].text;
      }
      return list[dayIndex % list.length].text;
    };

    for (let i = 1; i <= duration; i++) {
      days.push({
        day: i,
        title: `Explore the Local Gems of ${destination}`,
        schedule: [
          { time: '09:00 AM', activity: filterActivity(morningActivities, i), type: 'Morning' },
          { time: '02:00 PM', activity: filterActivity(afternoonActivities, i), type: 'Afternoon' },
          { time: '07:00 PM', activity: filterActivity(eveningActivities, i), type: 'Evening' }
        ]
      });
    }
    return days;
  };

  const activityList = getActivities();
  const packingList = getPackingList();

  const toggleActivity = (dayIndex, actIndex) => {
    const key = `${dayIndex}-${actIndex}`;
    setCheckedActivities(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const togglePackingItem = (catIndex, itemIndex) => {
    const key = `${catIndex}-${itemIndex}`;
    setCheckedPackItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <section id="planner" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/30">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-180 h-180 bg-teal-500/5 dark:bg-teal-500/3 rounded-full filter blur-[120px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Loading AI Planning State */}
        {isGenerating && (
          <div className="p-8 sm:p-12 rounded-3xl glassmorphism-card text-center flex flex-col items-center justify-center border border-white/20 dark:border-slate-800/20 shadow-2xl relative overflow-hidden min-h-[400px]">
            {/* Pulsing AI Indicator */}
            <div className="p-5 rounded-2xl bg-linear-to-tr from-violet-600 to-teal-400 text-white shadow-xl shadow-violet-500/20 mb-8 animate-bounce relative">
              <Sparkles className="h-10 w-10" />
            </div>

            {/* Spinner Progress bar */}
            <div className="w-full max-w-md h-2 bg-slate-200 dark:bg-slate-800 rounded-full mb-6 overflow-hidden">
              <div 
                className="h-full bg-linear-to-r from-violet-600 to-teal-400 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
              />
            </div>

            {/* Text description carousel */}
            <div className="h-16 flex items-center justify-center">
              <p className="text-lg font-display font-semibold text-slate-800 dark:text-slate-200 animate-pulse text-gradient">
                {loadingSteps[loadingStep]}
              </p>
            </div>
            
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-6 font-semibold">
              Step {loadingStep + 1} of {loadingSteps.length} • Explora AI Engine
            </p>
          </div>
        )}

        {/* Generated Itinerary Plan Dashboard */}
        {!isGenerating && hasPlan && (
          <div className="rounded-3xl glassmorphism-card border border-white/25 dark:border-slate-800/30 shadow-2xl overflow-hidden animate-slide-up">
            
            {/* Header Hero Banner */}
            <div className="p-6 sm:p-8 bg-linear-to-r from-violet-600/90 to-teal-600/90 dark:from-violet-950/70 dark:to-teal-950/70 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white font-semibold text-xs tracking-wider uppercase mb-3 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Plan Formulated
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
                  Your Custom Trip to {destination}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-100/95">
                <span className="flex items-center gap-1 bg-black/10 px-3 py-1.5 rounded-xl backdrop-blur-md">
                  <Calendar className="h-4 w-4 text-teal-300" />
                  {duration} Days
                </span>
                <span className="flex items-center gap-1 bg-black/10 px-3 py-1.5 rounded-xl backdrop-blur-md">
                  <DollarSign className="h-4 w-4 text-teal-300" />
                  ${budget} Max
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200/50 dark:border-slate-800/40 bg-white/30 dark:bg-slate-900/10">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-4 font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors border-b-2 flex items-center justify-center gap-2 ${
                  activeTab === 'overview'
                    ? 'border-violet-600 text-violet-600 dark:border-violet-400 dark:text-violet-400 bg-slate-50/50 dark:bg-slate-900/20'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                Overview
              </button>
              <button
                onClick={() => setActiveTab('itinerary')}
                className={`flex-1 py-4 font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors border-b-2 flex items-center justify-center gap-2 ${
                  activeTab === 'itinerary'
                    ? 'border-violet-600 text-violet-600 dark:border-violet-400 dark:text-violet-400 bg-slate-50/50 dark:bg-slate-900/20'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <Map className="h-4 w-4" />
                Itinerary
              </button>
              <button
                onClick={() => setActiveTab('packing')}
                className={`flex-1 py-4 font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors border-b-2 flex items-center justify-center gap-2 ${
                  activeTab === 'packing'
                    ? 'border-violet-600 text-violet-600 dark:border-violet-400 dark:text-violet-400 bg-slate-50/50 dark:bg-slate-900/20'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <Luggage className="h-4 w-4" />
                Packing List
              </button>
            </div>

            {/* Tab Panes */}
            <div className="p-6 sm:p-8">
              
              {/* Tab 1: Overview and Budget */}
              {activeTab === 'overview' && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Summary Stat Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 text-center">
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Total Estimated</p>
                      <p className="text-2xl font-display font-extrabold text-slate-800 dark:text-white">${totalCost.toLocaleString()}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 text-center">
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Daily Allowance</p>
                      <p className="text-2xl font-display font-extrabold text-teal-600 dark:text-teal-400">${dailySpend}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 text-center">
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Travel Style</p>
                      <p className="text-sm font-display font-extrabold text-violet-600 dark:text-violet-400 uppercase tracking-wider mt-1.5">
                        {budget < 2500 ? '🎒 Budget Friendly' : budget < 6000 ? '🌟 Moderate Explorer' : '💎 Elite Luxury'}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 text-center">
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Generated In</p>
                      <p className="text-2xl font-display font-extrabold text-slate-800 dark:text-white">2.8s</p>
                    </div>
                  </div>

                  {/* Budget Allocation Progress Bars */}
                  <div>
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-1.5">
                      <DollarSign className="h-5 w-5 text-violet-500" />
                      Budget Cost Allocation
                    </h3>
                    <div className="space-y-4">
                      {/* Accomodation */}
                      <div>
                        <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          <span>🏨 Accommodation (35%)</span>
                          <span>${accomodationCost.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-violet-500 rounded-full" style={{ width: '35%' }} />
                        </div>
                      </div>

                      {/* Flights */}
                      <div>
                        <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          <span>✈️ Flights & Transit (25%)</span>
                          <span>${flightCost.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-teal-400 rounded-full" style={{ width: '25%' }} />
                        </div>
                      </div>

                      {/* Food */}
                      <div>
                        <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          <span>🍴 Dining & Food (20%)</span>
                          <span>${foodCost.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: '20%' }} />
                        </div>
                      </div>

                      {/* Activities */}
                      <div>
                        <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          <span>🎭 Sightseeing & Activities (20%)</span>
                          <span>${activitiesCost.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-400 rounded-full" style={{ width: '20%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pro Tip */}
                  <div className="p-4 rounded-2xl bg-violet-500/5 border border-violet-500/10 flex items-start gap-3">
                    <Info className="h-5 w-5 text-violet-500 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      <strong className="text-slate-800 dark:text-slate-200">Explora AI Tip:</strong> Accommodations and transit cost scales can be optimized by traveling 2 weeks before or after local peak holiday dates. Try matching these rates using integrated portals.
                    </p>
                  </div>

                </div>
              )}

              {/* Tab 2: Day-by-Day Accordion Itinerary */}
              {activeTab === 'itinerary' && (
                <div className="space-y-4 animate-fade-in">
                  {activityList.map((dayPlan) => {
                    const isExpanded = expandedDay === dayPlan.day;
                    return (
                      <div 
                        key={dayPlan.day} 
                        className="rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-white/30 dark:bg-slate-900/35 overflow-hidden transition-all duration-300"
                      >
                        {/* Day Title Bar Toggle */}
                        <button
                          onClick={() => setExpandedDay(isExpanded ? null : dayPlan.day)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left font-bold font-display text-slate-800 dark:text-slate-100 hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="shrink-0 flex items-center justify-center h-8 w-8 rounded-lg bg-violet-600 text-white font-bold text-sm">
                              D{dayPlan.day}
                            </span>
                            <span className="text-sm sm:text-base">{dayPlan.title}</span>
                          </div>
                          {isExpanded ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
                        </button>

                        {/* Day Activities Checklist */}
                        {isExpanded && (
                          <div className="px-5 pb-5 pt-2 border-t border-slate-200/50 dark:border-slate-800/40 space-y-4 divide-y divide-slate-100 dark:divide-slate-800/40">
                            {dayPlan.schedule.map((item, index) => {
                              const activityKey = `${dayPlan.day}-${index}`;
                              const isDone = checkedActivities[activityKey];
                              return (
                                <div 
                                  key={index} 
                                  onClick={() => toggleActivity(dayPlan.day, index)}
                                  className={`flex items-start gap-4 pt-3.5 first:pt-0 cursor-pointer group transition-colors`}
                                >
                                  <div className="mt-1 text-violet-500 hover:scale-110 active:scale-95 transition-all shrink-0">
                                    {isDone 
                                      ? <CheckSquare className="h-5 w-5 text-teal-500" /> 
                                      : <Square className="h-5 w-5 text-slate-400 dark:text-slate-600 group-hover:text-violet-500" />
                                    }
                                  </div>
                                  <div className="flex-1 text-left">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                        <Clock className="h-3 w-3" />
                                        {item.time} ({item.type})
                                      </span>
                                    </div>
                                    <p className={`text-sm sm:text-base font-semibold leading-relaxed transition-all ${
                                      isDone ? 'line-through text-slate-400 dark:text-slate-600 font-normal' : 'text-slate-700 dark:text-slate-200'
                                    }`}>
                                      {item.activity}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab 3: Interactive Packing List */}
              {activeTab === 'packing' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in text-left">
                  {packingList.map((categoryBlock, catIndex) => (
                    <div 
                      key={categoryBlock.category} 
                      className="p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-white/30 dark:bg-slate-900/35"
                    >
                      <h4 className="font-display font-extrabold text-sm sm:text-base uppercase tracking-wider text-slate-800 dark:text-slate-200 border-b border-slate-200/50 dark:border-slate-800/40 pb-2.5 mb-4">
                        {categoryBlock.category}
                      </h4>
                      <ul className="space-y-3">
                        {categoryBlock.items.map((item, itemIndex) => {
                          const packKey = `${catIndex}-${itemIndex}`;
                          const isPacked = checkedPackItems[packKey];
                          return (
                            <li 
                              key={itemIndex}
                              onClick={() => togglePackingItem(catIndex, itemIndex)}
                              className="flex items-center gap-3 cursor-pointer group"
                            >
                              <div className="text-violet-500 hover:scale-110 active:scale-95 transition-all shrink-0">
                                {isPacked 
                                  ? <CheckSquare className="h-4 w-4 text-teal-500" /> 
                                  : <Square className="h-4 w-4 text-slate-400 dark:text-slate-600 group-hover:text-violet-500" />
                                }
                              </div>
                              <span className={`text-sm font-semibold transition-all leading-normal ${
                                isPacked ? 'line-through text-slate-400 dark:text-slate-600 font-normal' : 'text-slate-600 dark:text-slate-300'
                              }`}>
                                {item}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
