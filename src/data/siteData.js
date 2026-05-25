/**
 * ============================================================================
 * SITEDATA.JS - Centralized Data Store
 * ============================================================================
 * 
 * This file contains all static content and configuration data for the website.
 * Centralizing data here makes it easy to:
 * - Update content without touching component code
 * - Maintain consistency across pages
 * - Potentially connect to a CMS in the future
 * 
 * SECTIONS:
 * 1. Company Info - Basic company details
 * 2. Navigation Links - Header/Footer navigation
 * 3. Social Links - Social media profiles
 * 4. Services - Service offerings
 * 5. Founders - Team member info
 * 6. FAQs - Frequently asked questions
 * 7. Technologies - Tech stack list
 * 8. Why Choose Us - Value propositions
 * 
 * ICONS:
 * Icons are stored as string names (e.g., "Code2") and mapped to
 * actual Lucide React components in the consuming components.
 * ============================================================================
 */

// =============================================================================
// COMPANY INFORMATION
// =============================================================================
// Basic company details used across the site (footer, contact, meta tags)
export const companyInfo = {
  name: "NebulaSoft",
  tagline: "Building Reliable Software for Modern Businesses",
  description:
    "We're a software development startup based in Mumbai, focused on building modern web applications, SaaS platforms, and business software for startups and growing companies. We care about clean code, scalable architecture, and building products that actually solve business problems.",
  email: "hello@nebulasoft.in",
  phone: "+91 98204 56789",
  location: "Mumbai, India",
  founded: 2024,
  website: "https://nebulasoft.in",
};

// =============================================================================
// NAVIGATION LINKS
// =============================================================================
// Used in Navbar and Footer. Path must match routes in App.jsx
export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

// =============================================================================
// SOCIAL MEDIA LINKS
// =============================================================================
// Icon names correspond to Lucide icons (mapped in components)
export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/nebulasoft",
    icon: "Linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/nebulasoft",
    icon: "Github",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/nebulasoft",
    icon: "Instagram",
  },
];

