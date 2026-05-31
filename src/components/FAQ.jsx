import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How accurate is the AI budget allocation cost metric?',
      a: 'Extremely reliable. Explora reads localized historical averages, tropical resort platforms, and restaurant indexes to estimate pricing. However, cost splits are references; local peak holiday weeks or flight booking dates will create variations.',
    },
    {
      q: 'Can I custom-edit the generated day-by-day plans?',
      a: 'Yes, absolutely! Every day-by-day itinerary contains interactive checkmarks allowing you to customize and check off items. You can also re-trigger the planner with alternative style chips (nature, luxury, foodie) for a modified guide.',
    },
    {
      q: 'Does Explora support offline access while traveling abroad?',
      a: 'Yes! Explora is designed SaaS-first with offline-friendly parameters. You can export the generated itineraries, packing lists, and budgets. Your progress remains active locally on your phone without cellular data fees.',
    },
    {
      q: 'How do I synchronize custom itineraries to my mobile calendar?',
      a: 'Once your plan is generated, click the "Export Calendar" button inside the overview tab (coming soon as a premium feature) to sync all activities directly into Apple, Google, or Outlook calendars in one click.',
    },
  ];

  const handleToggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-sky-50/10 to-transparent">
      
      {/* Background blurs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-sky-200/10 dark:bg-sky-500/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-y-1/2 w-80 h-80 bg-amber-100/10 dark:bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl tracking-normal text-sky-950 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
            Find answers to commonly asked questions about Explora itineraries, budget models, and offline operations.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-sky-300/60 dark:border-sky-800/40 bg-white/90 dark:bg-slate-900/80 shadow-lg shadow-sky-950/5' 
                    : 'border-white/60 dark:border-slate-800/40 bg-white/60 dark:bg-slate-900/45'
                }`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => handleToggle(idx)}
                  className={`w-full px-6 py-5 flex items-center justify-between text-left font-bold font-display text-sky-950 dark:text-slate-100 transition-colors gap-4 ${
                    isOpen ? 'bg-sky-50/40 dark:bg-slate-900/30' : 'hover:bg-sky-50/20 dark:hover:bg-slate-900/20'
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3 text-sm sm:text-base">
                    <HelpCircle className="h-5 w-5 text-sky-600 shrink-0" />
                    {faq.q}
                  </span>
                  {isOpen ? <ChevronUp className="h-5 w-5 text-sky-600" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
                </button>

                {/* Accordion content with sliding layout */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 opacity-100 border-t border-sky-100/50 dark:border-slate-800/40' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="px-6 py-5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed text-left font-medium">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
