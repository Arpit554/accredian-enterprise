'use client';

import React from 'react';
import { Mail, Phone, MapPin, Globe, Share2, MessageCircle, Send, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-sky-500 flex items-center justify-center text-white font-extrabold text-lg">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black text-white tracking-tight">Accredian</span>
                <span className="text-[9px] font-bold tracking-widest uppercase bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
                  ENTERPRISE
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed max-w-sm text-slate-400">
              Accredian Enterprise is a premier workforce upskilling partner. We empower organizations through customized executive education programs designed with top academic institutions and industry leaders.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Website">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-sky-500 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Social">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-rose-600 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Community">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-700 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Contact">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Enterprise Solutions</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#solutions" className="hover:text-white transition-colors">Strategy & Leadership</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Data Science & AI</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Generative AI for Leaders</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Digital Transformation</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Product Strategy Sprint</a></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Company & Edge</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Accredian Edge</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Engagement Process</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Wall of Trust</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#lead-form" className="hover:text-white transition-colors">Contact Enterprise Team</a></li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Contact Info</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <span>Accredian HQ, Gurgaon / Cyber City, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>enterprise@accredian.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>+91 800-123-4567</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security & Compliance</a>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors ml-2"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
