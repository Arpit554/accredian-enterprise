'use client';

import React, { useState } from 'react';
import { User, Mail, Phone, Building2, Users, MessageSquare, CheckCircle2, AlertCircle, Loader2, Send, ShieldCheck, Headphones, MailCheck } from 'lucide-react';

export const LeadFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    teamSize: '25-50',
    interestDomain: 'Data Science & AI',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'Landing Page Lead Form' })
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your enterprise lead inquiry has been registered. Our L&D team will contact you within 24 business hours with a custom proposal.'
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          teamSize: '25-50',
          interestDomain: 'Data Science & AI',
          message: ''
        });
      } else {
        setStatus({
          type: 'error',
          message: result.error || 'Something went wrong. Please check your fields and try again.'
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message: 'Network error. Please check your internet connection.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="lead-form" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Context & Contact Info */}
          <div className="lg:col-span-5 p-8 sm:p-12 text-white flex flex-col justify-between relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <span className="bg-blue-500/20 text-sky-300 border border-blue-400/30 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
                Get In Touch
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to Upskill Your Enterprise Team?
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed">
                Connect with our corporate learning consultants to analyze your skill gaps and co-create an impactful learning program.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-sky-400">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Direct Enterprise Support</p>
                    <p className="text-sm font-semibold text-white">+91 (800) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <MailCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Corporate Inquiries</p>
                    <p className="text-sm font-semibold text-white">enterprise@accredian.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">SLA & Response Time</p>
                    <p className="text-sm font-semibold text-white">Guaranteed within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="pt-8 mt-8 border-t border-slate-800 text-xs text-slate-400 relative z-10">
              Trusted by enterprise L&D leads across IT, Financial Services, Healthcare, and E-commerce.
            </div>

          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Request an Enterprise Proposal</h3>
            <p className="text-slate-600 text-sm mb-6">Fill in details below to receive program brochures and custom pricing.</p>

            {status.type === 'success' ? (
              <div className="py-10 text-center space-y-4 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800">Inquiry Submitted!</h4>
                <p className="text-slate-600 text-sm max-w-md mx-auto">{status.message}</p>
                <button
                  onClick={() => setStatus({ type: null, message: '' })}
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold text-xs rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status.type === 'error' && (
                  <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Organization *</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Enterprises"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Team Size */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Target Team Size</label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <select
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 bg-white"
                      >
                        <option value="10-25">10 - 25 Employees</option>
                        <option value="25-50">25 - 50 Employees</option>
                        <option value="50-100">50 - 100 Employees</option>
                        <option value="100+">100+ Employees</option>
                      </select>
                    </div>
                  </div>

                  {/* Domain Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Domain of Interest</label>
                    <select
                      name="interestDomain"
                      value={formData.interestDomain}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 bg-white"
                    >
                      <option value="Data Science & AI">Data Science & AI</option>
                      <option value="Strategy & Leadership">Strategy & Leadership</option>
                      <option value="Digital Transformation">Digital Transformation</option>
                      <option value="Product & Operations">Product & Operations</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Additional Information (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Specify any preferred starting dates, tech stack focus, or custom requirements..."
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Corporate Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 text-center">
                  We value your privacy. Your information is protected under strict enterprise NDA & privacy guidelines.
                </p>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
