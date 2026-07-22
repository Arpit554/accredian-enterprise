'use client';

import React from 'react';
import { ENGAGEMENT_STEPS } from '../data/contentData';
import { SearchCheck, Layers, Rocket, ArrowRight } from 'lucide-react';

interface EngagementProcessProps {
  onOpenDemo: () => void;
}

export const EngagementProcess: React.FC<EngagementProcessProps> = ({ onOpenDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'SearchCheck': return <SearchCheck className="w-8 h-8 text-blue-600" />;
      case 'Layers': return <Layers className="w-8 h-8 text-indigo-600" />;
      case 'Rocket': return <Rocket className="w-8 h-8 text-sky-600" />;
      default: return <SearchCheck className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 border border-indigo-100 px-3.5 py-1 rounded-full">
            Our Structured Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            How Accredian Delivers Enterprise Results
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            A proven 3-step corporate engagement framework engineered to align learning outcomes directly with business performance.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {ENGAGEMENT_STEPS.map((stepItem, idx) => (
            <div
              key={idx}
              className="relative bg-slate-50/80 rounded-3xl p-8 border border-slate-200 hover:bg-white hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Step Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getIcon(stepItem.icon)}
                </div>
                <span className="text-4xl font-black text-slate-200 group-hover:text-blue-500/20 transition-colors">
                  {stepItem.step}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {stepItem.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {stepItem.description}
                </p>
              </div>

              {/* Bottom accent indicator */}
              <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span>Phase {stepItem.step} Execution</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Callout */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenDemo}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 transition-all inline-flex items-center gap-2"
          >
            <span>Request a Complimentary Skill Gap Analysis</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
