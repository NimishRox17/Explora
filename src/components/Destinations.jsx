import React, { useState } from 'react';
import { Search, MapPin, Star, ArrowRight } from 'lucide-react';

export default function Destinations({ onSelectDestination }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: '🌍 All Spots' },
    { id: 'beach', label: '🏖️ Beach' },
    { id: 'mountain', label: '🏔️ Mountain' },
    { id: 'city', label: '🏙️ City' },
    { id: 'culture', label: '🏛️ Culture' },
  ];

  const destinationsList = [
    {
      id: 1,
      name: 'Paris, France',
      category: 'city',
      rating: 4.9,
      reviews: 1240,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      badge: 'Romantic',
      price: '$1,200',
    },
    {
      id: 2,
      name: 'Tokyo, Japan',
      category: 'city',
      rating: 4.9,
      reviews: 980,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80',
      badge: 'Trending',
      price: '$1,500',
    },
    {
      id: 3,
      name: 'Bali, Indonesia',
      category: 'beach',
      rating: 4.8,
      reviews: 1450,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      badge: 'Tropical',
      price: '$850',
    },
    {
      id: 4,
      name: 'Rome, Italy',
      category: 'culture',
      rating: 4.8,
      reviews: 860,
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80',
      badge: 'Historic',
      price: '$1,100',
    },
    {
      id: 5,
      name: 'Swiss Alps, Switzerland',
      category: 'mountain',
      rating: 4.9,
      reviews: 730,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      badge: 'Adventure',
      price: '$1,800',
    },
    {
      id: 6,
      name: 'New York City, USA',
      category: 'city',
      rating: 4.7,
      reviews: 1120,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
      badge: 'Iconic',
      price: '$1,400',
    },
  ];

  const filteredDestinations = destinationsList.filter((dest) => {
    const matchesFilter = activeFilter === 'all' || dest.category === activeFilter;
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="destinations" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-900 dark:text-white mb-4">
            Popular Destinations
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Explore curated global locations highly recommended by travelers. Click any destination to instantly customize it with the Explora AI engine.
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
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  activeFilter === filter.id
                    ? 'bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-md'
                    : 'bg-white/40 dark:bg-slate-900/35 border-slate-200 dark:border-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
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
              placeholder="Search spots..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/30 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all text-sm font-medium"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          </div>
        </div>

        {/* Grid cards */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="group relative rounded-3xl glassmorphism-card border border-slate-200/50 dark:border-slate-800/40 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-350 flex flex-col"
              >
                {/* Visual Image container with badges */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Glass Card Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-slate-950/70 text-white font-semibold text-xs uppercase tracking-wider backdrop-blur-md">
                    {dest.badge}
                  </span>
                  {/* Rating Badge */}
                  <span className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/90 text-slate-900 font-bold text-xs shadow-md">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {dest.rating}
                  </span>
                </div>

                {/* Card Info details */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white flex items-center gap-1.5 mb-2">
                      <MapPin className="h-4 w-4 text-violet-500" />
                      {dest.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
                      Estimated {dest.category} escape • {dest.reviews} reviews
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-auto">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Starting Budget</p>
                      <p className="text-xl font-display font-extrabold text-slate-800 dark:text-white">{dest.price}</p>
                    </div>
                    <button
                      onClick={() => onSelectDestination(dest.name)}
                      className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-violet-600 bg-violet-50 hover:bg-violet-100 dark:text-violet-400 dark:bg-violet-500/10 dark:hover:bg-violet-500/20 active:scale-95 transition-all"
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
