import React from 'react';
import { Sliders, Sparkles, Map } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: <Sliders className="h-6 w-6 text-sky-600 dark:text-sky-400" />,
      title: 'Specify Travel Style',
      description: 'Input your destination, choose a duration, adjust budget parameters, and pick your favorite resort or adventure vibes.',
    },
    {
      number: '02',
      icon: <Sparkles className="h-6 w-6 text-amber-500 dark:text-amber-400" />,
      title: 'AI Synthesis Engine',
      description: 'Explora AI dynamically calculates seasonal flights, luxury islands, dining, and premium attractions within seconds.',
    },
    {
      number: '03',
      icon: <Map className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: 'Get Your Custom Guide',
      description: 'Download beautiful interactive day-by-day maps, customizable packing templates, and fully managed travel costs.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-sky-50/30 dark:bg-slate-900/10">
      
      {/* Background soft blurs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-sky-200/10 dark:bg-sky-500/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-amber-100/10 dark:bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl tracking-normal text-sky-950 dark:text-white mb-4">
            How Explora Crafts Your Escape
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
            Discover how easy it is to go from a vacation daydream to an exceptionally curated tropical guide.
          </p>
        </div>

        {/* Steps Grid connected by subtle lines */}
        <div className="relative">
          {/* Connecting Line for desktop (sky to sunset orange to sky gradient) */}
          <div className="hidden lg:block absolute top-20 left-[15%] right-[15%] h-0.5 bg-linear-to-r from-sky-400/25 via-amber-400/30 to-emerald-400/25 z-0 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                className="group flex flex-col items-center text-center p-6 rounded-3xl transition-all duration-300 hover:bg-white dark:hover:bg-slate-900/20 hover:shadow-xl hover:shadow-sky-900/5 dark:hover:shadow-black/15 border border-transparent hover:border-sky-100/40 dark:hover:border-slate-800/30"
              >
                {/* Numeric Indicator */}
                <span className="text-[5.5rem] font-display font-extrabold text-sky-200/50 dark:text-sky-900/20 select-none leading-none mb-2 block group-hover:scale-105 transition-transform duration-300">
                  {step.number}
                </span>

                {/* Icon Shell (Hover triggers sunset gradient background) */}
                <div className="p-4.5 rounded-2xl bg-white dark:bg-slate-900 shadow-md border border-sky-100/50 dark:border-slate-800/45 mb-6 group-hover:bg-linear-to-r group-hover:from-sky-500 group-hover:to-cyan-500 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-sky-500/10 transition-all duration-300">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Text Description */}
                <h3 className="font-display font-extrabold text-xl text-sky-950 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm font-medium">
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
