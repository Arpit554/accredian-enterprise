'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Award, Users, Play, Star, CheckCircle2 } from 'lucide-react';
import { KEY_STATS } from '../data/contentData';

interface HeroProps {
  onOpenDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/40 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Glow Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-400/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 bg-blue-100/80 border border-blue-200/80 text-blue-800 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm">
              <Award className="w-4 h-4 text-blue-600" />
              <span>Accredian Enterprise Upskilling Division</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Transform Your Workforce with{' '}
              <span className="bg-gradient-to-r from-blue-700 via-sky-600 to-indigo-700 bg-clip-text text-transparent">
                Industry-Leading Enterprise Education
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Partner with Accredian to deliver custom corporate training programs in <strong className="text-slate-800">AI, Data Science, Executive Leadership, and Digital Transformation</strong> co-designed with IIT, IIM & XLRI alumni faculty.
            </p>

            {/* Key Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto lg:mx-0 text-left pt-1">
              {[
                'Tailored Curriculum & Live Masterclasses',
                'IIT / IIM Academic Mentorship',
                'Hands-on Enterprise Capstone Projects',
                'HR & L&D Analytics Dashboard'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all flex items-center justify-center gap-2 group text-base"
              >
                <span>Schedule Enterprise Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#solutions"
                className="w-full sm:w-auto px-7 py-4 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold rounded-2xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 text-base"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
                <span>Explore Solutions</span>
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-slate-600 text-sm">
              <div className="flex -space-x-2">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold border-2 border-white">4.9★</div>
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold border-2 border-white">50k</div>
                <div className="w-9 h-9 rounded-full bg-sky-500 text-white flex items-center justify-center text-xs font-bold border-2 border-white">200+</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-slate-800 font-bold text-sm ml-1">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500">Rated by 200+ L&D Enterprise Heads</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Dashboard Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card with Glassmorphism */}
              <div className="relative rounded-3xl bg-slate-900 p-6 sm:p-8 text-white shadow-2xl border border-slate-800 overflow-hidden">
                {/* Gradient Highlight Accent */}
                <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-500/20 rounded-full blur-2xl" />

                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Accredian L&D Portal</h4>
                      <p className="text-xs text-slate-400">Enterprise Cohort Analytics</p>
                    </div>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-500/30">
                    Live Active
                  </span>
                </div>

                {/* Stat Counters inside Card */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
                    <p className="text-xs text-slate-400">Completion Rate</p>
                    <p className="text-2xl font-bold text-sky-400 mt-1">96.8%</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5">↑ +14% vs industry avg</p>
                  </div>
                  <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
                    <p className="text-xs text-slate-400">Skills Mastered</p>
                    <p className="text-2xl font-bold text-indigo-400 mt-1">1,240+</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Across 18 enterprise tracks</p>
                  </div>
                </div>

                {/* Progress bar demo */}
                <div className="space-y-3 mb-6 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Generative AI Leadership Track</span>
                    <span className="font-semibold text-sky-400">92%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-sky-400 h-2 rounded-full w-[92%]" />
                  </div>

                  <div className="flex justify-between text-xs text-slate-300 pt-1">
                    <span>Data Science & ML Engineering</span>
                    <span className="font-semibold text-indigo-400">88%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-400 h-2 rounded-full w-[88%]" />
                  </div>
                </div>

                {/* Bottom Card CTA */}
                <button
                  onClick={onOpenDemo}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-blue-300 hover:text-white text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>Request Custom Learning Portal Demo</span>
                </button>
              </div>

              {/* Floating Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Academic Certification</p>
                  <p className="text-sm font-bold text-slate-900">IIT / IIM Executive Alumni Status</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_STATS.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left hover:border-blue-200 transition-colors">
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-sm font-bold text-slate-800 mt-1">{stat.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{stat.subtext}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
