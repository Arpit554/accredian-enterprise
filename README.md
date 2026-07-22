# Accredian Enterprise - Next.js Partial Clone & Lead Capture Platform

🚀 **Live Enterprise Platform Recreation for Accredian**  
Reference Website: [enterprise.accredian.com](https://enterprise.accredian.com)

---

## 📌 Project Overview

This repository contains a full partial clone and modernized recreation of the **Accredian Enterprise** platform, built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. 

Accredian Enterprise partners with Fortune 500 companies and premier Indian institutions (**IITs, IIMs, XLRI**) to deliver customized workforce upskilling in high-growth domains: **Data Science & AI, Generative AI for Leaders, Digital Transformation, and Executive Leadership**.

---

## ✨ Features & Scope Implemented

### 1. Landing Page Sections
- **Top Announcement & Navbar**: Sticky header with brand logo, smooth navigation anchors, contact action, and "Book a Demo" modal trigger. Responsive hamburger menu drawer for mobile views.
- **Hero Section**: Value proposition, key metrics, trust indicators, IIT/IIM mentorship badges, and dual call-to-action triggers.
- **Client Wall of Trust**: Showcase of top enterprise client partnerships (*Reliance, HCL, IBM, Bayer, ADP, CRIF*) with fallbacks and satisfaction metrics.
- **Interactive Domain Specializations**: Tabbed curriculum showcase covering 4 core verticals (*Strategy & Leadership, Data Science & AI, Digital Transformation, Product & Operations*) with syllabus download and custom inquiry actions.
- **3-Step Engagement Process**: Visual roadmap highlighting Accredian's corporate methodology (*Skill Gap Analysis $\rightarrow$ Customized Roadmap $\rightarrow$ Flexible Program Delivery*).
- **The Accredian Edge**: Key differentiators including premier academic faculty, hands-on capstone projects, HR & L&D analytics dashboard, and dedicated account management.
- **Client Testimonials**: Wall of trust showcasing quotes and ratings from Corporate L&D Heads and Chief People Officers.
- **Interactive FAQ Accordion**: Expandable collapsible list addressing enterprise L&D questions.
- **Lead Capture Form (Bonus & Core)**: Full corporate lead generation form with real-time validation submitting directly to Next.js API endpoints.
- **Interactive Demo Popup Modal**: Global modal accessible from anywhere on the landing page.

### 2. Functional Requirements
- **100% Fully Responsive**: Pixel-perfect layout adaptation across desktop, tablet, and mobile screens.
- **Clean Component Architecture**: Reusable, modular React functional components built with hooks (`useState`, `useEffect`).
- **Smooth Navigation**: Native smooth-scroll anchor links and clean state transitions.

### 3. API Integration (Bonus Requirement ⭐)
- **POST `/api/lead`**: Validates corporate work email, name, phone, company size, interest domain, and stores lead records.
- **GET `/api/lead`**: Exposes captured lead submissions for evaluation and testing.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Next.js 14/15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom Glassmorphism CSS Tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment Target**: [Vercel](https://vercel.com/)

---

## 🚀 Quick Setup & Installation Guide

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Local Setup Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/accredian-enterprise.git
   cd accredian-enterprise
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Test Production Build**
   ```bash
   npm run build
   npm run start
   ```

5. **Test API Lead Capture Endpoint**
   - Submit a form via the landing page or popup modal.
   - Fetch captured leads via browser or cURL:
     ```bash
     curl http://localhost:3000/api/lead
     ```

---

## 🤖 AI Usage Explanation (Assignment Requirement)

In accordance with the assignment guidelines, AI tools (**Antigravity / Gemini 3.6 Flash**) were leveraged as pair-programming assistants throughout development.

### Where AI Helped:
1. **Source Site Structure Analysis**: Parsing JS bundle literals from `enterprise.accredian.com` to extract exact copywriting, domain specializations, testimonial quotes, and brand colors.
2. **Component Boilerplate**: Rapid initial drafting of TypeScript component structures (`DomainSolutions`, `EngagementProcess`, `DemoModal`, `LeadFormSection`).
3. **SEO Metadata Generation**: Formulating OpenGraph and Twitter card metadata for enterprise social sharing.

### What Was Modified & Improved Manually:
1. **Design System & Glassmorphism Aesthetics**: Refined color scheme into modern deep navy blue (`#0f172a`, `#1d4ed8`, `#0284c7`), glassmorphism navigation overlays, gradient text effects, and custom pill badges to elevate visual impact beyond a basic clone.
2. **Robust Form Validation & API Error Handling**: Custom regex validation for corporate emails, interactive success/error state management, and fallback image handling for enterprise partner logos.
3. **Accessibility & Responsive Layout Alignment**: Ensured appropriate ARIA attributes (`aria-expanded`, `aria-label`), keyboard navigation support for accordion items, and mobile drawer transitions.

---

## 🔮 Future Improvements (With More Time)

If given additional development time, the following enhancements would be added:
1. **Persistent Database Storage**: Connect `/api/lead` to PostgreSQL (via Prisma / Supabase) or MongoDB instead of in-memory serverless storage.
2. **Email & CRM Integration**: Integrate SendGrid / Resend API to automatically send a program brochure PDF to the user's email and push leads directly to HubSpot / Salesforce CRM.
3. **Interactive ROI Calculator**: Add an interactive calculator allowing L&D managers to estimate productivity gains and upskilling cost savings based on team size.
4. **Dark / Light Mode Toggle**: Implement a theme switcher for L&D dashboard previews.
5. **E2E Testing**: Add Cypress / Playwright test suite for automated lead submission verification.

---

## 📦 Submission Details

- **GitHub Repository**: [https://github.com/your-username/accredian-enterprise](https://github.com/your-username/accredian-enterprise)
- **Live Vercel Deployment**: Prepare by connecting this repo to Vercel (zero config required).

*Built with passion for the Accredian Enterprise Engineering Assignment.*
