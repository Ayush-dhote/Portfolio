// ==============================================================
// Edit everything about the site here. No need to touch the components.
// Generated from Ayush Dhote's resume.
// ==============================================================
export const siteConfig = {
  // Brand / monogram shown in the nav
  brand: "AD",

  // Nav anchor links
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  // -- Hero ------------------------------------------------------
  // Small status badge (top of the hero) -- set to "" to hide it.
  badge: "Open to work",

  firstName: "Ayush",
  lastName: "Dhote",

  // Big name shown in the hero (defaults to firstName if empty)
  heroName: "Ayush",

  role: "Full Stack Developer",

  // Tech chips under the role
  stack: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Prisma",
    "MongoDB",
    "Tailwind CSS",
    "AWS",
    "Redux",
  ],

  // Hero action buttons
  actions: {
    projects: { label: "View Projects", href: "#work" },
    github: { label: "GitHub", href: "https://github.com/Ayush-dhote" },
  },

  video: {
    src: "/test.mp4",
    poster: "",
  },

  particles: {
    colors: ["#ff8a3d", "#ffb066", "#ffffff", "#ffd9a0"],
    count: 90,
  },

  // -- About -----------------------------------------------------
  about: {
    kicker: "About",
    // Large statement; words wrapped in *asterisks* render as warm accent.
    statement:
      "I'm a *full stack developer* who builds end-to-end web applications -- crafting fast, *production-ready* interfaces on the front end and scalable APIs and data layers on the back.",
    paragraphs: [
      "For 3.5 years I've built and shipped full stack web applications -- React.js, Next.js, and TypeScript on the front end, with Node.js, Express.js, Next.js API Routes, Prisma ORM, and MongoDB powering the back end. I integrate RESTful APIs, implement role-based access control, and deliver pixel-accurate UIs from Figma to production.",
      "I've worked across interview-management platforms, e-learning products, and authentication systems with AWS Cognito and the Microsoft Graph API -- and I lean on AI-assisted tooling like GitHub Copilot and Cursor to ship cleaner code, faster.",
    ],
    stats: [
      { value: "3.5", label: "Years building full stack" },
      { value: "3", label: "Companies shipped for" },
      { value: "8.19", label: "B.Tech CGPA, Computer Science" },
    ],
  },

  // -- Capabilities (marquee) ------------------------------------
  capabilities: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Next.js API Routes",
    "REST APIs",
    "Prisma ORM",
    "MongoDB",
    "AWS Cognito",
    "GitHub Actions",
    "Redux",
    "Context API",
    "Role-Based Access Control",
  ],

  // -- Work ------------------------------------------------------
  work: {
    kicker: "Selected Work",
    heading: "Things I've built with care",
    projects: [
      {
        title: "CAM",
        category: "Candidate & Interview Management · Zeminent",
        year: "2026",
        description:
          "Maintained and enhanced an interview-scheduling platform, integrating the Microsoft Graph API for calendar availability and building an admin-only Collaborators module with RBAC for Admin and TA Ops roles.",
        tags: ["React", "Next.js", "TypeScript", "Prisma"],
        accent: "#ff8a3d",
      },
      {
        title: "Chipready",
        category: "E-Learning Platform · Quantlytix",
        year: "2025",
        description:
          "Converted Figma designs into production-ready UI, added Google & LinkedIn social sign-in via AWS Cognito across Dev/QA/Prod, and built video-player features with real-time course progress tracking and notes.",
        tags: ["React", "TypeScript", "Tailwind CSS", "AWS Cognito"],
        accent: "#5b8cff",
      },
      {
        title: "Front-End Engineering",
        category: "Web Development · RapidOps Inc.",
        year: "2023",
        description:
          "Built responsive, user-friendly web interfaces with React.js, JavaScript, HTML, and CSS, collaborating with a team of developers and following front-end best practices for clean, maintainable code.",
        tags: ["React.js", "JavaScript", "HTML5", "CSS3"],
        accent: "#ffd9a0",
      },
      {
        title: "Certifications",
        category: "HackerRank",
        year: "2023",
        description:
          "Verified HackerRank certifications in React and JavaScript (Intermediate) -- reinforcing strong fundamentals in component architecture, state management, and modern ES6+ JavaScript.",
        tags: ["React", "JavaScript", "ES6+"],
        accent: "#9be7c4",
        // Buttons linking to the HackerRank certificates (open in a new tab).
        certLinks: [
          {
            label: "React Certificate",
            href: "https://www.hackerrank.com/certificates/5522550f18d8",
          },
          {
            label: "JavaScript Certificate",
            href: "https://www.hackerrank.com/certificates/cce4c8445f34",
          },
          {
            label: "View Certificate",
            href: "https://www.hackerrank.com/certificates/4bae7812d563",
          },
        ],
      },
    ],
  },

  // -- Contact ---------------------------------------------------
  contact: {
    kicker: "Contact",
    heading: "Let's build something great together.",
    copy: "Open to full stack developer roles. Based in India and available for new opportunities -- let's talk.",
    email: "ayushdhote2001@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/Ayush-dhote" },
      { label: "LinkedIn", href: "https://linkedin.com" }, // placeholder
      { label: "Email", href: "mailto:ayushdhote2001@gmail.com" },
    ],
  },
};

export default siteConfig;
