// Single source of truth for page content. Edit copy here, not in components.

export const profile = {
  name: "Krish Lakhani",
  role: "Full-Stack Developer & AI Engineer",
  // Punchy value statement for the hero.
  value:
    "I build full-stack products and the AI systems that power them, from RAG pipelines to cloud-integrated backends, shipped end to end.",
  location: "Ahmedabad, India",
  email: "work.krishlakhani@gmail.com",
  whatsapp: {
    display: "+91 63544 35618",
    // wa.me needs the number in international format with no symbols.
    href: "https://wa.me/916354435618",
  },
  github: {
    display: "github.com/Krisshhh",
    href: "https://github.com/Krisshhh",
  },
  linkedin: {
    display: "linkedin.com/in/krish-lakhani-",
    href: "https://www.linkedin.com/in/krish-lakhani-",
  },
};

export const about = {
  lead: "I build software that holds up in production, not just in a demo.",
  body: [
    "My work spans full-stack engineering and applied AI: building RAG pipelines that reason over real content, integrating monitoring and ticketing platforms like Splunk, Datadog, and ServiceNow, and shipping secure, cloud-deployed applications end to end.",
    "I care about the parts that don't show up in a screenshot: encryption and access control on stored data, query performance under load, and system design that holds up once real users show up. That's shaped by hands-on experience across monitoring integrations, secure full-stack apps, and real-time systems.",
  ],
  // Quiet supporting facts rendered as a mono spec strip.
  facts: [
    { label: "Focus", value: "Full-Stack · RAG · Cloud" },
    { label: "Discipline", value: "Computer Engineering (B.Tech)" },
    { label: "Availability", value: "Open to work" },
  ],
};

export type Service = {
  index: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Full-Stack Web Applications",
    description:
      "End-to-end web apps: React or Next.js frontends, Node.js or Django backends, and a database like PostgreSQL or MongoDB, built and deployed as one working product.",
  },
  {
    index: "02",
    title: "AI & RAG Integration",
    description:
      "Retrieval-augmented chatbots and search: embeddings, vector databases, and LLM-powered features that answer from your actual content instead of generic responses.",
  },
  {
    index: "03",
    title: "Secure Backend & APIs",
    description:
      "Authentication, encryption, and role-based access done right: JWT auth, OTP verification, and REST APIs built to hold up under real traffic.",
  },
  {
    index: "04",
    title: "Cloud Deployment & DevOps",
    description:
      "Getting your app live and keeping it up: AWS or GCP deployment, Docker containers, CI/CD pipelines, and monitoring integrations with tools like Splunk and Datadog.",
  },
];

export type Project = {
  index: string;
  name: string;
  tagline: string;
  problem: string;
  role: string;
  outcome: string;
  stack: string[];
  // Short label describing the ideal media for the placeholder frame.
  media: string;
};

