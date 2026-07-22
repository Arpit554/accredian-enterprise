'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ClientLogos } from '../components/ClientLogos';
import { DomainSolutions } from '../components/DomainSolutions';
import { EngagementProcess } from '../components/EngagementProcess';
import { AccredianEdge } from '../components/AccredianEdge';
import { Testimonials } from '../components/Testimonials';
import { LeadFormSection } from '../components/LeadFormSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { DemoModal } from '../components/DemoModal';

export default function Home() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* Corporate Client Marquee / Trust Wall */}
      <ClientLogos />

      {/* Domain Specialization & Programs */}
      <DomainSolutions onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* 3-Step Engagement Process */}
      <EngagementProcess onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* Accredian Edge & Advantage */}
      <AccredianEdge onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* Client Testimonials */}
      <Testimonials />

      {/* Core Lead Capture Form */}
      <LeadFormSection />

      {/* FAQ Accordion */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Interactive Popup Modal for Demo Booking */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
