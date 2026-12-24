export interface Project {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  domain: string;
  summary: string;
  description: string;
  note?: string;
  teamLabel?: string;
  roleContribution?: string;
  categories: Array<'AI & Data Science' | 'Full Stack' | 'Mobile' | 'Team' | 'Other'>;
  features: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  repoStatusLabel?: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  tag: string;
  description: string;
}

export const SITE_INFO = {
  name: 'Abdul Qadir Arhaam',
  wordmark: 'AQ',
  title: 'Data Science Student | AI & Full-Stack Developer',
  tagline: 'Building intelligent solutions through Data, AI & Code.',
  heroIntro:
    'Computer Science student passionate about Data Science, Artificial Intelligence and Full-Stack Development. I turn ideas into practical digital experiences.',
  location: 'Bhatkal, Karnataka, India',
  githubUrl: 'https://github.com/abdul-qadir-arhaam',
  githubHandle: 'github.com/abdul-qadir-arhaam',
  email: 'abdulqadir8105@gmail.com',
  isEmailPlaceholder: false,
  linkedinUrl: 'https://www.linkedin.com/in/abdul-qadir-arhaam',
  isLinkedinPlaceholder: false,
  linkedinDisplay: 'linkedin.com/in/abdul-qadir-arhaam',
};

export const ABOUT_PARAGRAPHS = [
  'I am a final-year Computer Science and Engineering student specializing in Data Science at Anjuman Institute of Technology, affiliated with Visvesvaraya Technological University (VTU).',
  'I am passionate about building practical software solutions using Python, Data Science, Artificial Intelligence and Full-Stack Development.',
  'I enjoy transforming ideas into functional applications, exploring AI-powered technologies, working with data and developing solutions that solve real-world problems.',
  'I have experience working with Python, SQL, databases, data visualization tools and web development technologies. I also enjoy experimenting with AI APIs and integrating intelligent features into applications.',
  'I am continuously learning, building projects and looking for opportunities to contribute to real-world software development and AI-driven projects.',
];

export const ABOUT_FACTS = [
  { label: 'Location', value: 'Bhatkal, Karnataka, India' },
  { label: 'Institution', value: 'Anjuman Institute of Technology (VTU)' },
  { label: 'Specialization', value: 'CSE — Data Science (Final Year)' },
  { label: 'Academic Score', value: '8.5 CGPA' },
  { label: 'Leadership', value: 'President, NOVA Student Forum' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages used for coursework, problem solving, and application development.',
    skills: ['Python', 'Java', 'C', 'C++'],
  },
  {
    index: '02',
    title: 'Data Science & Analytics',
    description: 'Working with structured data, visual storytelling, and core machine learning concepts.',
    skills: [
      'Data Analysis',
      'Microsoft Excel',
      'Power BI',
      'Tableau',
      'Data Visualization',
      'Statistical Analysis',
      'Machine Learning fundamentals',
    ],
  },
  {
    index: '03',
    title: 'Web Development',
    description: 'Building clean interfaces and backend APIs across modern web stacks.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'FastAPI'],
  },
  {
    index: '04',
    title: 'Database Technologies',
    description: 'Relational modeling, querying, and application data persistence.',
    skills: ['MySQL', 'SQL', 'Supabase', 'DBMS'],
  },
  {
    index: '05',
    title: 'AI & Tools',
    description: 'Integrating language models into practical apps alongside everyday developer tooling.',
    skills: ['AI API Integration', 'OpenRouter API', 'DeepSeek', 'Git', 'GitHub', 'VS Code'],
  },
];

