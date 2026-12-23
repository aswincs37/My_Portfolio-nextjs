// All site content lives here so it can be edited without touching components.

export const profile = {
  name: "Aswin",
  roles: ["Full-stack Developer", 1600, "Flutter Developer", 1600, "Next.js Developer", 1600],
  intro:
    "I build dynamic, responsive apps — Flutter for mobile, React and Next.js for the web, Firebase and Node.js behind them, and AI features where they help.",
  about: [
    "I'm a Flutter and React developer who enjoys turning ideas into apps people actually like to use. My work spans mobile and web: Flutter, React, Redux, Node.js, Express and Firebase, with a solid base in Java, PHP and Python.",
    "I learn fast, I like working with other people, and I care about shipping things that are fast, clear and well built.",
  ],
  email: "aswincs37@gmail.com",
  cv: "/myCV.pdf",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/aswincs37", icon: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/aswincs37/", icon: "linkedin" },
  { name: "WhatsApp", href: "https://wa.me/919567191205", icon: "whatsapp" },
  { name: "Email", href: "mailto:aswincs37@gmail.com", icon: "mail" },
];

export const techStack = [
  { name: "JavaScript", icon: "javascript.png" },
  { name: "TypeScript", icon: "ts.png" },
  { name: "Dart", icon: "dart.png" },
  { name: "Python", icon: "python.png" },
  { name: "Flutter", icon: "flutter.png" },
  { name: "React", icon: "react.png" },
  { name: "MUI", icon: "mui.png" },
  { name: "MySQL", icon: "mysql.png" },
  { name: "Firebase", icon: "firebase.png" },
  { name: "PHP", icon: "php.png" },
  // No icon file: shown with a brand dot instead.
  { name: "Next.js" },
  { name: "Tailwind CSS" },
  { name: "Framer Motion" },
  { name: "Cloudinary" },
  { name: "Vitest" },
  { name: "GitHub Actions" },
];

// Grouped from the tools used across my GitHub projects plus my own experience.
export const skillGroups = [
  {
    title: "Languages",
    items: ["Dart", "TypeScript", "JavaScript", "PHP", "Python", "Java", "SQL", "HTML & CSS"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Material UI", "Framer Motion", "Redux", "PWA"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Provider", "Hive", "Lottie", "Firebase Auth & Google Sign-In"],
  },
  {
    title: "Backend & data",
    items: ["Firebase (Firestore, Storage)", "Node.js", "Express", "MySQL", "Django", "Cloudinary", "Zod"],
  },
  {
    title: "Tools & workflow",
    items: ["Git & GitHub", "GitHub Actions CI", "Vitest & Testing Library", "Vercel", "MapLibre maps", "SheetJS & jsPDF"],
  },
];

export const education = [
  { degree: "MCA", school: "Nirmala College, Muvattupuzha" },
  { degree: "BCA", school: "Swamy Saswathikananda College, Ernakulam" },
];

// Add each certificate's credential / verification link as url to make it clickable.
export const certifications = [
  { name: "Flutter Full Stack", url: null },
  { name: "Python Full Stack", url: null },
  { name: "React", url: null },
  { name: "Google Cybersecurity", url: null },
  { name: "Database Management System", url: null },
  { name: "Git & GitHub", url: null },
];

// Set gitUrl / previewUrl to a real link to show the button; leave null to hide it.
// image: null shows a designed placeholder instead of a screenshot.
const GH = "https://github.com/aswincs37";