// =============================================================================
// SERVICES DATA
// =============================================================================
// Each service has: id, title, descriptions, icon, benefits, and industries
// Icon names are mapped to Lucide components in Services.jsx
export const services = [
  {
    id: 1,
    title: "Custom Software Development",
    shortDescription:
      "Custom-built software designed around your business workflows and goals.",
    description:
      "We build scalable web applications and internal systems tailored to your operations. From dashboards to business platforms, we focus on clean architecture, performance, and long-term maintainability.",
    icon: "Code2",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    benefits: [
      "Tailored to your business needs",
      "Scalable architecture",
      "Clean and maintainable code",
      "Long-term support",
    ],
    industries: [
      "Startups",
      "SMEs",
      "Operations Teams",
      "Growing Businesses",
    ],
  },

  {
    id: 2,
    title: "SaaS Development",
    shortDescription:
      "Launch scalable SaaS platforms with modern architecture and subscription workflows.",
    description:
      "We help founders and businesses build SaaS products with authentication, billing systems, dashboards, APIs, and scalable infrastructure.",
    icon: "Cloud",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
    benefits: [
      "Scalable SaaS architecture",
      "Subscription workflows",
      "Fast MVP development",
      "Secure infrastructure",
    ],
    industries: ["Startups", "B2B SaaS", "Product Companies"],
  },

  {
    id: 3,
    title: "CRM & ERP Systems",
    shortDescription:
      "Business management systems that improve operations and reduce manual work.",
    description:
      "We develop custom CRM and ERP platforms that help businesses manage customers, operations, inventory, and workflows efficiently.",
    icon: "Users",
    technologies: ["React", "Node.js", "PostgreSQL"],
    benefits: [
      "Centralized operations",
      "Automated workflows",
      "Improved productivity",
      "Business insights",
    ],
    industries: ["Retail", "Operations", "Logistics", "Sales Teams"],
  },

  {
    id: 4,
    title: "Web Applications",
    shortDescription:
      "Modern, fast, and scalable web applications built for real business use.",
    description:
      "We create responsive web applications with clean UI and strong backend systems optimized for speed, scalability, and user experience.",
    icon: "Globe",
    technologies: ["React", "Tailwind CSS", "Node.js"],
    benefits: [
      "Responsive design",
      "Fast performance",
      "Modern UI/UX",
      "SEO-friendly structure",
    ],
    industries: ["All Industries"],
  },

  {
    id: 5,
    title: "Mobile App Development",
    shortDescription:
      "Cross-platform mobile applications for Android and iOS.",
    description:
      "We build modern mobile apps using React Native that help businesses connect with users on mobile platforms efficiently.",
    icon: "Smartphone",
    technologies: ["React Native", "Expo", "Firebase"],
    benefits: [
      "Single codebase",
      "Fast development",
      "Native-like performance",
      "Push notifications",
    ],
    industries: ["Startups", "E-commerce", "Service Businesses"],
  },

  {
    id: 6,
    title: "Business Automation",
    shortDescription:
      "Automate repetitive tasks and improve operational efficiency.",
    description:
      "We help businesses reduce manual work using automation systems, workflow integrations, dashboards, and internal tools.",
    icon: "Workflow",
    technologies: ["Node.js", "Python", "n8n"],
    benefits: [
      "Reduced manual tasks",
      "Improved efficiency",
      "Faster workflows",
      "Operational clarity",
    ],
    industries: ["Operations", "Sales", "Administration"],
  },

  {
    id: 7,
    title: "API Development & Integrations",
    shortDescription:
      "Secure APIs and integrations for scalable business systems.",
    description:
      "We design reliable APIs and third-party integrations for web apps, mobile apps, SaaS products, and automation systems.",
    icon: "Webhook",
    technologies: ["REST API", "GraphQL", "Node.js"],
    benefits: [
      "Secure architecture",
      "Third-party integrations",
      "Scalable backend systems",
      "Well-structured APIs",
    ],
    industries: ["SaaS", "Web Applications", "Internal Platforms"],
  },
];

// Stats Data
export const stats = [
  {
    value: "3+",
    label: "Years Experience",
    icon: "Calendar",
  },
  {
    value: "Multiple",
    label: "Production Projects",
    icon: "Rocket",
  },
  {
    value: "Modern",
    label: "Tech Stack",
    icon: "Cpu",
  },
  {
    value: "Direct",
    label: "Developer Communication",
    icon: "MessageCircle",
  },
];

// Why Choose Us
export const whyChooseUs = [
  {
    title: "Modern Tech Stack",
    description:
      "We build applications using modern technologies focused on scalability, speed, and maintainability.",
    icon: "Cpu",
  },

  {
    title: "Direct Communication",
    description:
      "You work directly with the developers building your product. Faster communication and fewer misunderstandings.",
    icon: "MessageCircle",
  },

  {
    title: "Clean Architecture",
    description:
      "We focus on maintainable codebases and scalable systems that continue working as your business grows.",
    icon: "Code2",
  },

  {
    title: "Fast Execution",
    description:
      "Small focused team means quicker decision-making and faster delivery cycles.",
    icon: "Zap",
  },

  {
    title: "Startup-Friendly",
    description:
      "We understand startup budgets and help businesses launch products efficiently without unnecessary complexity.",
    icon: "Rocket",
  },

  {
    title: "Long-Term Support",
    description:
      "We continue supporting and improving your systems after launch.",
    icon: "HeartHandshake",
  },
];

// Company Values
export const companyValues = [
  {
    title: "Quality First",
    description: "We focus on writing clean, maintainable code that works reliably.",
    icon: "Award"
  },
  {
    title: "Transparency",
    description: "Clear communication and honest project updates throughout.",
    icon: "Eye"
  },
  {
    title: "Reliability",
    description: "We deliver what we commit to and meet our deadlines.",
    icon: "CheckCircle"
  },
  {
    title: "Continuous Learning",
    description: "We stay updated with modern technologies and best practices.",
    icon: "TrendingUp"
  }
];

