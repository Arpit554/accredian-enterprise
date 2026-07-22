'use client';

import React from 'react';
import { CLIENT_LOGOS } from '../data/contentData';
import { Building } from 'lucide-react';

export const ClientLogos: React.FC = () => {
  return (
    <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1 flex items-center justify-center gap-1.5">
            <Building className="w-4 h-4 text-blue-500" />
            <span>Corporate Partnerships & Clients</span>
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
            Trusted by Top Industry Giants to Upskill Their Workforce
          </h2>
        </div>

        {/* Logo Marquee Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-center opacity-85">
          {CLIENT_LOGOS.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-4 bg-slate-50/80 rounded-2xl hover:bg-white hover:shadow-md border border-slate-100 hover:border-blue-200 transition-all duration-300 group h-20"
            >
              {/* eslint-disable-next-html-element-suppression */}
              <img
                src={client.logo}
                alt={`${client.name} Enterprise Client`}
                className="max-h-10 max-w-[120px] object-contain filter grayscale group-hover:grayscale-0 transition-all"
                loading="lazy"
                onError={(e) => {
                  // Fallback to stylized text badge if Google Cloud storage image is unreachable
                  const target = e.target as HTMLElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.fallback-text')) {
                    const span = document.createElement('span');
                    span.className = 'fallback-text font-bold text-slate-700 text-base tracking-wider';
                    span.innerText = client.name;
                    parent.appendChild(span);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