export const projects = [
  {
    title: "Hikage Navi — shade route planner",
    description:
      "A Japanese, mobile-first route planner that compares journeys by sun exposure, building shade, weather, UV and heat-index (WBGT) forecasts.",
    image: "/images/projects/hikage-navi.png",
    category: "Web",
    stack: ["Next.js", "TypeScript", "MapLibre", "PWA"],
    gitUrl: `${GH}/hikage-navi`,
    previewUrl: "https://www.hikage-navi.online",
  },
  {
    title: "BKV Club web app",
    description:
      "Website for Bhagath Singh Kalavedhi Vazhakkad. Members apply and track their registration; admins manage members and club activities.",
    image: "/images/projects/bkv-club.png",
    category: "Web",
    stack: ["Next.js", "MUI", "Firebase", "Cloudinary"],
    gitUrl: `${GH}/Bkv-Club-web-application`,
    previewUrl: "https://bhagathsingh-kalavedhi-vazhakkad.vercel.app",
  },
  {
    title: "EaseStore e-commerce app",
    description:
      "A Flutter shopping app with product carousels, cart, image uploads and Firebase authentication.",
    image: "/images/projects/2.png",
    category: "Mobile",
    stack: ["Flutter", "Firebase", "Provider"],
    gitUrl: `${GH}/easestore`,
    previewUrl: null,
  },
  {
    title: "TalkLoop chat app",
    description:
      "A real-time chat app with sign-in, live messaging, image sharing and Firestore storage.",
    image: "/images/projects/3.png",
    category: "Mobile",
    stack: ["Flutter", "Firebase"],
    gitUrl: `${GH}/talkloop`,
    previewUrl: null,
  },
  {
    title: "Partner Network quiz hub",
    description:
      "A certification-prep console with quiz modules, progress and accuracy tracking across the Claude API, Claude Code, MCP and Agent Skills courses.",
    image: "/images/projects/quiz-hub.png",
    category: "Web",
    stack: ["Next.js", "TypeScript", "jsPDF"],
    gitUrl: `${GH}/claude-partner-network`,
    previewUrl: "https://claude-partner-network.vercel.app",
  },
  {
    title: "Electro Sign",
    description:
      "Sign digital documents electronically: upload a file, draw a signature and save it securely with Google sign-in and Firebase.",
    image: "/images/projects/7.png",
    category: "Web",
    stack: ["Flutter Web", "Firebase"],
    gitUrl: `${GH}/electro_sign`,
    previewUrl: null,
  },
  {
    title: "Bulk data to Excel converter",
    description:
      "Paste bulk customer data and download it as a ready-to-use Excel sheet, with sender and weight fields for shipping.",
    image: null,
    category: "Web",
    stack: ["Next.js", "SheetJS"],
    gitUrl: `${GH}/data-to-excel-converter`,
    previewUrl: "https://data-to-excel-converter.vercel.app",
  },
  {
    title: "Paws and Tails pet shop",
    description:
      "A pet shop website with customer registration and login, and a separate admin panel.",
    image: null,
    category: "Web",
    stack: ["PHP", "MySQL"],
    gitUrl: `${GH}/Pet-Shop`,
    previewUrl: null,
  },
  {
    title: "To-do list with Hive",
    description: "An offline-first to-do app that stores tasks locally with the Hive database.",
    image: null,
    category: "Mobile",
    stack: ["Flutter", "Hive"],
    gitUrl: `${GH}/todolist_hive_DB`,
    previewUrl: null,
  },
  {
    title: "DFruits store",
    description: "An online shop for browsing and buying dry fruits and related items.",
    image: null,
    category: "Web",
    stack: ["PHP"],
    gitUrl: `${GH}/DFruits`,
    previewUrl: null,
  },
  {
    title: "Portfolio website",
    description: "This site — my personal portfolio built with Next.js, Tailwind CSS and Framer Motion.",
    image: "/images/projects/1.png",
    category: "Web",
    stack: ["Next.js", "Tailwind", "Framer Motion"],
    gitUrl: `${GH}/My_Portfolio-nextjs`,
    previewUrl: "https://my-portfolio-nextjs-gules.vercel.app",
  },
  {
    title: "Food ordering app",
    archived: true, // no code or demo link: only shown after "Show all"
    description: "A food ordering web application developed with Python and the Django framework.",
    image: "/images/projects/4.png",
    category: "Web",
    stack: ["Python", "Django"],
    gitUrl: null,
    previewUrl: null,
  },
  {
    title: "WhatsApp & Instagram UI builds",
    archived: true, // no code or demo link: only shown after "Show all"
    description: "Pixel-faithful UI recreations to practise Flutter layouts and widgets.",
    image: "/images/projects/5.png",
    category: "Mobile",
    stack: ["Flutter"],
    gitUrl: null,
    previewUrl: null,
  },
  {
    title: "E-commerce web app",
    archived: true, // no code or demo link: only shown after "Show all"
    description: "An online store for purchasing products, built with PHP and MySQL.",
    image: "/images/projects/6.png",
    category: "Web",
    stack: ["PHP", "MySQL"],
    gitUrl: null,
    previewUrl: null,
  },
];

// Counted from the lists above, so the numbers always match what the site shows.
export const stats = [
  { value: projects.length, suffix: "+", label: "Projects shipped" },
  { value: certifications.length, suffix: "", label: "Certifications" },
  { value: 3, suffix: "+", label: "Years coding" },
];
