export const resumeUrl = 'https://drive.google.com/file/d/1ot44w9SPqa9tgad9MjdmteCpUW05MBy6/view?usp=sharing';


export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  details?: string;
}

export interface InterestEntry {
  title: string;
  iconType: string;
  accent: 'primary' | 'secondary' | 'muted';
}

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Technology in Electronics and Communication',
    institution: 'National Institute of Technology Patna',
    location: 'Patna, India',
    startYear: '2022',
    endYear: '2026 ',
    details: 'CGPA: 7.25/10.0',
  },
];

export const interests: InterestEntry[] = [
  { title: 'Photography', iconType: 'camera', accent: 'primary' },
  { title: 'Podcasts', iconType: 'podcast', accent: 'secondary' },
  { title: 'Music', iconType: 'music', accent: 'primary' },
  { title: 'Travel', iconType: 'travel', accent: 'secondary' },
];

export interface ExperienceEntry {
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  location: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Source Integreta (NIA)',
    role: 'Software Developer Intern',
    employmentType: 'Internship',
    startDate: 'Feb 2026',
    endDate: 'Present',
    location: 'India',
    responsibilities: [
      'Developing scalable backend applications using Node.js, PostgreSQL, and Redis to support real-time airport trolley tracking and operational workflows.',
      'Processing real-time trolley data and operational updates to maintain system state and support efficient airport workflows.',
      'Building asynchronous backend services using Bull and Redis message queues to process flight updates, telemetry data, and system notifications efficiently.',
      'Integrating AODB and AIP systems through event-driven messaging and AIDX XML schemas to enable reliable real-time data exchange.',
      'Working with high-availability infrastructure across physical servers, supporting failover to another available server when an active server becomes unavailable.',
      'Contributing to unit testing, bug fixes, code reviews, and Agile/Scrum development while maintaining technical documentation across the SDLC.',
    ],
    technologies: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Bull', 'Docker', 'Kubernetes', 'AWS', 'Linux'],
  },
];

export type ProjectStatus = 'completed' | 'building';
export type ProjectPriority = 'featured' | 'major' | 'supporting' | 'current';

export interface ProjectEntry {
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  githubUrl: string;
  liveUrl?: string;
  technologies: string[];
  featured?: boolean;
}

export const projects: ProjectEntry[] = [
  {
    name: 'DocuLens AI',
    description:
      'An AI-powered document intelligence platform that combines hybrid retrieval, vector search, reranking, and multiple LLM providers to answer questions over uploaded documents with page-level citations.',
    status: 'completed',
    priority: 'featured',
    githubUrl: 'https://github.com/Sampath-12-alt/Doculens-ai',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'LangGraph', 'RAG', 'OpenAI'],
    featured: true,
  },
  {
    name: 'Flight AI Agent',
    description:
      'An agentic flight support system that combines LangGraph orchestration, RAG, LLM-based intent detection, flight search, policy retrieval, fee calculation, and booking workflows.',
    status: 'completed',
    priority: 'major',
    githubUrl: 'https://github.com/Sampath-12-alt/Flight-AI-Agent',
    technologies: ['Python', 'FastAPI', 'LangGraph', 'Gemini', 'RAG', 'Streamlit'],
  },
  {
    name: 'Multimodal Phishing Detection',
    description:
      'A multimodal cybersecurity pipeline that combines webpage HTML, OCR-extracted image text, and RoBERTa embeddings to classify phishing and legitimate websites.',
    status: 'completed',
    priority: 'major',
    githubUrl: 'https://github.com/Sampath-12-alt/-Multimodal-Phishing-Detection-using-GenAI',
    technologies: ['Python', 'PyTorch', 'Transformers', 'Playwright', 'EasyOCR', 'Scikit-learn'],
  },
  {
    name: 'Crop Connect',
    description:
      'A full-stack web application connecting farmers directly with buyers to facilitate transparent crop trade and location-based matching.',
    status: 'completed',
    priority: 'major',
    githubUrl: 'https://github.com/Sampath-12-alt/Crop_Connect',
    liveUrl: 'https://crop-connect-t0qz.onrender.com',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Mapbox', 'Passport.js'],
  },
  {
    name: 'Wanderlust',
    description:
      'A forked full-stack property listing application demonstrating Node.js, Express, MongoDB, authentication, image uploads, and location-based features.',
    status: 'completed',
    priority: 'supporting',
    githubUrl: 'https://github.com/Sampath-12-alt/wanderlust',
    liveUrl: 'https://wanderlust-joje.onrender.com',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Cloudinary', 'Passport.js'],
  },
  {
    name: 'CommentDM',
    description:
      'An Instagram comment-to-DM automation platform currently under development, using Meta webhooks and API integrations to trigger configurable automated responses.',
    status: 'building',
    priority: 'current',
    githubUrl: 'https://github.com/Sampath-12-alt/CommentDM',
    technologies: ['NestJS', 'Next.js', 'Meta Graph API', 'Webhooks', 'Railway', 'Vercel'],
  },
  {
    name: 'Webhook Translator',
    description:
      'An asynchronous webhook translation middleware currently under construction for receiving, transforming, and reliably delivering webhook payloads between systems.',
    status: 'building',
    priority: 'current',
    githubUrl: 'https://github.com/Sampath-12-alt/webhook-translator',
    technologies: ['Redis', 'Webhooks'],
  },
];

export interface SkillCategory {
  title: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Bull'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Streamlit'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Redis', 'SQLite'],
  },
  {
    title: 'AI / ML',
    items: ['RAG', 'LangGraph', 'OpenAI', 'Gemini', 'Anthropic', 'PyTorch', 'Transformers', 'Scikit-learn', 'OCR'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Vercel', 'Railway', 'Git', 'GitHub'],
  },
];
