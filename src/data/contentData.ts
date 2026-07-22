export interface Program {
  id: string;
  title: string;
  category: string;
  duration: string;
  format: string;
  level: string;
  description: string;
  highlights: string[];
  partnerInstitution?: string;
  targetRoles: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const CLIENT_LOGOS = [
  { name: 'Reliance', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png' },
  { name: 'HCL', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png' },
  { name: 'IBM', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png' },
  { name: 'CRIF', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png' },
  { name: 'ADP', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg' },
  { name: 'Bayer', logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg' },
];

export const KEY_STATS = [
  { value: '50,000+', label: 'Professionals Trained', subtext: 'Across top Fortune 500 & MNCs' },
  { value: '200+', label: 'Enterprise Clients', subtext: 'Partnering in upskilling initiatives' },
  { value: '500+', label: 'Live Masterclasses', subtext: 'Led by industry experts & IIT/IIM faculty' },
  { value: '95%+', label: 'Satisfaction Rate', subtext: 'Consistently top-rated corporate feedback' },
];

export const DOMAIN_CATEGORIES = [
  { id: 'strategy', label: 'Strategy & Leadership', icon: 'Award' },
  { id: 'data-ai', label: 'Data Science & AI', icon: 'Brain' },
  { id: 'digital-transform', label: 'Digital Transformation', icon: 'Zap' },
  { id: 'business-mgmt', label: 'Product & Operations', icon: 'TrendingUp' },
];

export const PROGRAMS: Program[] = [
  {
    id: 'gen-ai-leader',
    title: 'Generative AI for Enterprise Leadership',
    category: 'data-ai',
    duration: '6 Weeks (Customizable)',
    format: 'Live Online / Hybrid',
    level: 'Executive Level',
    description: 'Empower executive teams to integrate LLMs, Automation, and GenAI strategic frameworks directly into corporate workflows to maximize ROI.',
    highlights: [
      'LLM Deployment & Architecture for Enterprise',
      'AI Ethics, Security & Data Privacy Frameworks',
      'Custom GenAI Prompt Engineering for Business Leaders',
      'ROI & Business Case Development for AI Projects'
    ],
    partnerInstitution: 'IIT Faculty Mentorship',
    targetRoles: ['CTOs', 'VPs of Engineering', 'Product Leaders', 'L&D Directors']
  },
  {
    id: 'data-science-corp',
    title: 'Applied Data Science & Machine Learning',
    category: 'data-ai',
    duration: '12 Weeks',
    format: 'Hybrid / Hands-on Labs',
    level: 'Intermediate to Advanced',
    description: 'Comprehensive program building end-to-end data analytics, predictive modeling, and machine learning capabilities tailored to enterprise datasets.',
    highlights: [
      'Python & Advanced Data Analytics Stack',
      'Supervised & Unsupervised Machine Learning Models',
      'Big Data Integration & Business Intelligence',
      'Capstone Projects on Corporate Data Solutions'
    ],
    partnerInstitution: 'Accredian & Top Data Mentors',
    targetRoles: ['Data Analysts', 'BI Engineers', 'Software Engineers', 'Business Leads']
  },
  {
    id: 'executive-leadership',
    title: 'Strategic Leadership Elevation & Change Management',
    category: 'strategy',
    duration: '8 Weeks',
    format: 'Masterclasses + Workshops',
    level: 'Senior Leadership',
    description: 'Build strategic vision, high-impact decision making, and agile organizational transformation skills in mid-to-senior level managers.',
    highlights: [
      'Strategic Decision Making under Uncertainty',
      'Cross-functional Team Leadership & Culture',
      'Digital Transformation Strategy',
      'Crisis Management & Executive Communications'
    ],
    partnerInstitution: 'IIM & XLRI Alum Faculty',
    targetRoles: ['General Managers', 'Senior Directors', 'Business Unit Heads', 'HR Business Partners']
  },
  {
    id: 'digital-enterprise',
    title: 'Digital Enterprise & Cloud Modernization',
    category: 'digital-transform',
    duration: '10 Weeks',
    format: 'Hands-on Bootcamp',
    level: 'Mid to Senior Level',
    description: 'Guide tech & operations teams through cloud architecture adoption, legacy system modernization, and digital ecosystem integration.',
    highlights: [
      'Cloud Native Architectures (AWS / Azure / GCP)',
      'DevOps & Agile Process Acceleration',
      'Cybersecurity & Risk Compliance',
      'API Ecosystem & Microservices Architecture'
    ],
    partnerInstitution: 'Industry Enterprise Tech Experts',
    targetRoles: ['Solution Architects', 'DevOps Managers', 'IT Directors', 'Systems Engineers']
  },
  {
    id: 'product-management',
    title: 'Product Innovation & Product Strategy',
    category: 'business-mgmt',
    duration: '8 Weeks',
    format: 'Interactive Case Study Sprint',
    level: 'Mid-Level to Senior',
    description: 'Learn modern product management methodologies, user-centric discovery, roadmap planning, and rapid market deployment.',
    highlights: [
      'User Research & Design Thinking Methodologies',
      'Product Analytics, Metrics & Funnel Optimization',
      'Go-To-Market Strategy & Monitization Models',
      'Agile Product Lifecycle Execution'
    ],
    partnerInstitution: 'Top Product Leaders & Founders',
    targetRoles: ['Product Managers', 'Project Managers', 'Business Analysts', 'Innovation Leads']
  }
];

export const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Skill Gap Analysis',
    description: 'We assess team capabilities, identify core competencies missing in your workflow, and map specific developmental targets aligned with your quarterly KPIs.',
    icon: 'SearchCheck'
  },
  {
    step: '02',
    title: 'Customized Training Roadmap',
    description: 'Our academic council designs custom learning tracks, hands-on capstone projects, and delivery schedules tailored to fit your employees active workloads.',
    icon: 'Layers'
  },
  {
    step: '03',
    title: 'Flexible Program Delivery',
    description: 'Execute seamless live instructor sessions, async modules, and real-time dashboard tracking with dedicated corporate mentorship & support.',
    icon: 'Rocket'
  }
];

export const ACCREDIAN_EDGE_POINTS = [
  {
    title: 'Premier Academic Faculty',
    description: 'Programs taught by distinguished professors and domain experts from IITs, IIMs, and XLRI with real-world enterprise experience.',
    icon: 'GraduationCap'
  },
  {
    title: 'Customized Industry Capstones',
    description: 'Projects engineered around your actual business challenges, enabling employees to build working solutions during the training.',
    icon: 'Briefcase'
  },
  {
    title: 'HR & L&D Analytics Portal',
    description: 'Real-time corporate dashboard tracking employee attendance, assessment progress, engagement, and skill mastery metrics.',
    icon: 'BarChart3'
  },
  {
    title: 'Dedicated Account Management',
    description: 'A single point of contact program manager assisting with operations, attendance tracking, schedules, and custom reporting.',
    icon: 'UserCheck'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.',
    name: 'Ananya Sharma',
    role: 'Global Head of Learning & Development',
    company: 'Leading Global Tech Enterprise',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 't2',
    quote: 'Accredian\'s commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.',
    name: 'Rajesh Kumar',
    role: 'VP of Human Resources',
    company: 'Enterprise Financial Solutions',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 't3',
    quote: 'Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.',
    name: 'Priya Mehta',
    role: 'Chief People Officer',
    company: 'Healthcare & Pharma Conglomerate',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    rating: 5
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What types of corporate training programs does Accredian offer?',
    answer: 'Accredian provides industry-specific, customizable training programs tailored to meet your organization\'s unique needs, covering domains like leadership, tech, data science, AI, and digital transformation.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'Can the courses be customized for specific industries or internal teams?',
    answer: 'Absolutely! Our programs are fully customizable including content, format, timing, and industry-specific case studies to align directly with your organization\'s operational goals and tech stack.',
    category: 'Customization'
  },
  {
    id: 'faq-3',
    question: 'Who are the instructors for these corporate programs?',
    answer: 'Our courses are delivered by premier faculty from top Indian institutions (IITs, IIMs, XLRI) alongside seasoned industry leaders and domain experts with extensive corporate experience.',
    category: 'Faculty'
  },
  {
    id: 'faq-4',
    question: 'What delivery formats are supported for enterprise teams?',
    answer: 'Programs can be delivered in flexible formats: live interactive online masterclasses, hybrid workshops, offline corporate campus bootcamps, or asynchronous self-paced paths with live Q&A.',
    category: 'Delivery'
  },
  {
    id: 'faq-5',
    question: 'What is the ideal team size for an Accredian corporate engagement?',
    answer: 'Our programs are scalable and cater to teams of any size—from specialized cohorts of 10-15 senior leaders to company-wide upskilling initiatives for hundreds of employees.',
    category: 'General'
  },
  {
    id: 'faq-6',
    question: 'How do we get started with Accredian Enterprise?',
    answer: 'Get started by filling out our Lead Capture form or clicking "Book a Demo". Our L&D solutions expert will contact you within 24 hours to conduct a preliminary Skill Gap Analysis and present a tailored proposal.',
    category: 'Getting Started'
  }
];
