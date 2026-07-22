'use client';

import React from 'react';
import { ACCREDIAN_EDGE_POINTS } from '../data/contentData';
import { GraduationCap, Briefcase, BarChart3, UserCheck, CheckCircle, ShieldCheck } from 'lucide-react';

interface AccredianEdgeProps {
  onOpenDemo: () => void;
}

export const AccredianEdge: React.FC<AccredianEdgeProps> = ({ onOpenDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-blue-600" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-indigo-600" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-sky-600" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-emerald-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest bg-sky-950/80 border border-sky-800/80 px-3.5 py-1 rounded-full">
            The Accredian Enterprise Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Why Enterprise Leaders Partner With Accredian
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-3">
            Combining academic rigor with corporate relevance to deliver measurable workforce transformation.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ACCREDIAN_EDGE_POINTS.map((point, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 rounded-3xl p-8 border border-slate-700/80 hover:border-sky-500/50 hover:bg-slate-800 transition-all duration-300 flex items-start gap-6 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                {getIcon(point.icon)}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                  {point.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feature Showcase Box */}
        <div className="mt-16 bg-gradient-to-r from-blue-950 via-slate-800 to-indigo-950 rounded-3xl p-8 sm:p-10 border border-blue-900/50 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                Enterprise ROI & Guarantee
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Empower your HR & L&D teams with transparent, real-time analytics
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Track learner progression, masterclass engagement, code submission benchmarks, and project certifications through custom enterprise HR dashboards.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                {['Single Sign-On (SSO)', 'Custom LMS Integration', 'Automated Progress Reports'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center lg:text-right">
              <button
                onClick={onOpenDemo}
                className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-2xl shadow-lg shadow-sky-500/20 transition-all text-sm w-full lg:w-auto"
              >
                Schedule L&D Portal Walkthrough
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
