'use client';

import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/contentData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/70 border border-blue-200 px-3.5 py-1 rounded-full flex items-center justify-center gap-1.5 w-fit mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Got Questions?</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Everything you need to know about Accredian Enterprise corporate upskilling programs.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-6 py-5 text-left font-bold text-slate-900 hover:text-blue-600 flex items-center justify-between gap-4 transition-colors text-base sm:text-lg"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <div className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue-100 text-blue-600' : 'text-slate-500'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100 animate-fadeIn">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Card */}
        <div className="mt-12 text-center p-6 bg-blue-50 border border-blue-200/80 rounded-2xl">
          <p className="text-sm font-semibold text-slate-800">Have a custom question not answered here?</p>
          <a
            href="#lead-form"
            className="inline-block mt-2 text-xs font-bold text-blue-600 hover:text-blue-700 underline"
          >
            Reach out directly to our L&D strategy team →
          </a>
        </div>

      </div>
    </section>
  );
};
