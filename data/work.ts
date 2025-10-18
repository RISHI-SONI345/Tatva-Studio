export type TechTag = 
  | "Next.js" 
  | "TypeScript" 
  | "Tailwind" 
  | "Postgres" 
  | "Flutter" 
  | "Firebase" 
  | "Riverpod" 
  | "RAG" 
  | "AI"
  | "React"
  | "Node.js"
  | "MongoDB"
  | "OpenAI"
  | "Python";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: "Web App" | "Mobile App" | "Website" | "AI/Automation";
  summary: string;
  outcomeMetric?: string;
  tech: TechTag[];
  cover: { 
    image: string; 
    loop?: string; 
    alt: string 
  };
  year: number;
  // detail page fields
  problem: string;
  approach: string[];
  outcome: { 
    bullets: string[]; 
    metrics?: { 
      label: string; 
      value: string 
    }[] 
  };
  steps?: { 
    title: string; 
    desc: string 
  }[];
  media?: { 
    type: "image" | "video"; 
    src: string; 
    alt?: string 
  }[];
  quote?: { 
    text: string; 
    author: string; 
    role?: string; 
    company?: string; 
    headshot?: string 
  };
  links?: { 
    label: string; 
    href: string 
  }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "ems-civil",
    title: "Employee Management System",
    client: "CivilWorks India",
    industry: "Construction",
    category: "Web App",
    summary: "Reduced site delays & paperwork for a civil engineering firm",
    outcomeMetric: "40% faster reporting",
    tech: ["Next.js", "TypeScript", "Postgres", "Tailwind"],
    cover: {
      image: "/media/work/ems-cover.webp",
      loop: "/media/work/ems-loop.webm",
      alt: "Employee Management System dashboard showing project tracking and worker management"
    },
    year: 2024,
    problem: "CivilWorks India was struggling with manual paperwork and delayed reporting on construction sites. Site managers spent hours each day tracking workers, equipment, and project progress using paper forms and Excel spreadsheets, leading to delays and communication gaps.",
    approach: [
      "Conducted on-site interviews with project managers and field workers",
      "Designed a mobile-first interface optimized for construction site conditions",
      "Built real-time sync capabilities for offline/online work environments",
      "Implemented role-based access for different user types (managers, supervisors, workers)"
    ],
    outcome: {
      bullets: [
        "Eliminated paper-based reporting across all 12 active construction sites",
        "Reduced daily reporting time from 2 hours to 30 minutes per site manager",
        "Improved project visibility with real-time progress tracking",
        "Streamlined worker attendance and equipment allocation"
      ],
      metrics: [
        { label: "Reporting Time Saved", value: "40%" },
        { label: "Sites Using System", value: "12/12" },
        { label: "User Adoption Rate", value: "95%" }
      ]
    },
    steps: [
      {
        title: "Discovery",
        desc: "On-site research and user interviews with construction teams"
      },
      {
        title: "Prototype",
        desc: "Mobile-first wireframes tested with site managers"
      },
      {
        title: "Design System",
        desc: "Construction-friendly UI with high contrast and large touch targets"
      },
      {
        title: "Build",
        desc: "Next.js app with offline-first architecture and real-time sync"
      },
      {
        title: "QA & Testing",
        desc: "Field testing across multiple construction sites"
      },
      {
        title: "Launch & Training",
        desc: "Rollout with comprehensive training for all user types"
      }
    ],
    media: [
      {
        type: "image",
        src: "/media/work/ems-dashboard.webp",
        alt: "Main dashboard showing project overview and worker status"
      },
      {
        type: "image",
        src: "/media/work/ems-mobile.webp",
        alt: "Mobile interface for on-site worker check-ins"
      },
      {
        type: "video",
        src: "/media/work/ems-workflow.webm",
        alt: "Workflow demonstration showing report generation"
      }
    ],
    quote: {
      text: "They delivered a clean system that our non-tech team actually uses. Turnaround was fast and results were measurable.",
      author: "A. Sharma",
      role: "Partner",
      company: "CivilWorks India"
    }
  },
  {
    slug: "focus-tracker",
    title: "Distraction Tracker App",
    client: "Indian Institute of Technology",
    industry: "Education",
    category: "Mobile App",
    summary: "Improved study focus for an Indian institute's student cohort",
    outcomeMetric: "25% better focus scores",
    tech: ["Flutter", "Firebase", "Riverpod"],
    cover: {
      image: "/media/work/focus-cover.webp",
      loop: "/media/work/focus-loop.webm",
      alt: "Focus Tracker app interface showing study session tracking and distraction monitoring"
    },
    year: 2024,
    problem: "Students at IIT were struggling with digital distractions during study sessions. The institute needed a way to help students track their focus time and identify patterns in their study habits to improve academic performance.",
    approach: [
      "Surveyed 200+ students about their study habits and distraction patterns",
      "Designed gamified focus tracking with achievement systems",
      "Built distraction detection using device usage analytics",
      "Created personalized insights and study recommendations"
    ],
    outcome: {
      bullets: [
        "Helped 500+ students track and improve their study focus",
        "Reduced average distraction time by 25% across the user base",
        "Increased average study session length by 40%",
        "Generated valuable insights for the institute's learning support team"
      ],
      metrics: [
        { label: "Focus Improvement", value: "25%" },
        { label: "Active Users", value: "500+" },
        { label: "Session Length", value: "+40%" }
      ]
    },
    steps: [
      {
        title: "Research",
        desc: "Student surveys and focus group discussions"
      },
      {
        title: "Prototype",
        desc: "Flutter app with core tracking features"
      },
      {
        title: "Design",
        desc: "Student-friendly UI with motivational elements"
      },
      {
        title: "Build",
        desc: "Cross-platform app with Firebase backend"
      },
      {
        title: "Testing",
        desc: "Beta testing with 50 students for 2 weeks"
      },
      {
        title: "Launch",
        desc: "Institute-wide rollout with training sessions"
      }
    ],
    media: [
      {
        type: "image",
        src: "/media/work/focus-home.webp",
        alt: "App home screen showing today's focus score and session history"
      },
      {
        type: "image",
        src: "/media/work/focus-session.webp",
        alt: "Active study session with distraction alerts"
      },
      {
        type: "video",
        src: "/media/work/focus-insights.webm",
        alt: "Weekly insights and progress tracking"
      }
    ],
    quote: {
      text: "The app helped me understand my study patterns and stay focused. My grades improved significantly this semester.",
      author: "Priya M.",
      role: "Computer Science Student",
      company: "IIT Delhi"
    }
  },
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    client: "Artisan Collective",
    industry: "Retail",
    category: "Website",
    summary: "Launched online marketplace for local artisans with 300% sales growth",
    outcomeMetric: "300% sales increase",
    tech: ["Next.js", "TypeScript", "Tailwind", "MongoDB"],
    cover: {
      image: "/media/work/ecommerce-cover.webp",
      alt: "E-commerce platform homepage showing artisan products and categories"
    },
    year: 2023,
    problem: "Artisan Collective needed a modern e-commerce platform to showcase and sell products from local artisans. Their existing website was outdated and didn't support online transactions.",
    approach: [
      "Designed mobile-first e-commerce experience optimized for Indian users",
      "Built custom admin panel for artisan product management",
      "Integrated payment gateways supporting UPI and cards",
      "Implemented inventory management and order tracking"
    ],
    outcome: {
      bullets: [
        "Launched with 50+ artisan partners and 500+ products",
        "Achieved 300% increase in sales within 6 months",
        "Reduced order processing time from 2 days to 2 hours",
        "Enabled artisans to manage their own product listings"
      ],
      metrics: [
        { label: "Sales Growth", value: "300%" },
        { label: "Artisan Partners", value: "50+" },
        { label: "Products Listed", value: "500+" }
      ]
    },
    steps: [
      {
        title: "Discovery",
        desc: "Artisan interviews and market research"
      },
      {
        title: "Design",
        desc: "E-commerce UI optimized for mobile users"
      },
      {
        title: "Build",
        desc: "Next.js platform with custom admin features"
      },
      {
        title: "Integration",
        desc: "Payment gateways and inventory management"
      },
      {
        title: "Testing",
        desc: "User testing with artisans and customers"
      },
      {
        title: "Launch",
        desc: "Soft launch with select artisan partners"
      }
    ],
    media: [
      {
        type: "image",
        src: "/media/work/ecommerce-home.webp",
        alt: "Homepage showcasing featured artisan products"
      },
      {
        type: "image",
        src: "/media/work/ecommerce-product.webp",
        alt: "Product detail page with high-quality images"
      }
    ]
  },
  {
    slug: "ai-chatbot",
    title: "AI Customer Support Bot",
    client: "TechStart India",
    industry: "Technology",
    category: "AI/Automation",
    summary: "Automated 80% of customer queries with AI-powered chatbot",
    outcomeMetric: "80% query automation",
    tech: ["Python", "OpenAI", "RAG", "Node.js"],
    cover: {
      image: "/media/work/chatbot-cover.webp",
      alt: "AI chatbot interface showing conversation flow and response examples"
    },
    year: 2024,
    problem: "TechStart India was overwhelmed with customer support requests, with response times averaging 24 hours. They needed an AI solution to handle common queries while maintaining quality support.",
    approach: [
      "Analyzed 1000+ customer support tickets to identify common patterns",
      "Built RAG-based chatbot using company knowledge base",
      "Integrated with existing support system for seamless handoff",
      "Implemented feedback loop for continuous improvement"
    ],
    outcome: {
      bullets: [
        "Automated 80% of incoming customer queries",
        "Reduced average response time from 24 hours to 2 minutes",
        "Improved customer satisfaction scores by 35%",
        "Freed up support team to handle complex technical issues"
      ],
      metrics: [
        { label: "Query Automation", value: "80%" },
        { label: "Response Time", value: "2 min" },
        { label: "Satisfaction", value: "+35%" }
      ]
    },
    steps: [
      {
        title: "Analysis",
        desc: "Customer support ticket analysis and pattern identification"
      },
      {
        title: "Training",
        desc: "AI model training with company knowledge base"
      },
      {
        title: "Integration",
        desc: "Chatbot integration with existing support systems"
      },
      {
        title: "Testing",
        desc: "Beta testing with select customer segments"
      },
      {
        title: "Optimization",
        desc: "Performance tuning based on user feedback"
      },
      {
        title: "Launch",
        desc: "Full deployment with monitoring and analytics"
      }
    ],
    media: [
      {
        type: "image",
        src: "/media/work/chatbot-interface.webp",
        alt: "Chatbot conversation interface showing natural language responses"
      },
      {
        type: "video",
        src: "/media/work/chatbot-demo.webm",
        alt: "Live demonstration of chatbot handling customer queries"
      }
    ]
  }
];