export const projects: Project[] = [
  {
    index: "01",
    name: "Episteme",
    tagline: "RAG-powered Chrome extension for verifying article claims",
    problem:
      "Readers have no fast way to tell whether an article's claims are original, already contradicted elsewhere, or just repeating what's already been said, without leaving the page to go check.",
    role:
      "Built the full RAG pipeline inside a Chrome extension: LLM-based thesis extraction, 768-dimensional embeddings, and pgvector cosine search against a Supabase vector store, plus an in-page AI chat for follow-up questions.",
    outcome:
      "An extension that classifies the 3 nearest related articles as supporting, contradicting, or extending the current thesis, verifying every claim against verbatim source text before it's persisted.",
    stack: ["Chrome Extension (MV3)", "Node.js", "Vercel", "Supabase", "pgvector", "Gemini", "RAG"],
    media: "Side panel: thesis extracted, related articles classified",
  },
  {
    index: "02",
    name: "Vaultify",
    tagline: "Encrypted file vault with role-based access control",
    problem:
      "Teams needed a place to store and share files where security wasn't an afterthought: encryption, verified identity, and access limited to the right role, not just a login screen.",
    role:
      "Engineered the storage schema and security layer end to end: S3-backed uploads, AES encryption at rest, JWT authentication, OTP email verification, CAPTCHA, and role-based access control.",
    outcome:
      "A containerized vault that has handled 500+ uploads through an encrypted, access-controlled pipeline, deployed with automated CI/CD via GitHub Actions.",
    stack: ["Node.js", "Express.js", "MongoDB", "AWS S3", "AWS Lambda", "GitHub Actions", "JWT"],
    media: "Upload flow: file encrypted, OTP verified, access granted by role",
  },
  {
    index: "03",
    name: "PoliStore",
    tagline: "AR-based hardware inventory system built for Madhya Pradesh Police",
    problem:
      "Police units were tracking equipment by hand, with no fast way to locate, verify, or audit hardware across facilities.",
    role:
      "Built the full-stack inventory portal (secure JWT login, PostgreSQL-backed records) and the AR scanning experience in Unity for QR and AR-tag item tracking.",
    outcome:
      "A scalable inventory system where officers scan a tag for an instant, auto-updating item record. The project reached the SIH 2024 finals, ranking top 3 of over 1,000 teams.",
    stack: ["MERN Stack", "PostgreSQL", "Unity", "Augmented Reality", "JWT"],
    media: "AR scan: tag detected, item record appears",
  },
  {
    index: "04",
    name: "ChatSphere",
    tagline: "Real-time chat app built to hold up under concurrent load",
    problem:
      "A chat product is only as good as its worst moment: many people talking at once, without dropped messages or stale sessions.",
    role:
      "Built the real-time messaging layer with Socket.IO and WebSocket handling, JWT authentication, and MongoDB Atlas for session management.",
    outcome:
      "A chat app supporting 100+ simultaneous users with real-time delivery and fast session and query performance backed by MongoDB Atlas.",
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "Socket.IO", "WebSocket", "JWT"],
    media: "Live thread: messages arriving from multiple users in real time",
  },
];

export type SkillGroup = {
  index: string;
  category: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    index: "A",
    category: "Languages",
    note: "The languages I build in day to day.",
    items: ["Java", "C/C++", "Python", "SQL", "JavaScript", "HTML/CSS", "PHP"],
  },
  {
    index: "B",
    category: "Frameworks & Libraries",
    note: "For building full-stack products end to end.",
    items: ["Node.js", "Express.js", "React.js", "Django", "MongoDB", "Supabase"],
  },
  {
    index: "C",
    category: "Cloud & Tools",
    note: "Shipping, monitoring, and keeping things running.",
    items: [
      "AWS",
      "GCP",
      "Docker",
      "Git",
      "Postman",
      "Linux",
      "ServiceNow",
      "Splunk",
      "Datadog",
      "Dynatrace",
      "pgvector",
    ],
  },
  {
    index: "D",
    category: "Concepts",
    note: "The fundamentals everything else sits on.",
    items: [
      "OOP",
      "DSA",
      "DBMS",
      "OS",
      "REST APIs",
      "Computer Networks",
      "LLM",
      "RAG",
      "Agile Methodologies",
    ],
  },
];

export type Achievement = {
  label: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    label: "SIH 2024, Finalist",
    description:
      "Ranked in the top 3 of over 1,000 teams at Smart India Hackathon 2024, building a full-stack AR-based hardware inventory system for the Madhya Pradesh Police.",
  },
  {
    label: "Codeforces, Specialist",
    description:
      "Rated Specialist on Codeforces with a rating of 1,412, built through consistent competitive programming practice.",
  },
  {
    label: "AWS Certified Cloud Practitioner",
    description:
      "Completed the AWS Certified Cloud Practitioner course on Udemy, covering core cloud concepts and AWS services.",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  // Achievements is on hold for now; re-add once the section is back on the page.
  // { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
