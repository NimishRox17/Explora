import React from 'react';
import { Sparkles, DollarSign, CloudSun, Globe } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: <Sparkles className="h-6 w-6 text-violet-600 dark:text-violet-400" />,
      title: 'AI Interest Optimization',
      description: 'Advanced semantic modeling matches day-by-day activities directly to your interest chips (adventure, culture, luxury).',
      color: 'from-violet-500/10 to-purple-500/10',
    },
    {
      icon: <DollarSign className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: 'Smart Budget Allocation',
      description: 'Instantly divides costs into flights, accommodation, food, and activities based on your maximum budget limits.',
      color: 'from-teal-500/10 to-emerald-500/10',
    },
    {
      icon: <CloudSun className="h-6 w-6 text-amber-600 dark:text-amber-400" />,
      title: 'Weather-Optimized Routing',
      description: 'Explora reads live meteorological averages to ensure outdoor excursions are scheduled during optimal sunshine ranges.',
      color: 'from-amber-500/10 to-orange-500/10',
    },
    {
      icon: <Globe className="h-6 w-6 text-rose-600 dark:text-rose-400" />,
      title: 'Offline Explorer Access',
      description: 'Export all itinerary checklist progress, budget allocations, and timelines to open without cell data fees.',
      color: 'from-rose-500/10 to-red-500/10',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background visual shapes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-violet-500/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-teal-500/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-900 dark:text-white mb-4">
            Key Platform Features
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Explora leverages advanced travel algorithms to provide you with everything required for an optimized itinerary.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureList.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl glassmorphism-card border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-violet-500/30 dark:hover:border-violet-500/20 flex flex-col sm:flex-row gap-6 text-left"
            >
              {/* Feature background glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-[100px] pointer-events-none`} />

              {/* Icon shell */}
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100 self-start shadow-inner group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                <div className="group-hover:text-white group-hover:invert-0 transition-colors">
                  {feature.icon}
                </div>
              </div>

              {/* Description Block */}
              <div className="flex-1">
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white mb-3 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
