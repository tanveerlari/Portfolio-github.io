const BASE_URL = import.meta.env.BASE_URL || '/';
const withBase = (path) => `${BASE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;

export const personalInfo = {
  name: "Tanveer Lari",
  fullName: "Tanveer Shamsheer Ahmad Lari",
  handle: "tanveer.lari",
  role: "UI/UX & Full-Stack Developer",
  tagline: "Engineering intuitive interfaces and robust backend architectures at Kaizennic.",
  about: "I am a developer from Mumbai currently building UI/UX and backend solutions at Kaizennic. With a strong grounding in Science and Mathematics, I specialize in React, modern JavaScript, and systems architecture to build fast, user-centered digital products.",
  objective: "To design and develop resilient software systems, bridging thoughtful UI/UX design with reliable backend performance.",
  location: "Mumbai, Maharashtra, India",
  phone: "+91 7410569185",
  email: "shamsherlari@gmail.com",
  status: "Working at Kaizennic",
  socialLinks: {
    github: "https://github.com/tanveerlari",
    linkedin: "https://linkedin.com",
    email: "mailto:shamsherlari@gmail.com",
    resume: "/resume.html"
  }
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" }
];

export const skillsData = [
  {
    category: "Frontend & Web",
    skills: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "UI/UX Design", "Responsive Layouts"]
  },
  {
    category: "Backend & Systems",
    skills: ["Node.js", "Express.js", "RESTful APIs", "C", "C++", "Java", "Authentication (JWT)"]
  },
  {
    category: "Professional & Soft Skills",
    skills: ["Problem Solving", "Time Management", "Public Speaking", "Mathematical Analytical Thinking"]
  }
];

export const projectsData = [
  
    {
      id: 1,
      title: "Dar Al Rehan",
      tagline: "Commercial perfume brand web platform frontend.",
      description: "Production-style perfume brand frontend featuring modern layout, product presentation, and responsive UI. As-is frontend demo loaded locally in portfolio (backend-connected actions may need live services).",
      overview: "Dar Al Rehan is a commercial perfume brand frontend created to present products with a luxurious and trustworthy web presence. It highlights brand identity, product presentation, and a smooth customer-facing interface.",
      highlights: "The project focuses on production-style UI quality with responsive design and rich visual presentation.",
      features: ["Brand/product presentation sections","Responsive commercial website UI","Modern visual layout and animations","Customer-facing storefront experience"],
      category: "React / Production",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      liveUrl: withBase("/projects/dar-al-rehan/index.html"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 2,
      title: "MORVAX Clothing Brand",
      tagline: "Premium clothing brand landing and storefront frontend.",
      description: "A premium brand-style clothing website UI with modern visual presentation, product sections, and polished storefront experience. As-is frontend demo loaded locally in portfolio.",
      overview: "MORVAX is a premium clothing brand frontend that presents fashion products with a bold visual identity. The design emphasizes brand feel, product showcase sections, and a modern landing-to-storefront flow.",
      highlights: "The UI gives a polished brand experience with strong typography, spacing, and responsive layouts.",
      features: ["Premium brand landing sections","Product showcase and storefront UI","Responsive modern layout","Visual storytelling for clothing brand"],
      category: "React / Brand UI",
      tech: ["React", "Vite", "Tailwind CSS", "UI Design"],
      liveUrl: withBase("/projects/morvex/index.html"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 3,
      title: "QuickAI Platform",
      tagline: "Multi-tool AI platform frontend interface.",
      description: "An AI tools platform frontend bringing multiple utilities into one interface with responsive UI and modern React structure. As-is frontend demo loaded locally in portfolio.",
      overview: "QuickAI is a multi-tool AI platform frontend that brings different AI utilities into one clean interface. It is designed to help users access tools quickly with a simple and modern product experience.",
      highlights: "The UI focuses on usability, tool discovery, and a consistent design across multiple AI features.",
      features: ["Multi-tool AI interface","Modern dashboard/product UI","Responsive layout","Clean tool navigation experience"],
      category: "React / AI",
      tech: ["React", "Vite", "Tailwind CSS", "API Integration"],
      liveUrl: withBase("/projects/quickai/index.html"),
      githubUrl: "https://github.com/tanveerlari/QuickAI",
      status: "UI Demo"
    },
  
    {
      id: 4,
      title: "Adore Exclusive",
      tagline: "Fashion e-commerce storefront UI with product browsing experience.",
      description: "A clean fashion storefront frontend (LinenCasa/Adore Exclusive) showcasing product-focused UI, collection browsing, and responsive shopping layout. As-is frontend demo loaded locally in portfolio.",
      overview: "Adore Exclusive is a fashion storefront frontend built to showcase clothing collections with a premium, clean shopping experience. The interface focuses on visual product discovery, elegant presentation, and smooth browsing across devices.",
      highlights: "It is designed like a real brand storefront, balancing aesthetics with practical e-commerce UI sections.",
      features: ["Product collection browsing UI","Responsive storefront layout","Brand-focused hero and product sections","Clean shopping/navigation experience"],
      category: "React / E-Commerce",
      tech: ["React", "Vite", "CSS", "Responsive UI"],
      liveUrl: withBase("/projects/adoreexclusive/index.html"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 5,
      title: "Learning Management System",
      tagline: "EdTech LMS platform frontend interface.",
      description: "Learning management system frontend UI with course/platform screens and modern layout structure. As-is frontend demo loaded locally in portfolio (auth/data features may need configured services).",
      overview: "Learning Management System is an edtech frontend interface for exploring courses and learning platform screens. It is designed to make educational content feel organized, accessible, and easy to navigate.",
      highlights: "The project demonstrates a platform-style UI with course-oriented sections and modern dashboard/landing patterns.",
      features: ["Course/platform UI screens","Structured learning interface layout","Responsive edtech design","Modern user-friendly navigation"],
      category: "React / EdTech",
      tech: ["React", "Vite", "Tailwind CSS", "Clerk"],
      liveUrl: withBase("/projects/lms/index.html"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 6,
      title: "Food Ordering System",
      tagline: "Restaurant menu, cart, and ordering workflow UI.",
      description: "Interactive food ordering frontend featuring menu browsing, cart flow, and responsive ordering interface. As-is frontend demo loaded locally in portfolio.",
      overview: "Food Ordering System is a restaurant frontend that lets users browse menu items and interact with an ordering-style interface. It focuses on making food selection simple, fast, and visually clear.",
      highlights: "The UI is built around practical ordering flow patterns like menu browsing and cart-oriented interactions.",
      features: ["Menu browsing interface","Cart/order flow UI","Responsive food app layout","Clear category and item presentation"],
      category: "React / Food App",
      tech: ["React", "CSS", "JavaScript", "State Management"],
      liveUrl: withBase("/projects/food-menu/index.html"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 7,
      title: "CRM Landing Page",
      tagline: "Modern CRM product landing page frontend.",
      description: "A Next.js CRM landing page UI with modern sections, animations, and product-focused presentation. Frontend demo loaded locally in portfolio.",
      overview: "CRM Landing Page is a Next.js marketing frontend for presenting a CRM product clearly and professionally. It uses modern sections and motion to explain the product value and drive user interest.",
      highlights: "The page is structured for product marketing with strong hero, feature, and conversion-focused sections.",
      features: ["Product landing page sections","Modern animations and UI layout","Responsive marketing design","Clear CRM value presentation"],
      category: "Next.js / CRM",
      tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      liveUrl: withBase("/?demo=crm-landingpage"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    },
  
    {
      id: 8,
      title: "CMS Frontend",
      tagline: "Content management system frontend interface.",
      description: "CMS frontend UI built with Next.js for managing content/admin workflows. Frontend demo loaded locally in portfolio (backend APIs may need live server for dynamic actions).",
      overview: "CMS Frontend is a content management interface built with Next.js for admin/content workflows. It provides UI screens for managing content-related actions in a structured dashboard-like experience.",
      highlights: "The frontend is designed to connect with backend APIs and present management workflows in a clean interface.",
      features: ["Admin/content management UI","Dashboard-style layout","Reusable frontend components","API-ready CMS interface"],
      category: "Next.js / CMS",
      tech: ["Next.js", "React", "Tailwind CSS", "Axios"],
      liveUrl: withBase("/?demo=cms-frontend"),
      githubUrl: "https://github.com/tanveerlari",
      status: "UI Demo"
    }
];

export const journeyData = [
  {
    period: "2023",
    title: "S.S.C (Secondary School Certificate)",
    institution: "Z.B. Zakhira English High School",
    description: "Passed with 71.20% academic score, building strong core foundations in science, mathematics, and logical analysis.",
    tag: "EDUCATION"
  },
  {
    period: "2025",
    title: "H.S.C (Higher Secondary) â€” Science",
    institution: "R.B Harris Jr College",
    description: "Completed Higher Secondary Certificate in Science stream, deepening analytical problem-solving and algorithmic logic.",
    tag: "EDUCATION"
  },
  {
    period: "June 2025 â€“ Dec 2025",
    title: "Mathematics Teacher",
    institution: "Excellent Classes Nallasopara (West)",
    description: "Taught mathematics, mentored students through structured problem-solving techniques, and developed strong communication and presentation abilities.",
    tag: "TEACHING"
  },
  {
    period: "Present",
    title: "UI/UX & Backend Developer",
    institution: "Kaizennic",
    description: "Currently working on crafting intuitive user experiences (UI/UX) alongside designing and maintaining robust backend architectures.",
    tag: "CURRENT ROLE"
  }
];
