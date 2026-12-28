// ============================================================================
// CENTRAL PORTFOLIO DATA & LINKS CONFIGURATION
// Replace your photo, GitHub, LinkedIn, Resume PDF, and Project live links here.
// ============================================================================

export const REPLACEABLE_ASSETS = {
  // 1. Place your professional photo at: public/profile.jpg
  //    (If your file is PNG/WEBP, either rename to profile.jpg or update this path)
  photoUrl: '/profile.jpg',

  // 2. Replace with your GitHub profile URL
  githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME',

  // 3. Replace with your LinkedIn profile URL
  linkedinUrl: 'https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME',

  // 4. Replace your Resume PDF at: public/resume.pdf
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Matam_Eranna_Swamy_Resume.pdf',
};

export const PERSONAL_INFO = {
  logo: 'MES.',
  name: 'MATAM ERANNA SWAMY',
  displayName: 'Matam Eranna Swamy',
  role: 'Full Stack Developer | AI-Integrated Developer',
  typingRoles: [
    'Full Stack Developer',
    'React Developer',
    'AI-Integrated Developer',
  ],
  location: 'Kurnool, Andhra Pradesh, India',
  email: 'ujwal90144@gmail.com',
  phone: '9014476571',
  phoneHref: 'tel:+919014476571',
  status: 'Open to Work - Entry-Level Software Developer',
  statusShort: 'Open to Work',
  summary:
    'Full Stack Developer with a B.Tech in Computer Science (Data Science) and 6 months of AI-integrated development internship experience. Skilled in React, Node.js, Express.js, Python, MongoDB and MySQL. Developed AI-powered and location-based web applications.',
  heroSummary:
    'Full Stack Developer with a B.Tech in CSE (Data Science) and 6 months of AI-integrated development internship experience. Skilled in React, Node.js, Express.js, Python, MongoDB and MySQL — building AI-powered and location-based web applications.',
  stats: [
    { value: '6 Months', label: 'Internship' },
    { value: '2+ Projects', label: 'Featured Builds' },
    { value: 'B.Tech CSE (DS)', label: '2022–2026 • 78%' },
  ],
  aboutCards: [
    { label: 'Location', value: 'Kurnool, Andhra Pradesh, India', type: 'location' },
    { label: 'Degree', value: 'B.Tech CSE (Data Science) • 78%', type: 'degree' },
    { label: 'Email', value: 'ujwal90144@gmail.com', href: 'mailto:ujwal90144@gmail.com', type: 'email' },
    { label: 'Availability', value: 'Open to Work - Entry-Level Software Developer', type: 'status' },
  ],
};

export const MARQUEE_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'Python',
  'MongoDB',
  'MySQL',
];

export const TECHNICAL_SKILLS = [
  {
    id: 'frontend',
    category: 'Frontend',
    subtitle: 'Responsive & interactive interfaces',
    icon: 'Layout',
    accent: 'from-cyan-400/20 to-blue-500/10',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend',
    subtitle: 'Server logic & RESTful architecture',
    icon: 'Server',
    accent: 'from-blue-500/20 to-indigo-500/10',
    skills: ['Node.js', 'Express.js', 'Python', 'REST APIs'],
  },
  {
    id: 'databases',
    category: 'Databases',
    subtitle: 'Relational & NoSQL data modeling',
    icon: 'Database',
    accent: 'from-indigo-500/20 to-violet-500/10',
    skills: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    id: 'ai-tools',
    category: 'AI & Tools',
    subtitle: 'Modern AI-assisted engineering workflow',
    icon: 'Sparkles',
    accent: 'from-violet-500/20 to-cyan-400/10',
    skills: ['Claude', 'Google Antigravity', 'VS Code'],
  },
];

export const SPECIALTIES = [
  'AI-Integrated Application Development',
  'Full Stack Development',
  'Debugging',
];

export const EXPERIENCE = [
  {
    role: 'AI-Integrated Full Stack Development Intern',
    duration: '6 Months',
    company: 'Spheronix Technology Pvt. Ltd.',
    highlights: [
      'Developed frontend components using HTML, CSS, JavaScript and React for real-time web applications',
      'Built backend features and REST APIs using Node.js and Express.js',
      'Designed and integrated MongoDB and MySQL databases',
      'Integrated AI-powered features into web applications',
      'Provided technical and marketing support across the development team',
    ],
    tags: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'AI Integration'],
  },
];

// 5. Replace liveUrl and githubUrl for each project below with your real repository & demo links
export const PROJECTS = [
  {
    id: 'ai-skill-scanner',
    title: 'AI Skill Scanner - Student Learning Platform',
    badge: 'AI-Powered EdTech Platform',
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Node.js', 'Express.js', 'MongoDB'],
    bullets: [
      "AI-powered platform to assess students' technical skills and identify skill gaps",
      'Personalized learning recommendations and roadmaps to improve career readiness',
    ],
    // Replace with your real project links:
    liveUrl: 'https://ai-skill-scanner-demo.vercel.app',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/ai-skill-scanner',
    mockupType: 'skill-scanner',
  },
  {
    id: 'pg-finder',
    title: 'PG Finder - Accommodation Search Platform',
    badge: 'Location-Based Web App',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    bullets: [
      'Location-based platform helping students and professionals find nearby paying guest accommodations',
      'Accommodation listings and location-based search backed by MongoDB',
    ],
    // Replace with your real project links:
    liveUrl: 'https://pg-finder-demo.vercel.app',
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/pg-finder',
    mockupType: 'pg-finder',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech - Computer Science and Engineering (Data Science)',
    period: '2022-2026',
    score: '78%',
    institution: 'Dr. K. V. Subba Reddy Institute of Technology, Kurnool (JNTUA)',
    highlight: true,
  },
  {
    degree: 'Intermediate (MPC)',
    period: '2020-2022',
    score: '82%',
    institution: 'Sri Vivekananda Junior College',
    highlight: false,
  },
  {
    degree: 'Secondary School (Class X)',
    period: '',
    score: '79%',
    institution: '',
    highlight: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Data Analysis Using Python',
    issuer: 'ExcelR / APSCHE',
    dateOrBadge: 'May-July 2025',
  },
  {
    title: 'Public Speaking',
    issuer: 'NPTEL, IIT Roorkee',
    dateOrBadge: 'Elite Certificate, 60%',
  },
];

export const LEADERSHIP = [
  {
    role: 'Marketing Team Lead - National-Level Tech Hackathon',
    duration: '3 Months',
    organization: 'Spheronix Technology',
    description: 'Led marketing, promotions and participant outreach',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
