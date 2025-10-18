export type PackageTier = "Sprint" | "MVP" | "Scale";

export type Service = {
  slug: "mobile" | "web" | "ai";
  name: string;
  who_for: string;
  outcomes: string[];          // business outcomes
  deliverables: string[];      // 6–10 bullet points
  timeline_weeks: { Sprint: [number, number]; MVP: [number, number]; Scale: [number, number] };
  price_inr_lakh: { Sprint: [number, number]; MVP: [number, number]; Scale: [number, number] };
  tech: string[];              // tags
  media?: { type: "lottie"|"image"|"video"; src: string; alt?: string };
};

export const SERVICES: Service[] = [
  {
    slug: "mobile",
    name: "Mobile Apps (Flutter)",
    who_for: "Founders & SMEs needing a reliable cross-platform app quickly.",
    outcomes: [
      "Ship iOS & Android from a single codebase",
      "Production telemetry (crash/analytics) from day one",
      "App Store / Play Store launch with CI/CD"
    ],
    deliverables: [
      "Product discovery & UX flows",
      "Design system (tokens + states)",
      "Flutter app (iOS/Android) with auth & roles",
      "Offline-ready data layer",
      "Analytics + crash reporting",
      "CI/CD to TestFlight & Internal testing tracks",
      "Perf budget & accessibility checks",
      "Handover docs & runbook"
    ],
    timeline_weeks: { Sprint: [1,2], MVP: [4,8], Scale: [8,12] },
    price_inr_lakh: { Sprint: [1.5,3], MVP: [4,9], Scale: [9,16] },
    tech: ["Flutter","Dart","Riverpod","Firebase","Supabase","S3"],
    media: { type: "image", src: "/media/services/flutter.webp", alt: "Flutter app screens" }
  },
  {
    slug: "web",
    name: "Web Apps & Sites (Next.js)",
    who_for: "Teams needing fast, SEO-ready products or marketing sites.",
    outcomes: [
      "Core Web Vitals ≥ 'Good'",
      "SEO foundations + OG automation",
      "CMS-backed editing for non-tech teams"
    ],
    deliverables: [
      "Next.js app/site (App Router + TS)",
      "Headless CMS (Sanity) or MDX",
      "Auth, RBAC & forms (Zod-validated)",
      "Image/CDN optimization & caching",
      "Accessibility + performance audit (Lighthouse ≥95)",
      "Vercel/Cloudflare deploy, monitoring",
      "Handover docs & editorial guide"
    ],
    timeline_weeks: { Sprint: [1,2], MVP: [2,6], Scale: [6,10] },
    price_inr_lakh: { Sprint: [1.2,2.5], MVP: [3,7], Scale: [7,12] },
    tech: ["Next.js","TypeScript","Tailwind","Sanity","Postgres","Redis"],
    media: { type: "image", src: "/media/services/next.webp", alt: "Next.js website screens" }
  },
  {
    slug: "ai",
    name: "AI Prototypes & Automation",
    who_for: "Ops & growth teams looking for AI leverage without complexity.",
    outcomes: [
      "Reduce manual ops with doc/OCR pipelines",
      "Faster answers via RAG/Chat over your data",
      "Dashboards & alerts for real-time insight"
    ],
    deliverables: [
      "Discovery on data & guardrails",
      "RAG/Chat workflow (private data)",
      "Multilingual OCR (Tesseract/PyMuPDF)",
      "Vector store & embeddings pipeline",
      "Internal dashboard (admin & audit)",
      "Metrics & privacy controls"
    ],
    timeline_weeks: { Sprint: [1,2], MVP: [2,6], Scale: [6,8] },
    price_inr_lakh: { Sprint: [1,2.5], MVP: [3,6], Scale: [6,10] },
    tech: ["FastAPI","Python","FAISS","LangChain","Postgres","S3"],
    media: { type: "image", src: "/media/services/ai.webp", alt: "AI workflow diagram" }
  }
];

export const ENGAGEMENTS = [
  { 
    name: "Fixed Scope", 
    bestFor: "Well-defined deliverables", 
    notes: "Milestone-based payments; no surprises.",
    icon: "🎯"
  },
  { 
    name: "Time & Materials", 
    bestFor: "Evolving requirements", 
    notes: "Weekly cadence, transparent timesheets.",
    icon: "⏱️"
  },
  { 
    name: "Growth Retainer", 
    bestFor: "Ongoing iterations", 
    notes: "Fixed monthly allocation with SLA.",
    icon: "📈"
  }
];

export const SERVICES_FAQ = [
  { 
    q: "How do we start?", 
    a: "A 45-min discovery call to clarify goals, constraints, and success metrics. We'll discuss your requirements, timeline, and budget to create a tailored proposal." 
  },
  { 
    q: "Typical timelines?", 
    a: "Sprints 1–2 weeks; MVPs 2–8 weeks; Scale 6–12 weeks depending on scope. We provide detailed project timelines during the discovery phase." 
  },
  { 
    q: "Post-launch support?", 
    a: "Yes—support & growth retainers with error budgets and analytics reviews. We offer 3 months of free bug fixes and ongoing maintenance packages." 
  },
  { 
    q: "Who owns the IP?", 
    a: "You do. Code in your repos, assets in your cloud, clean contracts. We ensure complete ownership transfer upon project completion." 
  },
  { 
    q: "What's included in handover?", 
    a: "Complete codebase, documentation, deployment guides, and training sessions for your team. We ensure you can maintain and scale the solution independently." 
  },
  { 
    q: "Do you work with non-tech teams?", 
    a: "Absolutely! We specialize in building solutions for non-technical founders and teams. Our deliverables include user-friendly admin panels and comprehensive training." 
  }
];

// Helper functions
export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(service => service.slug === slug);
}

export function getActiveService(slug: string): Service {
  return getServiceBySlug(slug) || SERVICES[0];
}