export const PROJECT_FILTERS = ['All', 'AI & Data Science', 'Full Stack', 'Mobile', 'Team', 'Other'] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: Project[] = [
  {
    id: 'cardiora',
    index: '01',
    title: 'Cardiora – AI-Powered Health Risk Prediction',
    shortTitle: 'Cardiora',
    domain: 'AI · Health Tech',
    summary:
      'An AI-powered health risk prediction platform helping users understand potential risks using health metrics, lab parameters, and lifestyle factors.',
    description:
      'An AI-powered health risk prediction platform designed to help users understand potential health risks through personal health information, laboratory parameters and lifestyle factors.',
    categories: ['AI & Data Science', 'Full Stack'],
    features: [
      'User authentication and personal health profiles.',
      'Health risk prediction for heart disease, diabetes and cardiovascular conditions.',
      'Health score and lifestyle score.',
      'AI-powered personalized diet recommendations.',
      'AI recipe generation based on available ingredients.',
      'Weather-aware health dashboard.',
      'Historical prediction tracking.',
      'AI-generated health reports.',
    ],
    stack: ['Python', 'Flask', 'React', 'Machine Learning', 'OpenRouter API', 'DeepSeek'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/health-risk-predictor',
    liveUrl: 'https://health-risk-predictor-tau.vercel.app',
  },
  {
    id: 'wisp',
    index: '02',
    title: 'Wisp – Voice-First Personal Assistant',
    shortTitle: 'Wisp',
    domain: 'Cross-Platform · Assistant',
    summary:
      'A voice-first personal assistant across Android and Windows designed to capture, prioritize, and sync fleeting thoughts and tasks.',
    description:
      'Wisp is a voice-first personal assistant system built to eliminate the loss of fleeting thoughts, tasks, and ideas when away from a primary work device, synced through a centralized Supabase backend.',
    categories: ['AI & Data Science', 'Mobile'],
    features: [
      'Android floating orb UI (Idle, Compact/Listening, Expanded) with push-to-talk voice capture.',
      'Natural language deadline parsing for quick task entry.',
      'Screen-time tracking and experimental reels scroll counter.',
      'Lightweight Windows system tray companion for typed capture, list management, and toast notifications.',
      'Centralized Supabase backend with Auth, PostgreSQL, Realtime sync, and Edge Functions.',
    ],
    stack: ['Kotlin', 'Android', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Windows'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/wisp',
  },
  {
    id: 'splitup',
    index: '03',
    title: 'SplitUp – Group Expense Splitter',
    shortTitle: 'SplitUp',
    domain: 'Flutter · Mobile App',
    summary:
      'A peer-to-peer and group expense-splitting application for tracking shared expenses, group trips, and debt settlements accurately.',
    description:
      'SplitUp is a modern peer-to-peer and group expense-splitting application designed to make tracking shared expenses, group trips, and debt settlements seamless, transparent, and accurate.',
    categories: ['Mobile', 'Full Stack'],
    features: [
      'Peer-to-peer and group expense tracking for shared bills and trips.',
      'Balance simplification and transparent debt settlement flows.',
      'Shared test vectors verifying split and settlement math across client and backend.',
      'Flutter mobile client paired with a companion web deployment.',
      'Structured design system supporting light and dark themes.',
    ],
    stack: ['Dart', 'Flutter', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/SplitUp',
    liveUrl: 'https://split-up-two.vercel.app',
  },
  {
    id: 'tripsplit',
    index: '04',
    title: 'TripSplit – Trip Finance Manager',
    shortTitle: 'TripSplit',
    domain: 'Full Stack · FastAPI',
    summary:
      'A full-stack web application for managing shared expenses, balances, settlements, and budgets for group trips and outings.',
    description:
      'TripSplit (Trip Finance) is a modern full-stack web application built for managing shared expenses, balances, settlements, budgets, location-based expenses, and financial analytics for group trips and outings.',
    note: 'Active project — Foundation and authentication modules are completed, with group and trip management modules in progress.',
    categories: ['Full Stack'],
    features: [
      'Authentication and user profile management using PyJWT and bcrypt.',
      'RESTful FastAPI backend with SQLAlchemy ORM, Pydantic v2, and Alembic migrations.',
      'React 18 + TypeScript frontend styled with Tailwind CSS and TanStack React Query.',
      'PostgreSQL setup via Docker Compose with SQLite support for local development.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/TripSplit',
  },
  {
    id: 'semsnap',
    index: '05',
    title: 'SemSnap – VTU CGPA Calculator',
    shortTitle: 'SemSnap',
    domain: 'OCR · Student Utility',
    summary:
      'A web-based CGPA calculator built specifically for VTU engineering students with PDF and image result extraction.',
    description:
      'A web-based CGPA calculator designed specifically for VTU engineering students.',
    categories: ['Full Stack', 'Other'],
    features: [
      'Supports VTU grading schemes.',
      'Upload previous semester results as PDF or image.',
      'Extract subject information and marks from uploaded results.',
      'OCR and PDF parsing.',
      'Automatically calculate final CGPA.',
      'Scheme-specific credit and grade-point calculations.',
      'Simple and student-friendly interface.',
    ],
    stack: ['Python', 'Flask', 'PyMuPDF', 'Tesseract OCR', 'JSON', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/SemSnap',
  },
  {
    id: 'streamcompass',
    index: '06',
    title: 'StreamCompass – Movie & Series Discovery Platform',
    shortTitle: 'StreamCompass',
    domain: 'TypeScript · Discovery App',
    summary:
      'A movie and series discovery platform that helps users decide what to watch based on their mood, preferences, and social circle.',
    description:
      'A movie and television series discovery platform that helps users decide what to watch based on their preferences, mood and interests.',
    note: 'Note: StreamCompass is a discovery and recommendation platform, not a streaming service.',
    categories: ['Full Stack'],
    features: [
      'Movie and series discovery.',
      'Personalized recommendations.',
      'Taste DNA based on viewing preferences.',
      'User ratings and watch history.',
      'Friends and social discovery.',
      'Group-based movie discovery using shared moods and preferences.',
      'Friend activity and watched indicators.',
      'Watchlist and profile management.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'API integration', 'CSS'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/stream-compass',
    liveUrl: 'https://stream-compass-tau.vercel.app',
  },
  {
    id: 'smart-attendance',
    index: '07',
    title: 'Smart Attendance Management System',
    shortTitle: 'Smart Attendance',
    domain: 'Computer Vision · FastAPI',
    summary:
      'A face-recognition-based attendance management system built for educational institutions with role-based interfaces and alerts.',
    description:
      'A face-recognition-based smart attendance management system designed for educational institutions.',
    categories: ['AI & Data Science', 'Full Stack'],
    features: [
      'Face-recognition-based attendance.',
      'Separate teacher and student interfaces.',
      'Attendance management.',
      'MySQL database integration.',
      'Attendance percentage tracking.',
      'Automatic alerts when attendance falls below 75%.',
    ],
    stack: ['Python', 'FastAPI', 'Face Recognition', 'MySQL'],
    repoStatusLabel: 'Source not publicly linked',
  },
  {
    id: 'train-reservation',
    index: '08',
    title: 'Train Ticket Reservation System',
    shortTitle: 'Train Ticket Reservation',
    domain: 'DBMS Project',
    summary:
      'A database-driven train ticket reservation application managing trains, passenger records, and bookings.',
    description:
      'A database-driven train ticket reservation application developed as a DBMS project.',
    categories: ['Full Stack', 'Other'],
    features: [
      'Train information management.',
      'Ticket reservation.',
      'Passenger information management.',
      'Database operations.',
      'Reservation management.',
    ],
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/Train-Reservation-System',
  },
  {
    id: 'madeena-welfare',
    index: '09',
    title: 'Madeena Welfare Society – Website',
    shortTitle: 'Madeena Welfare Society',
    domain: 'Community Website',
    summary:
      'A clean digital platform presenting the activities, information, and services of a community welfare organization.',
    description:
      'A website developed for a welfare organization to present its activities, information and services through a clean digital platform.',
    categories: ['Other'],
    features: [
      'Structured presentation of organization activities and services.',
      'Accessible information architecture for community members.',
      'Modern responsive web interface powered by Next.js, TypeScript, and Supabase.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/abdul-qadir-arhaam/MadeenaWelfareSociety',
    liveUrl: 'https://madeena-welfare-society.vercel.app',
  },
  {
    id: 'nirman-mitra',
    index: '10',
    title: 'Nirman Mitra – Voice-First Worker Verification Assistant',
    shortTitle: 'Nirman Mitra',
    domain: 'Team · AI & Voice',
    teamLabel: 'Team Project · Hackyard Build 2026',
    roleContribution:
      'Contributed the BOCW welfare schemes knowledge base, updated helpline prompt logic, and ElevenLabs API key ignore rules.',
    summary:
      'A team-built voice-first WhatsApp assistant helping construction workers log verifiable work days through face, geo-fence, and voice checks.',
    description:
      'Built collaboratively by a 4-member team (Hackyard-Strawhats) for Hackyard Build 2026. Workers check in daily with a selfie, location, and voice note; verified logs build up to a digitally signed work certificate that welfare board officers can validate via QR code.',
    categories: ['AI & Data Science', 'Team'],
    features: [
      'Triple verification combining face match (OpenCV YuNet + SFace), GPS geo-fencing, and voice intent.',
      'Speech-to-text & LLM pipeline supporting Whisper, ElevenLabs Scribe, and spoken passcode checks.',
      'Selfie fraud signals using perceptual hashing, screen-recapture detection, and nightly sweeps.',
      'In-memory Aadhaar OCR extraction retaining only the last four digits.',
      'BOCW welfare schemes knowledge base and helpline prompt guidance.',
    ],
    stack: ['JavaScript', 'Python', 'OpenCV', 'Whisper', 'ElevenLabs', 'OCR', 'LLM APIs'],
    githubUrl: 'https://github.com/LowkeyShehz/Hackyard-Strawhats',
  },
  {
    id: 'blackout',
    index: '11',
    title: 'BLACKOUT – Multiplayer Social Deduction Game',
    shortTitle: 'BLACKOUT',
    domain: 'Team · Godot Game',
    teamLabel: 'Team Project · 8 Contributors',
    roleContribution:
      'Completed and hardened Member 2 gameplay backend systems, added PROJECT_STATUS.md change log, and updated companion documentation.',
    summary:
      'An 8-player 2D top-down multiplayer social deduction and meltdown survival game built in Godot with an 8-member team.',
    description:
      'Set in the compromised Asterion Research Facility, 7 loyal Crew Members cooperate to complete tasks, spot physical evidence, and survive a 5-minute facility meltdown while uncovering 1 hidden Impostor who can trigger facility-wide blackouts.',
    categories: ['Team', 'Other'],
    features: [
      'Four-phase match flow: Normal Operations, Blackout Window, Investigation & Voting, and Meltdown Climax.',
      'Pure social deduction driven by physical evidence, missing files, and damaged relays.',
      'Dedicated branch ownership across an 8-member engineering team.',
      'Built in Godot with GDScript, custom shaders, and supporting Python/HTML tools.',
    ],
    stack: ['Godot', 'GDScript', 'GDShader', 'Python', 'HTML'],
    githubUrl: 'https://github.com/ABUBAK3R-K/Blackout',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Final Year',
    degree: 'Bachelor of Engineering – Computer Science and Engineering (Data Science)',
    institution: 'Anjuman Institute of Technology, Bhatkal',
    boardOrUniversity: 'Visvesvaraya Technological University (VTU)',
    scoreLabel: 'CGPA',
    scoreValue: '8.5',
    current: true,
  },
  {
    period: 'Pre-University',
    degree: 'Pre-University Course – Science',
    institution: 'Siddhartha PU College, Bhatkal',
    boardOrUniversity: 'Karnataka PU Board',
    scoreLabel: 'Percentage',
    scoreValue: '93%',
  },
  {
    period: 'Secondary School',
    degree: 'SSLC – ICSE',
    institution: 'New Shams School, Bhatkal',
    boardOrUniversity: 'ICSE Board',
    scoreLabel: 'Percentage',
    scoreValue: '92%',
  },
];

export const LEADERSHIP_ROLE = {
  title: 'President – NOVA Student Forum',
  scope: 'CSE, AI/ML & Data Science',
  points: [
    'President of the NOVA student forum representing CSE, AI/ML and Data Science students.',
    'Responsible for student engagement, event coordination and technical activities.',
    'Organizing technical and non-technical events.',
    'Promoting collaboration and innovation among students.',
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Smart India Hackathon 2026',
    subtitle: 'Internal Selection Round',
    tag: 'Hackathon',
    description: 'Successfully cleared the internal selection round of Smart India Hackathon 2026.',
  },
  {
    title: 'College-Level Hackathon',
    subtitle: 'Participant & Builder',
    tag: 'Collaboration',
    description:
      'Participated in college-level hackathons and collaborative problem-solving activities.',
  },
  {
    title: 'Cisco Networking Academy',
    subtitle: 'Networking Basics Certification',
    tag: 'Certification',
    description: 'Completed the Networking Basics certification from Cisco Networking Academy.',
  },
];

export const OTHER_INTERESTS = [
  'College-level badminton player',
  'Technology',
  'Cinema',
  'Gaming',
  'Continuous learning',
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