// Helper functions for filtering and sorting
export function getUniqueIndustries(): string[] {
  return Array.from(new Set(CASE_STUDIES.map(study => study.industry))).sort();
}

export function getUniqueTech(): TechTag[] {
  const allTech = CASE_STUDIES.flatMap(study => study.tech);
  return Array.from(new Set(allTech)).sort();
}

export function getUniqueYears(): number[] {
  return Array.from(new Set(CASE_STUDIES.map(study => study.year))).sort((a, b) => b - a);
}

export function filterCaseStudies(
  studies: CaseStudy[],
  filters: {
    category?: string;
    industry?: string;
    year?: number;
    tech?: TechTag[];
  }
): CaseStudy[] {
  return studies.filter(study => {
    if (filters.category && filters.category !== 'All' && study.category !== filters.category) {
      return false;
    }
    if (filters.industry && filters.industry !== 'All' && study.industry !== filters.industry) {
      return false;
    }
    if (filters.year && study.year !== filters.year) {
      return false;
    }
    if (filters.tech && filters.tech.length > 0) {
      const hasMatchingTech = filters.tech.some(tech => study.tech.includes(tech));
      if (!hasMatchingTech) return false;
    }
    return true;
  });
}

export function sortCaseStudies(
  studies: CaseStudy[],
  sortBy: 'newest' | 'oldest' | 'alphabetical'
): CaseStudy[] {
  const sorted = [...studies];
  
  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => b.year - a.year);
    case 'oldest':
      return sorted.sort((a, b) => a.year - b.year);
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}
