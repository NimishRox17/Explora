import React from 'react';
import { Sliders, Sparkles, Map } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: <Sliders className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: 'Specify Parameters',
      description: 'Enter your preferred destination, adjust the budget range, select days, and click your favorite style chips.',
    },
    {
      number: '02',
      icon: <Sparkles className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: 'AI Synthesis',
      description: 'Our travel intelligence models analyze weather metrics, flights, accommodation, and curated activities in seconds.',
    },
    {
      number: '03',
      icon: <Map className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: 'Receive Custom Guide',
      description: 'Unlock a day-by-day itinerary, interactive packing checklists, and cost breakdowns to travel smarter.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-900 dark:text-white mb-4">
            How Explora Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Three simple steps to transition from vacation daydreaming to a perfectly calculated travel plan.
          </p>
        </div>

        {/* Steps Grid connected by subtle lines */}
        <div className="relative">
          {/* Connecting Line for desktop */}
          <div className="hidden lg:block absolute top-18 left-[15%] right-[15%] h-0.5 bg-linear-to-r from-violet-500/20 via-teal-500/20 to-violet-500/20 z-0 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                className="group flex flex-col items-center text-center p-6 rounded-3xl transition-all duration-300 hover:bg-white dark:hover:bg-slate-900/20 hover:shadow-xl hover:shadow-slate-100/5 dark:hover:shadow-black/10 border border-transparent hover:border-slate-200/40 dark:hover:border-slate-800/30"
              >
                {/* Numeric Indicator */}
                <span className="text-[5.5rem] font-display font-extrabold text-slate-200/50 dark:text-slate-800/20 select-none leading-none mb-2 block group-hover:scale-105 transition-transform duration-300">
                  {step.number}
                </span>

                {/* Icon Shell */}
                <div className="p-4.5 rounded-2xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800/45 mb-6 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="group-hover:text-white group-hover:invert-0 transition-colors">
                    {step.icon}
                  </div>
                </div>

                {/* Text Description */}
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
