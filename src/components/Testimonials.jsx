import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Adventure Blogger',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      comment: 'Explora saved me hours of manual trip research for my Swiss Alps trek! The AI budget splits are amazingly precise, and the packing checklists matched my climbing style exactly.',
    },
    {
      name: 'Marcus Chen',
      role: 'Executive Chef & Foodie',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      comment: 'The foodie recommendations for Tokyo were absolute culinary gold. I visited three local sushi spots I never would have found in standard travel books. Extremely impressive!',
    },
    {
      name: 'Elena Rostova',
      role: 'Family Travel Curator',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      comment: 'Planing a week-long historic Rome vacation with young toddlers felt overwhelming. Explora structured perfect 3-hour morning/afternoon modules with scenic breaks. A absolute game-changer.',
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-gradient-to-b from-amber-50/20 via-amber-50/40 to-sky-50/30 dark:from-slate-950 dark:via-slate-900/40 dark:to-slate-950">
      
      {/* Background blurs */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-80 h-80 bg-sky-200/10 dark:bg-sky-500/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-y-1/2 w-80 h-80 bg-amber-100/10 dark:bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl tracking-normal text-sky-950 dark:text-white mb-4">
            Traveler Testimonials
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
            Hear from global explorers who have structured their vacations using the Explora travel engine.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl glassmorphism-card border border-white/50 dark:border-slate-800/40 relative hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between text-left bg-white/70 dark:bg-slate-900/60"
            >
              {/* Quote Graphic decoration (sunset orange accent) */}
              <Quote className="absolute top-6 right-8 h-10 w-10 text-orange-200/40 dark:text-orange-950/20 pointer-events-none transition-transform group-hover:scale-105" />

              <div>
                {/* Visual Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Main Review text */}
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-normal leading-relaxed italic mb-8 relative z-10 font-medium">
                  "{test.comment}"
                </p>
              </div>

              {/* User Avatar details */}
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-sky-500/30 dark:border-sky-500/20 shadow-md group-hover:scale-105 transition-transform"
                />
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-sky-950 dark:text-white">
                    {test.name}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
