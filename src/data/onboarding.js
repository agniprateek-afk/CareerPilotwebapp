export const ONBOARDING_STEPS = [
  { id: 'academic', number: 1, title: 'Academic Profile', shortTitle: 'Academic', description: 'Tell us about your degree, branch, and college.' },
  { id: 'skills', number: 2, title: 'Current Skills', shortTitle: 'Skills', description: 'Select the languages, tools, and tech skills you already know.' },
  { id: 'interests', number: 3, title: 'Interests', shortTitle: 'Interests', description: 'Pick the technology domains you want to explore.' },
  { id: 'review', number: 4, title: 'Profile Review', shortTitle: 'Review', description: 'Review and edit your details before viewing career matches.' },
];

export const DEGREE_OPTIONS = [
  { value: 'B.Tech / B.E.', label: 'B.Tech / B.E.' },
  { value: 'B.Sc.', label: 'B.Sc. (CS / IT / Data)' },
  { value: 'BCA', label: 'BCA' },
  { value: 'M.Tech / M.S.', label: 'M.Tech / M.S.' },
  { value: 'MCA', label: 'MCA' },
  { value: 'Other Undergraduate', label: 'Other Undergraduate' },
];

export const YEAR_OPTIONS = [
  { value: '1st Year', label: '1st Year' },
  { value: '2nd Year', label: '2nd Year' },
  { value: '3rd Year', label: '3rd Year' },
  { value: '4th Year', label: '4th Year' },
  { value: 'Final Year / Graduating', label: 'Final Year / Graduating' },
];

export const SEMESTER_OPTIONS = [
  { value: 'Semester 1', label: 'Semester 1' },
  { value: 'Semester 2', label: 'Semester 2' },
  { value: 'Semester 3', label: 'Semester 3' },
  { value: 'Semester 4', label: 'Semester 4' },
  { value: 'Semester 5', label: 'Semester 5' },
  { value: 'Semester 6', label: 'Semester 6' },
  { value: 'Semester 7', label: 'Semester 7' },
  { value: 'Semester 8', label: 'Semester 8' },
];

export const PROGRAMMING_LANGUAGES = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C', 'Go', 'SQL', 'HTML/CSS', 'R', 'Kotlin', 'Swift',
];

export const TECHNICAL_SKILLS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management (DBMS)',
  'Operating Systems',
  'Computer Networks',
  'Machine Learning Basics',
  'REST APIs',
  'System Design Basics',
  'Cloud Fundamentals',
  'Cybersecurity Basics',
  'UI/UX Prototyping',
  'Testing & Debugging',
];

export const FRAMEWORKS_AND_TOOLS = [
  'React', 'Next.js', 'Node.js', 'Express', 'Django', 'FastAPI', 'Spring Boot',
  'PyTorch', 'TensorFlow', 'Pandas / NumPy', 'Git & GitHub', 'Docker', 'AWS', 'Figma', 'Linux', 'Flutter',
];

export const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const INTEREST_OPTIONS = [
  'Artificial Intelligence',
  'Web Development',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'App Development',
  'Software Engineering',
  'Other',
];

export const INITIAL_ONBOARDING_DATA = {
  academic: {
    fullName: '',
    degree: '',
    branch: '',
    currentYear: '',
    semester: '',
    college: '',
  },
  skills: {
    programmingLanguages: [],
    technicalSkills: [],
    frameworksAndTools: [],
    proficiencyLevels: {},
  },
  interests: {
    selectedInterests: [],
    otherInterest: '',
    interestList: [],
  },
};

