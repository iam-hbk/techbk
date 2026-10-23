export type CaseStudy = {
  slug: string;
  name: string;
  industry: string;
  url: string;
  urlLabel: string;
  summary: string;
  scope: string[];
  context: string;
  features: string[];
  technology?: string[];
  maintenance: string;
  image: string;
  imageAlt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ifcm-camp",
    name: "IFCM Prayer & Fasting Camp",
    industry: "Faith-based events — annual international camp",
    url: "https://camp-ifcm.techbk.dev",
    urlLabel: "camp-ifcm.techbk.dev",
    summary:
      "A registration, payments and on-site operations platform for IFCM's annual Prayer and Fasting Camp, from public sign-up to offline QR check-in at the gate.",
    scope: [
      "Public registration website",
      "Participant self-service portal",
      "Operations dashboard",
      "QR check-in system",
      "Ongoing maintenance",
    ],
    context:
      "IFCM runs a multi-day Prayer and Fasting Camp each year in Johannesburg for local and international participants, often attending with their families. Payments arrive by bank transfer, often with one person paying for several people, and the team needs to check arrivals in at a camp site where connectivity cannot be relied on. The platform had to carry the whole camp, from registration to the last day on site.",
    features: [
      "Local and international registration with family members, arrival and pickup details, merchandise sizing and versioned consent",
      "English and French across the website, participant portal and emails",
      "Participant portal to view registrations, upload proof of payment and report issues",
      "Proof-of-payment review, with shared payments allocated across several participants",
      "Real-time operations dashboard covering registrations, payments, arrivals, merchandise and check-in progress",
      "QR codes emailed to participants, scanned at the gate by a check-in app that keeps working offline and syncs when back online",
      "Family check-in, merchandise distribution and check-out tracking",
      "Bulk CSV import and spreadsheet exports for registrations and payments",
      "Duplicate registration detection and review",
      "Email campaigns with audience targeting, batched delivery and delivery tracking",
      "Name tag and certificate generation for printing",
      "Role-based admin access, issue triage and post-camp feedback analytics",
      "Yearly camp editions with their own dates, pricing and settings",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Clerk",
      "Resend",
      "Cloudflare R2",
      "IndexedDB",
      "Tailwind CSS",
    ],
    maintenance:
      "We maintain the platform and run it with the camp team for each yearly edition.",
    image: "/assets/work/ifcm-camp.jpeg",
    imageAlt: "IFCM Prayer and Fasting Camp registration website homepage",
  },
  {
    slug: "orah-energy",
    name: "Orah Energy",
    industry: "Energy — smart metering, solar and lighting",
    url: "https://orahenergy.co.za",
    urlLabel: "orahenergy.co.za",
    summary:
      "One system for Orah Energy: a public website, customer self-service forms and an operations platform that runs metering applications, field installations and team work.",
    scope: [
      "Marketing website",
      "Customer self-service forms",
      "Operations platform",
      "Field technician tools",
      "Ongoing maintenance",
    ],
    context:
      "Orah Energy works across solar energy (EPC), advanced lighting and smart metering. Beyond a website that explains these services, the business needed to take customer applications online, track meter installations from audit to go-live, give technicians digital forms in the field and keep office staff, technicians and managers working from one system.",
    features: [
      "Public website for solar, lighting and smart metering services, with enquiry and quotation routes",
      "Step-by-step online forms for meter registration, water and electricity service applications, token transfers and discontinuation notices, with document uploads and signatures",
      "Dashboard to review, process and follow up every customer submission",
      "Installation tracker taking each meter from audit through allocation, installation, verification and go-live, with a full history of every change",
      "CSV import and technician assignment for installation work",
      "Field forms for meter audits, breaker replacements and meter installations, with before-and-after photos and signatures",
      "Task manager for assigning work with due dates, priorities and blocked-task reasons",
      "Email and SMS notifications for customers and staff",
      "Role-based access for technicians, employees, admins and super admins",
      "System health checks, error monitoring and a backup-before-migrate release process",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Drizzle ORM",
      "Turso (SQLite)",
      "Better Auth",
      "Cloudflare R2",
      "Resend",
      "Sentry",
      "Tailwind CSS",
    ],
    maintenance:
      "We maintain Orah Energy's website and operations platform as one system.",
    image: "/assets/work/orah-energy.png",
    imageAlt: "Orah Energy website homepage",
  },
  {
    slug: "teach",
    name: "T.E.A.C.H.",
    industry:
      "Higher education — University of Johannesburg, Department of Industrial Psychology and People Management",
    url: "https://teach-tool.vercel.app",
    urlLabel: "teach-tool.vercel.app",
    summary:
      "An academic competency platform we developed and maintain, used in the University of Johannesburg's Department of Industrial Psychology and People Management.",
    scope: ["Software platform development", "Ongoing maintenance"],
    context:
      "T.E.A.C.H. supports academics in the University of Johannesburg's Department of Industrial Psychology and People Management as they navigate teaching development across career stages.",
    features: [
      "Academic competency model",
      "Self-assessment for academics",
      "Learning resources for teaching development",
      "Teaching-development progress tracking",
      "Academic discussion capabilities",
    ],
    maintenance: "We also maintain the T.E.A.C.H. platform.",
    image: "/assets/work/teach.jpeg",
    imageAlt: "T.E.A.C.H. platform homepage",
  },
  {
    slug: "amiez-studio",
    name: "Amiez Studio",
    industry: "Architecture, interior design, town planning and construction",
    url: "https://amiezstudio.co.za",
    urlLabel: "amiezstudio.co.za",
    summary:
      "A portfolio website presenting Amiez Studio's architecture, interior design and town planning work, with clear ways to enquire.",
    scope: [
      "Public marketing and portfolio website",
      "Project and service presentation",
      "Enquiry and lead generation",
      "Ongoing maintenance",
    ],
    context:
      "Amiez Studio provides architecture, interior design and town planning services in South Africa and beyond. The site needed to present the studio's work and services clearly and give visitors direct ways to enquire.",
    features: [
      "Project portfolio",
      "Architecture, interior design and town planning service information",
      "Amiez Studio profile",
      "Enquiry and lead-generation options",
    ],
    maintenance: "We continue to maintain the Amiez Studio website.",
    image: "/assets/work/amiez-studio.jpeg",
    imageAlt: "Amiez Studio website homepage",
  },
  {
    slug: "scent-by-bnice",
    name: "Scent by B’Nice",
    industry: "Home fragrance retail",
    url: "https://scentsbybnice.co.za",
    urlLabel: "scentsbybnice.co.za",
    summary:
      "A website for Scent by B’Nice's candles, room sprays and diffusers, with a priced catalogue, gift sets and direct enquiries through WhatsApp.",
    scope: [
      "Brand and catalogue website",
      "Content management system",
      "Ongoing maintenance",
    ],
    context:
      "Scent by B’Nice makes home fragrances — candles, room sprays and diffusers — across a range of signature scents. The website needed to present the products as beautifully as the packaging, show prices clearly and turn interest into conversations with the team.",
    features: [
      "Product catalogue with fragrances, gift sets and prices in rand",
      "Individual product pages",
      "Fragrance and gifting guidance",
      "Customer reviews",
      "Enquiries through WhatsApp and contact options",
      "Content editing through a dedicated CMS",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "Payload CMS",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    maintenance: "We continue to maintain the Scent by B’Nice website.",
    image: "/assets/work/scent-by-bnice.jpeg",
    imageAlt: "Scent by B’Nice website homepage",
  },
  {
    slug: "yohfee",
    name: "Yohfee",
    industry: "Aluminium and glass distribution",
    url: "https://yohfee.co.za",
    urlLabel: "yohfee.co.za",
    summary:
      "A public website presenting Yohfee's architectural glass and aluminium profiles, with application and specification information and a route to request a quotation.",
    scope: ["Public website", "Ongoing maintenance"],
    context:
      "Yohfee supplies architectural glass and aluminium profiles to contractors, fabricators, developers and interior projects in South Africa, with project-ready glazing support. The website needed to present the product range and support quotation requests.",
    features: [
      "Architectural glass and aluminium profile range",
      "Application and specification information",
      "Project-ready glazing support information",
      "Quotation request options",
    ],
    maintenance: "We maintain the Yohfee website.",
    image: "/assets/work/yohfee.jpeg",
    imageAlt: "Yohfee website homepage",
  },
  {
    slug: "zoera",
    name: "Zoera Jewellery",
    industry: "Jewellery retail",
    url: "https://zoera.co.za",
    urlLabel: "zoera.co.za",
    summary:
      "A public website for Zoera Jewellery, bringing together its curated collections, brand story, style gallery and direct contact through WhatsApp.",
    scope: ["Public website", "Ongoing maintenance"],
    context:
      "Zoera Jewellery offers a curated selection designed for everyday luxury. The website needed to present its collections and story while giving customers direct ways to get in touch.",
    features: [
      "Curated jewellery collection presentation",
      "Zoera Jewellery brand story",
      "Style gallery",
      "Light and dark viewing modes",
      "Contact options, including WhatsApp chat",
    ],
    maintenance: "We continue to maintain the Zoera Jewellery website.",
    image: "/assets/work/zoera.jpeg",
    imageAlt: "Zoera Jewellery website homepage",
  },
  {
    slug: "intobeing-placements",
    name: "Intobeing Placements",
    industry: "Recruitment, headhunting and talent acquisition",
    url: "https://intobeingplacements.co.za",
    urlLabel: "intobeingplacements.co.za",
    summary:
      "A recruitment website and operational dashboard for job discovery, CV submissions, vacancy submissions and contact between candidates and employers.",
    scope: [
      "Marketing website",
      "Operational dashboard",
      "Candidate and vacancy workflows",
      "Ongoing maintenance",
    ],
    context:
      "Intobeing Placements is a recruitment, headhunting and talent-acquisition agency. It needed a public website connecting candidates and employers, backed by tools for its day-to-day recruitment work.",
    features: [
      "Job discovery for candidates",
      "CV submissions from candidates",
      "Vacancy submissions from employers",
      "Recruitment, headhunting and talent-acquisition service information",
      "Contact options for candidates and employers",
    ],
    technology: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    maintenance:
      "Our maintenance covers the website, recruitment workflows and operational dashboard.",
    image: "/assets/work/intobeing-placements.png",
    imageAlt: "Intobeing Placements website homepage",
  },
  {
    slug: "brave-risk-services",
    name: "Brave Risk Services",
    industry: "Security and risk services",
    url: "https://braveriskservices.co.za",
    urlLabel: "braveriskservices.co.za",
    summary:
      "A public website outlining Brave Risk Services' security, facility and fleet support services in South Africa, with routes for new business enquiries.",
    scope: ["Public website", "Ongoing maintenance"],
    context:
      "Brave Risk Services provides security, facility and fleet support services in South Africa. The website needed to present the full service range and support new business enquiries.",
    features: [
      "Security service information",
      "Facility support service information",
      "Fleet support service information",
      "Brave Risk Services company profile",
      "New business enquiry and contact options",
    ],
    maintenance: "We continue to maintain the Brave Risk Services website.",
    image: "/assets/work/brave-risk-services.jpeg",
    imageAlt: "Brave Risk Services website homepage",
  },
  {
    slug: "emuna-group",
    name: "Emuna Group",
    industry: "Construction and maintenance",
    url: "https://emunagroup.co.za",
    urlLabel: "emunagroup.co.za",
    summary:
      "A public website presenting Emuna Group (Pty) Ltd's construction and maintenance services and project footprint.",
    scope: ["Public website", "Ongoing maintenance"],
    context:
      "Emuna Group (Pty) Ltd is based in Gauteng and delivers paving, waterproofing, painting, carpentry and related services across public and private sectors. Its website needed to present these services and show its project footprint.",
    features: [
      "Paving, waterproofing, painting and carpentry service information",
      "Related construction and maintenance services",
      "Project footprint gallery",
      "Emuna Group (Pty) Ltd company profile",
      "Enquiry and contact options",
    ],
    maintenance: "Our work with Emuna Group includes website maintenance.",
    image: "/assets/work/emuna-group.jpeg",
    imageAlt: "Emuna Group website homepage",
  },
  {
    slug: "ppb-foundation",
    name: "PPB Foundation",
    industry: "Non-profit — sustainable agriculture and community empowerment",
    url: "https://ppbfoundation.com",
    urlLabel: "ppbfoundation.com",
    summary:
      "A public website presenting the Prophet Philip Banda Foundation's work in sustainable agriculture and community empowerment, with ways to donate and get in touch.",
    scope: ["Public website", "Ongoing maintenance"],
    context:
      "The Prophet Philip Banda Foundation is a non-profit organisation focused on sustainable agriculture and community empowerment. Its website needed to explain this work and support donations.",
    features: [
      "Prophet Philip Banda Foundation profile",
      "Sustainable agriculture and community empowerment work",
      "Donation options",
      "Contact options for community members and supporters",
    ],
    maintenance: "We continue to maintain the foundation's website.",
    image: "/assets/work/ppb-foundation.jpeg",
    imageAlt: "Prophet Philip Banda Foundation website homepage",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getAdjacentCaseStudy(slug: string, direction: 1 | -1) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i === -1) return undefined;
  return caseStudies[(i + direction + caseStudies.length) % caseStudies.length];
}
