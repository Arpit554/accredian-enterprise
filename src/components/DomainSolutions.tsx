'use client';

import React, { useState } from 'react';
import { DOMAIN_CATEGORIES, PROGRAMS, Program } from '../data/contentData';
import { Brain, Award, Zap, TrendingUp, Clock, Calendar, Check, ArrowUpRight, GraduationCap, Users } from 'lucide-react';

interface DomainSolutionsProps {
  onOpenDemo: () => void;
}

export const DomainSolutions: React.FC<DomainSolutionsProps> = ({ onOpenDemo }) => {
  const [activeCategory, setActiveCategory] = useState('data-ai');

  const filteredPrograms = PROGRAMS.filter((p) => p.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Brain': return <Brain className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };

  return (
    <section id="solutions" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/70 border border-blue-200 px-3.5 py-1 rounded-full">
            Tailored Enterprise Curriculums
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Strategic Upskilling Across High-Impact Domains
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Custom-built learning tracks designed to solve critical skill gaps and accelerate digital capability in your organization.
          </p>
        </div>

        {/* Domain Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {DOMAIN_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg shadow-blue-600/25 scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-sm'
                }`}
              >
                {getIcon(cat.icon)}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPrograms.map((prog: Program) => (
            <div
              key={prog.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Tags */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="bg-sky-50 text-sky-700 text-xs font-bold px-3 py-1 rounded-full border border-sky-200">
                    {prog.level}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    <span>{prog.duration}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {prog.title}
                </h3>

                {/* Institution Tag if available */}
                {prog.partnerInstitution && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-lg mt-2.5 w-fit">
                    <GraduationCap className="w-4 h-4 text-indigo-600" />
                    <span>{prog.partnerInstitution}</span>
                  </div>
                )}

                {/* Description */}
                <p className="text-slate-600 text-sm mt-3.5 leading-relaxed">
                  {prog.description}
                </p>

                {/* Key Highlights */}
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Curriculum Highlights & Modules
                  </p>
                  <ul className="space-y-2.5">
                    {prog.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Audience Roles */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-2">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>Designed for:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {prog.targetRoles.map((role, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>Format: <strong>{prog.format}</strong></span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={onOpenDemo}
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5"
                  >
                    <span>Request Custom Syllabus</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="text-xl sm:text-2xl font-bold text-white">Need a Fully Custom Enterprise Curriculum?</h4>
            <p className="text-blue-200 text-sm mt-1 max-w-xl">
              We collaborate with your L&D leads to construct a bespoke training program incorporating your proprietary tech stack, workflows, and enterprise data.
            </p>
          </div>
          <button
            onClick={onOpenDemo}
            className="px-6 py-3 bg-white text-blue-900 hover:bg-blue-50 font-bold text-sm rounded-xl transition-all shadow-md flex-shrink-0"
          >
            Co-Create Program With Us
          </button>
        </div>

      </div>
    </section>
  );
};
