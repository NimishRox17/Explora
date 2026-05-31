import React from 'react';
import { Sparkles, DollarSign, CloudSun, Globe } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: <Sparkles className="h-6 w-6 text-sky-600 dark:text-sky-400" />,
      title: 'AI Interest Optimization',
      description: 'Advanced semantic modeling matches day-by-day tropical activities directly to your interest preferences (adventure, culture, luxury).',
      color: 'from-sky-500/10 to-cyan-500/10',
      hoverIconBg: 'group-hover:bg-sky-600',
      hoverTitleColor: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
    },
    {
      icon: <DollarSign className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: 'Smart Budget Allocation',
      description: 'Instantly divides travel costs into resorts, local sailing, dining, and adventure based on your custom budget slider.',
      color: 'from-emerald-500/10 to-teal-500/10',
      hoverIconBg: 'group-hover:bg-emerald-600',
      hoverTitleColor: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
    },
    {
      icon: <CloudSun className="h-6 w-6 text-amber-500 dark:text-amber-400" />,
      title: 'Climate-Optimized Routing',
      description: 'Explora tracks live meteorological patterns to ensure beach lounging and ocean dives are scheduled under perfect sunny sky windows.',
      color: 'from-amber-500/10 to-orange-500/10',
      hoverIconBg: 'group-hover:bg-amber-500',
      hoverTitleColor: 'group-hover:text-amber-500 dark:group-hover:text-amber-400',
    },
    {
      icon: <Globe className="h-6 w-6 text-orange-500 dark:text-orange-400" />,
      title: 'Offline Explorer Access',
      description: 'Export all itinerary maps, sand checklists, budget allocations, and timelines to load on-the-go with zero cellular roaming fees.',
      color: 'from-orange-500/10 to-rose-500/10',
      hoverIconBg: 'group-hover:bg-orange-500',
      hoverTitleColor: 'group-hover:text-orange-500 dark:group-hover:text-orange-400',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-amber-50/10 to-transparent">
      {/* Background visual shapes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-200/10 dark:bg-sky-500/5 rounded-full filter blur-[80px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-amber-100/10 dark:bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl tracking-normal text-sky-950 dark:text-white mb-4">
            Key Platform Capabilities
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
            Explora leverages high-end travel algorithms to provide you with everything required for an exceptionally calculated island or city itinerary.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureList.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl glassmorphism-card border border-white/50 dark:border-slate-800/40 relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-sky-300/40 dark:hover:border-sky-900/40 flex flex-col sm:flex-row gap-6 text-left bg-amber-50/10 dark:bg-slate-900/60"
            >
              {/* Feature background glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-[100px] pointer-events-none`} />

              {/* Icon shell */}
              <div className={`p-4 rounded-2xl bg-sky-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100 self-start shadow-inner group-hover:scale-110 ${feature.hoverIconBg} group-hover:text-white transition-all duration-300`}>
                <div className="group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
              </div>

              {/* Description Block */}
              <div className="flex-1">
                <h3 className={`font-display font-extrabold text-xl text-sky-950 dark:text-white mb-3 ${feature.hoverTitleColor} transition-colors duration-300`}>
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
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