export const MOCK_CAREER_CATALOG = [
  {
    id: 'ai-ml-engineer',
    title: 'AI / Machine Learning Engineer',
    category: 'Artificial Intelligence',
    description:
      'Build, train, and deploy machine learning models, LLM-powered features, and intelligent data pipelines for production applications.',
    matchingInterests: ['Artificial Intelligence', 'Data Science', 'Software Engineering'],
    relevantSkillPool: ['Python', 'Machine Learning Basics', 'PyTorch', 'TensorFlow', 'Pandas / NumPy', 'SQL', 'Data Structures & Algorithms', 'FastAPI'],
    acquireSkillPool: ['PyTorch', 'Model Evaluation & MLOps', 'Vector Databases', 'FastAPI Inference APIs', 'Feature Engineering', 'Docker'],
    typicalJobRoles: ['ML Engineer Intern', 'Junior AI Engineer', 'Applied Scientist Intern', 'LLM Application Developer'],
    salaryRange: '$95k – $165k (Entry–Mid)',
    demand: 'Very High',
    roadmapPreviewPhases: [
      'Python, Linear Algebra & Probability Foundations',
      'Supervised Learning & Model Evaluation Projects',
      'Deep Learning, Transformers & FastAPI Model Serving',
    ],
  },
  {
    id: 'fullstack-developer',
    title: 'Full Stack Web Developer',
    category: 'Web Development',
    description:
      'Architect responsive frontend interfaces and scalable backend APIs, owning features end-to-end from database schema to user experience.',
    matchingInterests: ['Web Development', 'Software Engineering', 'App Development'],
    relevantSkillPool: ['JavaScript', 'TypeScript', 'HTML/CSS', 'React', 'Next.js', 'Node.js', 'Express', 'REST APIs', 'SQL', 'Git & GitHub', 'FastAPI'],
    acquireSkillPool: ['TypeScript', 'PostgreSQL Schema Design', 'Authentication & Sessions', 'Automated Testing', 'Docker & CI/CD', 'System Design Basics'],
    typicalJobRoles: ['Software Engineer Intern', 'Full Stack Developer', 'Frontend Engineer', 'Product Engineer'],
    salaryRange: '$85k – $145k (Entry–Mid)',
    demand: 'High',
    roadmapPreviewPhases: [
      'Modern JavaScript, TypeScript & React Architecture',
      'Backend APIs, PostgreSQL & Auth Workflows',
      'Testing, Deployment & Portfolio Capstone',
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist & Analytics Engineer',
    category: 'Data Science',
    description:
      'Analyze complex datasets, design statistical experiments, and build predictive models that guide product and engineering decisions.',
    matchingInterests: ['Data Science', 'Artificial Intelligence'],
    relevantSkillPool: ['Python', 'R', 'SQL', 'Pandas / NumPy', 'Machine Learning Basics', 'Database Management (DBMS)'],
    acquireSkillPool: ['Statistical Hypothesis Testing', 'SQL Window Functions', 'Data Visualization & Storytelling', 'Scikit-Learn Pipelines', 'A/B Experimentation'],
    typicalJobRoles: ['Data Science Intern', 'Data Analyst', 'Product Analytics Intern', 'Junior Data Scientist'],
    salaryRange: '$85k – $150k (Entry–Mid)',
    demand: 'Very High',
    roadmapPreviewPhases: [
      'SQL Analytics & Python Data Wrangling',
      'Applied Statistics, A/B Testing & Visualization',
      'Predictive Modeling & End-to-End Case Studies',
    ],
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    category: 'Cloud Computing',
    description:
      'Automate build pipelines, containerize services, and manage reliable cloud infrastructure that helps engineering teams ship safely.',
    matchingInterests: ['Cloud Computing', 'Software Engineering', 'Cybersecurity'],
    relevantSkillPool: ['Linux', 'Docker', 'AWS', 'Cloud Fundamentals', 'Git & GitHub', 'Computer Networks', 'Operating Systems', 'Python', 'Go'],
    acquireSkillPool: ['Docker & Containers', 'CI/CD with GitHub Actions', 'AWS Core Services', 'Terraform (IaC)', 'Kubernetes Basics', 'Observability & Logs'],
    typicalJobRoles: ['Cloud Engineer Intern', 'DevOps Intern', 'Site Reliability Intern', 'Platform Engineer'],
    salaryRange: '$90k – $155k (Entry–Mid)',
    demand: 'High',
    roadmapPreviewPhases: [
      'Linux, Networking & Shell Automation',
      'Containers, Docker & CI/CD Pipelines',
      'Cloud Infrastructure & Monitoring Labs',
    ],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity & AppSec Analyst',
    category: 'Cybersecurity',
    description:
      'Protect web applications, networks, and cloud workloads by identifying vulnerabilities, hardening auth flows, and responding to threats.',
    matchingInterests: ['Cybersecurity', 'Cloud Computing', 'Web Development'],
    relevantSkillPool: ['Cybersecurity Basics', 'Computer Networks', 'Operating Systems', 'Linux', 'Python', 'REST APIs'],
    acquireSkillPool: ['OWASP Top 10 & AppSec', 'Network Packet Analysis', 'Linux Hardening', 'Threat Modeling', 'IAM & Cloud Security'],
    typicalJobRoles: ['Security Analyst Intern', 'AppSec Engineer Intern', 'SOC Analyst', 'Cloud Security Junior'],
    salaryRange: '$85k – $145k (Entry–Mid)',
    demand: 'High',
    roadmapPreviewPhases: [
      'Networking, Linux & Security Fundamentals',
      'Web Application Vulnerabilities & Defense Labs',
      'Cloud IAM, Logging & Threat Detection',
    ],
  },
  {
    id: 'mobile-app-developer',
    title: 'Mobile & Cross-Platform App Developer',
    category: 'App Development',
    description:
      'Design smooth, responsive iOS and Android experiences with clean state management, offline caching, and modern API integrations.',
    matchingInterests: ['App Development', 'Web Development', 'Software Engineering'],
    relevantSkillPool: ['JavaScript', 'TypeScript', 'React', 'Flutter', 'Kotlin', 'Swift', 'REST APIs', 'UI/UX Prototyping', 'Figma'],
    acquireSkillPool: ['React Native or Flutter', 'Mobile State & Offline Storage', 'Native Navigation & Animations', 'API Auth & Push Notifications', 'App Store Release Flow'],
    typicalJobRoles: ['Mobile Developer Intern', 'React Native Developer', 'Flutter Developer', 'iOS / Android Intern'],
    salaryRange: '$80k – $140k (Entry–Mid)',
    demand: 'Growing',
    roadmapPreviewPhases: [
      'Cross-Platform UI & Component Architecture',
      'State Management, Storage & REST Integration',
      'Performance Polish & Published Portfolio App',
    ],
  },
];

export const buildMockRecommendations = (onboardingData) => {
  const skillsBlock = onboardingData?.skills || {};
  const studentSkills = Array.from(
    new Set([
      ...(skillsBlock.programmingLanguages || []),
      ...(skillsBlock.technicalSkills || []),
      ...(skillsBlock.frameworksAndTools || []),
    ])
  );
  const studentInterests = onboardingData?.interests?.selectedInterests || [];
  const branch = onboardingData?.academic?.branch?.trim();

  return MOCK_CAREER_CATALOG.map((career) => {
    const existingSkills = career.relevantSkillPool.filter((skill) => studentSkills.includes(skill));
    const skillsToAcquire = career.acquireSkillPool.filter((skill) => !studentSkills.includes(skill));
    const matchedInterests = career.matchingInterests.filter((item) => studentInterests.includes(item));

    const score =
      65 +
      matchedInterests.length * 12 +
      Math.min(existingSkills.length, 4) * 3;

    const matchReasons = [];
    if (matchedInterests.length > 0) {
      matchReasons.push(`aligns with your interest in ${matchedInterests.join(' & ')}`);
    }
    if (existingSkills.length > 0) {
      matchReasons.push(`builds directly on your existing skills (${existingSkills.slice(0, 3).join(', ')})`);
    }

    const whyItMatches =
      matchReasons.length > 0
        ? `Mock preview match: This path ${matchReasons.join(' and ')}${branch ? ` alongside your ${branch} coursework` : ''}.`
        : `Mock preview match: Strong foundational track for students building a ${career.category.toLowerCase()} portfolio.`;

    return {
      ...career,
      matchScore: Math.min(score, 96),
      existingRelevantSkills: existingSkills.length > 0 ? existingSkills : ['Problem Solving & Core CS'],
      skillsToAcquire: skillsToAcquire.length > 0 ? skillsToAcquire : career.acquireSkillPool.slice(0, 4),
      whyItMatches,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
};
