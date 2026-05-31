import React, { useState } from 'react';
import { Search, MapPin, Star, ArrowRight } from 'lucide-react';

export default function Destinations({ onSelectDestination }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: '🌍 All Escapes' },
    { id: 'beach', label: '🏖️ Tropical Beaches' },
    { id: 'city', label: '🏙️ Iconic Cities' },
    { id: 'mountain', label: '🏔️ Mountain Peaks' },
  ];

  const destinationsList = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      category: 'beach',
      rating: 4.9,
      reviews: 1840,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      badge: 'Tropical Paradise',
      price: '$850',
      stats: '🌡️ 29°C · ✈️ 10h flight',
    },
    {
      id: 2,
      name: 'Maldives, Indian Ocean',
      category: 'beach',
      rating: 5.0,
      reviews: 2150,
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80',
      badge: 'Luxury Resort',
      price: '$1,950',
      stats: '🌡️ 30°C · ⛵ Overwater Villa',
    },
    {
      id: 3,
      name: 'Paris, France',
      category: 'city',
      rating: 4.8,
      reviews: 3120,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      badge: 'Romantic City',
      price: '$1,200',
      stats: '🌡️ 19°C · 🏛️ Louvre & Cafés',
    },
    {
      id: 4,
      name: 'Dubai, UAE',
      category: 'city',
      rating: 4.9,
      reviews: 1540,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
      badge: 'Futuristic Luxury',
      price: '$1,600',
      stats: '🌡️ 33°C · 🏙️ Burj Khalifa',
    },
    {
      id: 5,
      name: 'Swiss Alps, Switzerland',
      category: 'mountain',
      rating: 4.9,
      reviews: 950,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      badge: 'Snowy Escape',
      price: '$1,800',
      stats: '🌡️ 8°C · 🏂 Ski Slopes',
    },
    {
      id: 6,
      name: 'Santorini, Greece',
      category: 'beach',
      rating: 4.9,
      reviews: 1720,
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
      badge: 'Ocean Sunset',
      price: '$1,400',
      stats: '🌡️ 26°C · 🏘️ White Villas',
    },
  ];

  const filteredDestinations = destinationsList.filter((dest) => {
    const matchesFilter = activeFilter === 'all' || dest.category === activeFilter;
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="destinations" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-sky-50/20 to-transparent dark:via-slate-950/20">
      
      {/* Wave SVG accent top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 opacity-40 dark:opacity-20 pointer-events-none">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#bae6fd"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl tracking-normal text-sky-950 dark:text-white mb-4">
            Popular Exotic Escapes
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
            Explore curated tropical islands and cultural hubs. Click "Plan Now" to instantly load one into our AI itinerary planner.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  activeFilter === filter.id
                    ? 'bg-sky-600 border-sky-600 text-white dark:bg-sky-500 dark:border-sky-500 dark:text-white shadow-lg shadow-sky-600/10'
                    : 'bg-white/70 dark:bg-slate-900/40 border-sky-100 dark:border-slate-800/40 text-sky-900 dark:text-slate-300 hover:border-sky-300 dark:hover:border-slate-700'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search beaches or cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-100 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/30 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all text-sm font-medium"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sky-500" />
          </div>
        </div>

        {/* Grid cards */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="group relative rounded-3xl glassmorphism-card border border-white/50 dark:border-slate-800/40 overflow-hidden shadow-xl shadow-sky-950/5 dark:shadow-black/25 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 flex flex-col"
              >
                {/* Visual Image container with badges */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Sunset/Sand-gradient card overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-950/40 to-transparent opacity-60 pointer-events-none" />

                  {/* Glass Card Badge */}
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl bg-sky-950/70 text-white font-bold text-xs uppercase tracking-wider backdrop-blur-md">
                    {dest.badge}
                  </span>
                  {/* Rating Badge */}
                  <span className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/95 text-slate-900 font-extrabold text-xs shadow-md">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {dest.rating}
                  </span>

                  {/* Stats Overlay at bottom of Image */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white text-xs font-bold bg-sky-950/60 px-3.5 py-2 rounded-xl backdrop-blur-xs">
                    <span>{dest.stats}</span>
                  </div>
                </div>

                {/* Card Info details */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-sky-950 dark:text-white flex items-center gap-1.5 mb-2">
                      <MapPin className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
                      {dest.name}
                    </h3>
                    <p className="text-xs font-semibold text-sky-800/60 dark:text-slate-400 uppercase tracking-wider mb-6">
                      Bespoke {dest.category} Escape · {dest.reviews.toLocaleString()} global votes
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-sky-100 dark:border-slate-800/40 pt-4 mt-auto">
                    <div>
                      <p className="text-[10px] font-bold text-sky-600/70 dark:text-slate-400 uppercase tracking-widest">Starts at</p>
                      <p className="text-xl font-display font-extrabold text-sky-950 dark:text-white">{dest.price}</p>
                    </div>
                    <button
                      onClick={() => onSelectDestination(dest.name)}
                      className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:scale-95 transition-all shadow-md shadow-orange-500/10"
                    >
                      Plan Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-slate-400 dark:text-slate-500">No destinations found matching your search.</p>
          </div>
        )}

      </div>
    </section>
  );
}