// Development Process
export const developmentProcess = [
  {
    step: 1,
    title: "Discovery",
    description:
      "Understanding your business goals, workflows, and requirements.",
  },

  {
    step: 2,
    title: "Planning",
    description:
      "Creating technical plans, architecture, and delivery roadmap.",
  },

  {
    step: 3,
    title: "UI/UX Design",
    description:
      "Designing clean and user-friendly interfaces focused on usability.",
  },

  {
    step: 4,
    title: "Development",
    description:
      "Building scalable frontend and backend systems with clean code.",
  },

  {
    step: 5,
    title: "Testing",
    description:
      "Testing functionality, performance, and reliability before launch.",
  },

  {
    step: 6,
    title: "Deployment",
    description:
      "Deploying the application securely with production-ready infrastructure.",
  },

  {
    step: 7,
    title: "Support",
    description:
      "Providing updates, maintenance, and long-term technical support.",
  },
];

// Testimonials - Empty for now, add testimonials when available
export const testimonials = [];

/* Sample testimonials for future use:
[
  {
    id: 1,
    name: "Rahul Mehta",
    company: "QuickKart",
    role: "Founder",
    image: "/testimonials/rahul.jpg",
    text:
      "NebulaSoft helped us build our internal dashboard and order management system. Communication was smooth and the final product worked exactly as expected.",
    rating: 5,
  },
]
*/

// Portfolio Projects
export const projects = [
  {
    id: 1,
    title: "SaaS Analytics Dashboard",
    category: "SaaS",
    description:
      "A modern analytics dashboard for tracking business performance and operational data.",
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Chart.js",
    ],
  },

  {
    id: 2,
    title: "Inventory Management Platform",
    category: "ERP",
    description:
      "Inventory and operations platform with warehouse tracking and reporting.",
    technologies: [
      "React",
      "Python",
      "PostgreSQL",
      "AWS",
    ],
  },

  {
    id: 3,
    title: "CRM Dashboard",
    category: "CRM",
    description:
      "Custom CRM system with lead tracking, sales management, and reporting tools.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
    ],
  },

  {
    id: 4,
    title: "Business Automation Portal",
    category: "Automation",
    description:
      "Automation system connecting multiple workflows and reducing repetitive operations.",
    technologies: [
      "Node.js",
      "PostgreSQL",
      "Docker",
    ],
  },
];

// Project Categories
export const projectCategories = ["All", "SaaS", "CRM", "ERP", "Automation", "Web App"];

// Founders
export const founders = [
  {
    name: "Arjun Sharma",
    role: "Co-Founder",
    image: "/team/arjun.jpg",
    bio:
      "Backend-focused software engineer with experience building scalable business applications and APIs. Interested in clean architecture, performance, and solving real operational problems through software.",
  },

  {
    name: "Vikram Patel",
    role: "Co-Founder",
    image: "/team/vikram.jpg",
    bio:
      "Full-stack developer working with React, Node.js, and cloud technologies. Focused on building fast, modern applications with clean user experiences and reliable systems.",
  },
];

// FAQ
export const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We primarily work with startups, SMEs, founders, and growing businesses looking to build modern software products or automate operations.",
  },

  {
    question: "Do you build MVPs for startups?",
    answer:
      "Yes. We help startups and founders build MVPs quickly so they can validate ideas and launch faster.",
  },

  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We provide maintenance, feature updates, and technical support after deployment.",
  },

  {
    question: "How do you communicate during projects?",
    answer:
      "We maintain direct communication through WhatsApp, Slack, email, and regular meetings depending on project requirements.",
  },

  {
    question: "What technologies do you work with?",
    answer:
      "We mainly work with React, Node.js, PostgreSQL, React Native, cloud services, and modern JavaScript ecosystems.",
  },
];

// Technologies
export const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "React Native", category: "Mobile" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Python", category: "Backend" },
  { name: "GraphQL", category: "API" },
  { name: "Firebase", category: "Backend" }
];