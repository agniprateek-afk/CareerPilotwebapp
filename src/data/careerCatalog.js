export const PREDEFINED_CAREERS = [
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Web Development',
    shortDescription:
      'Build complete web applications end-to-end, connecting responsive user interfaces with scalable backend APIs and databases.',
    overview:
      'Full Stack Developers bridge frontend user experiences and backend server logic. They design database schemas, implement REST or GraphQL APIs, manage authentication, and build interactive React or Next.js interfaces deployed to modern cloud platforms.',
    whatProfessionalsDo: [
      'Architect responsive frontend components and manage client-side state',
      'Design relational database schemas and write backend REST/GraphQL endpoints',
      'Implement user authentication, authorization, and form validation',
      'Write automated unit and integration tests and maintain CI/CD pipelines',
      'Collaborate with designers and product teams to ship end-to-end features',
    ],
    requiredSkills: [
      'HTML, CSS & Responsive Design',
      'JavaScript & TypeScript',
      'Frontend Frameworks (React)',
      'Backend API Development',
      'Relational Databases & SQL',
      'Authentication & Web Security',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Git & GitHub', 'Docker'],
    potentialJobRoles: [
      'Full Stack Developer Intern',
      'Junior Full Stack Engineer',
      'Software Engineer (Web)',
      'Product Engineer',
    ],
    beginnerProjects: [
      {
        title: 'Student Task & Study Tracker',
        description: 'Build a CRUD web app with React, Express, and PostgreSQL to manage daily assignments and deadlines.',
        skills: ['React', 'REST APIs', 'PostgreSQL'],
      },
      {
        title: 'Campus Event & Club Portal',
        description: 'Create an event listing site with user sign-in, RSVP tracking, and category filters.',
        skills: ['TypeScript', 'Auth', 'SQL'],
      },
    ],
    matchingInterests: ['Web Development', 'Software Engineering', 'App Development'],
    relatedSkills: ['JavaScript', 'TypeScript', 'HTML/CSS', 'React', 'Next.js', 'Node.js', 'Express', 'REST APIs', 'SQL', 'Database Management (DBMS)', 'Git & GitHub'],
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'Web Development',
    shortDescription:
      'Craft fast, accessible, and responsive web interfaces using modern JavaScript, React, and component design systems.',
    overview:
      'Frontend Developers focus on everything users see and interact with in the browser. They translate UI designs into clean, accessible, high-performance components while managing state, API integration, and browser responsiveness across devices.',
    whatProfessionalsDo: [
      'Build reusable UI component libraries with semantic HTML and modern CSS',
      'Connect frontend views to backend APIs with clean loading and error states',
      'Optimize Core Web Vitals, bundle sizes, and rendering performance',
      'Ensure keyboard navigation, contrast, and screen-reader accessibility',
      'Test UI interactions across desktop and mobile viewports',
    ],
    requiredSkills: [
      'Semantic HTML5 & Accessibility',
      'Modern CSS (Flexbox, Grid, Tailwind)',
      'JavaScript ES6+ & DOM APIs',
      'TypeScript & Component Patterns',
      'State Management & Data Fetching',
      'Frontend Testing & Performance',
    ],
    technologies: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Vite', 'Playwright'],
    potentialJobRoles: [
      'Frontend Developer Intern',
      'Junior UI / Frontend Engineer',
      'React Developer',
      'Design Systems Engineer',
    ],
    beginnerProjects: [
      {
        title: 'Interactive Developer Portfolio',
        description: 'Design a responsive, accessible personal portfolio with dark/light theming and project filters.',
        skills: ['HTML/CSS', 'React', 'Accessibility'],
      },
      {
        title: 'GitHub Repository Explorer',
        description: 'Consume the public GitHub API with search debouncing, pagination, and skeleton loading states.',
        skills: ['TypeScript', 'React', 'REST APIs'],
      },
    ],
    matchingInterests: ['Web Development', 'App Development', 'Software Engineering'],
    relatedSkills: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Figma', 'UI/UX Prototyping', 'Git & GitHub'],
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    category: 'Software Engineering',
    shortDescription:
      'Design reliable server architectures, APIs, databases, and authentication systems that power web and mobile products.',
    overview:
      'Backend Developers engineer the server-side logic, data storage, security, and integrations behind modern applications. They ensure APIs remain fast, secure, well-tested, and resilient under real traffic.',
    whatProfessionalsDo: [
      'Build structured REST or GraphQL APIs using Node.js, Python, or Java',
      'Design normalized relational and NoSQL database schemas and optimize queries',
      'Implement secure authentication, rate limiting, and role-based access control',
      'Set up caching, background job queues, and structured application logging',
      'Containerize services with Docker and automate tests in CI pipelines',
    ],
    requiredSkills: [
      'Server-Side Programming (Python/Node/Java)',
      'REST API & Schema Design',
      'SQL, Indexing & Query Optimization',
      'Authentication & Security Basics',
      'Caching & Asynchronous Processing',
      'Testing & Containerization',
    ],
    technologies: ['Python', 'FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'Git & GitHub'],
    potentialJobRoles: [
      'Backend Developer Intern',
      'API / Platform Engineer',
      'Junior Software Engineer (Backend)',
      'Systems & Integrations Developer',
    ],
    beginnerProjects: [
      {
        title: 'URL Shortener & Analytics API',
        description: 'Build a FastAPI or Express service with PostgreSQL storage, custom short codes, and click counters.',
        skills: ['REST APIs', 'SQL', 'FastAPI'],
      },
      {
        title: 'Role-Based Notes & Auth Backend',
        description: 'Implement JWT/session authentication, password hashing, and automated API endpoint tests.',
        skills: ['Authentication', 'PostgreSQL', 'Testing'],
      },
    ],
    matchingInterests: ['Software Engineering', 'Web Development', 'Cloud Computing'],
    relatedSkills: ['Python', 'JavaScript', 'Java', 'Go', 'SQL', 'Node.js', 'Express', 'FastAPI', 'Django', 'Spring Boot', 'REST APIs', 'Database Management (DBMS)', 'Data Structures & Algorithms'],
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    category: 'Artificial Intelligence',
    shortDescription:
      'Train, evaluate, and deploy predictive machine learning and deep learning models into real-world software systems.',
    overview:
      'Machine Learning Engineers combine software engineering discipline with statistical modeling and deep learning. They build data preprocessing pipelines, train supervised and neural models, evaluate accuracy, and package models behind production APIs.',
    whatProfessionalsDo: [
      'Clean, transform, and engineer features from structured and unstructured data',
      'Train and tune regression, classification, and neural network models',
      'Run systematic model evaluations and prevent overfitting or data leakage',
      'Package trained models with FastAPI and Docker for reliable inference',
      'Collaborate with backend and data teams to monitor model performance',
    ],
    requiredSkills: [
      'Python & Object-Oriented Programming',
      'Linear Algebra, Probability & Calculus',
      'Data Manipulation & Visualization',
      'Supervised & Unsupervised ML Algorithms',
      'Neural Networks & Deep Learning',
      'Model Serving & Git Workflows',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'PyTorch', 'TensorFlow', 'FastAPI', 'Git & GitHub'],
    potentialJobRoles: [
      'Machine Learning Intern',
      'Junior ML Engineer',
      'Applied ML Developer',
      'Computer Vision / NLP Intern',
    ],
    beginnerProjects: [
      {
        title: 'Student Exam & Dropout Risk Predictor',
        description: 'Train a Scikit-Learn classification pipeline with cross-validation and feature importance charts.',
        skills: ['Python', 'Pandas / NumPy', 'Scikit-Learn'],
      },
      {
        title: 'Image Classifier API with PyTorch & FastAPI',
        description: 'Fine-tune a CNN on an image dataset and expose predictions through a FastAPI endpoint.',
        skills: ['PyTorch', 'FastAPI', 'Python'],
      },
    ],
    matchingInterests: ['Artificial Intelligence', 'Data Science', 'Software Engineering'],
    relatedSkills: ['Python', 'Data Structures & Algorithms', 'Machine Learning Basics', 'PyTorch', 'TensorFlow', 'Pandas / NumPy', 'FastAPI', 'SQL'],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data Science',
    shortDescription:
      'Turn raw datasets into actionable insights through statistical analysis, SQL, experimentation, and predictive modeling.',
    overview:
      'Data Scientists investigate complex business and product questions using statistics, exploratory analysis, SQL, and machine learning. They design experiments, build forecasting or segmentation models, and communicate clear recommendations to stakeholders.',
    whatProfessionalsDo: [
      'Query large relational datasets using advanced SQL and Python notebooks',
      'Clean messy data and run exploratory data analysis (EDA) with clear charts',
      'Design and analyze A/B tests and statistical hypothesis checks',
      'Build interpretable predictive models for churn, forecasting, or clustering',
      'Present data-backed findings and dashboards to technical and non-technical teams',
    ],
    requiredSkills: [
      'SQL Querying & Aggregations',
      'Python or R for Data Analysis',
      'Probability & Hypothesis Testing',
      'Data Cleaning & Visualization',
      'Applied Machine Learning',
      'Data Storytelling & Communication',
    ],
    technologies: ['Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-Learn', 'Jupyter', 'Tableau / Power BI'],
    potentialJobRoles: [
      'Data Science Intern',
      'Junior Data Analyst',
      'Product Data Scientist',
      'Business Intelligence Analyst',
    ],
    beginnerProjects: [
      {
        title: 'E-Commerce Cohort & Retention Analysis',
        description: 'Use SQL and Pandas to uncover repeat-purchase trends and visualize monthly retention cohorts.',
        skills: ['SQL', 'Pandas / NumPy', 'Matplotlib'],
      },
      {
        title: 'Housing Price & Market Trend Explorer',
        description: 'Perform EDA, handle missing values, and compare regression models with clear visual findings.',
        skills: ['Python', 'Statistics', 'Scikit-Learn'],
      },
    ],
    matchingInterests: ['Data Science', 'Artificial Intelligence'],
    relatedSkills: ['Python', 'R', 'SQL', 'Pandas / NumPy', 'Machine Learning Basics', 'Database Management (DBMS)'],
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    category: 'Artificial Intelligence',
    shortDescription:
      'Build intelligent applications powered by large language models, retrieval-augmented generation (RAG), and AI agents.',
    overview:
      'AI Engineers specialize in integrating foundation models, embeddings, vector search, and structured tool-calling into production software. Rather than training every model from scratch, they design reliable prompts, evaluation harnesses, RAG pipelines, and fast AI backends.',
    whatProfessionalsDo: [
      'Design and orchestrate LLM workflows, prompt templates, and structured outputs',
      'Build Retrieval-Augmented Generation (RAG) pipelines using embeddings and vector databases',
      'Create automated evaluation suites to measure accuracy, latency, and hallucinations',
      'Develop streaming AI backends and agent tools with Python/FastAPI or TypeScript',
      'Manage API rate limits, caching, safety guardrails, and token costs',
    ],
    requiredSkills: [
      'Python & Asynchronous APIs',
      'Prompt Engineering & Structured Outputs',
      'Embeddings & Vector Search (RAG)',
      'LLM Evaluation & Guardrails',
      'Backend Integration (FastAPI / Node)',
      'Deployment & Observability',
    ],
    technologies: ['Python', 'FastAPI', 'TypeScript', 'React', 'Vector DBs', 'Docker', 'Git & GitHub', 'OpenAI / Gemini SDKs'],
    potentialJobRoles: [
      'AI Engineer Intern',
      'Junior Applied AI Engineer',
      'LLM Application Developer',
      'Conversational AI Engineer',
    ],
    beginnerProjects: [
      {
        title: 'Course Notes Q&A Assistant (RAG)',
        description: 'Chunk PDFs/notes into embeddings, retrieve relevant snippets, and cite sources in answers.',
        skills: ['Python', 'FastAPI', 'Vector Search'],
      },
      {
        title: 'Resume & Job Description Analyzer',
        description: 'Build an app that extracts skill gaps into structured JSON and generates actionable feedback.',
        skills: ['TypeScript', 'REST APIs', 'Prompt Design'],
      },
    ],
    matchingInterests: ['Artificial Intelligence', 'Web Development', 'Software Engineering'],
    relatedSkills: ['Python', 'TypeScript', 'JavaScript', 'FastAPI', 'React', 'REST APIs', 'Machine Learning Basics', 'Docker'],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Cybersecurity',
    shortDescription:
      'Safeguard networks, web apps, and cloud environments by detecting vulnerabilities, hardening systems, and analyzing threats.',
    overview:
      'Cybersecurity Analysts protect an organization’s applications, endpoints, and infrastructure against attacks. They monitor security logs, assess web and network vulnerabilities, verify access controls, and guide developers on secure coding practices.',
    whatProfessionalsDo: [
      'Monitor network traffic and system logs to detect suspicious activity',
      'Test web applications and APIs against OWASP Top 10 vulnerabilities',
      'Harden Linux servers, IAM permissions, and TLS/encryption configurations',
      'Document security incidents, triage alerts, and recommend remediation steps',
      'Automate repetitive security checks using Python and shell scripts',
    ],
    requiredSkills: [
      'Computer Networks (TCP/IP, DNS, HTTP)',
      'Linux & Operating System Internals',
      'Web Application Security (OWASP Top 10)',
      'Cryptography & Authentication Fundamentals',
      'Log Analysis & Incident Triage',
      'Python & Bash Scripting',
    ],
    technologies: ['Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'Python', 'OWASP ZAP', 'Git & GitHub', 'AWS IAM'],
    potentialJobRoles: [
      'Cybersecurity Analyst Intern',
      'Junior SOC Analyst',
      'Application Security Intern',
      'Vulnerability Assessment Analyst',
    ],
    beginnerProjects: [
      {
        title: 'Log Anomaly & Failed Login Detector',
        description: 'Write a Python script that parses SSH/auth logs and flags brute-force patterns with summary alerts.',
        skills: ['Python', 'Linux', 'Log Analysis'],
      },
      {
        title: 'Vulnerable Web App Hardening Lab',
        description: 'Audit a demo web app for XSS, SQLi, and broken auth, then patch and verify each fix.',
        skills: ['OWASP Top 10', 'REST APIs', 'Web Security'],
      },
    ],
    matchingInterests: ['Cybersecurity', 'Cloud Computing', 'Software Engineering'],
    relatedSkills: ['Cybersecurity Basics', 'Computer Networks', 'Operating Systems', 'Linux', 'Python', 'REST APIs', 'Cloud Fundamentals'],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Cloud Computing',
    shortDescription:
      'Architect, automate, and scale cloud infrastructure using containers, CI/CD pipelines, and Infrastructure as Code.',
    overview:
      'Cloud Engineers design and maintain the cloud platforms where modern software runs. They configure virtual networks, deploy containerized services, write Terraform templates, automate CI/CD releases, and monitor reliability and cloud costs.',
    whatProfessionalsDo: [
      'Provision compute, storage, VPC networking, and IAM policies on AWS, GCP, or Azure',
      'Containerize applications with Docker and deploy services to managed orchestrators',
      'Define repeatable cloud infrastructure using Terraform (Infrastructure as Code)',
      'Build automated CI/CD workflows using GitHub Actions',
      'Configure metrics, alerts, and cost-optimization controls for production workloads',
    ],
    requiredSkills: [
      'Linux & Command-Line Administration',
      'Networking, DNS & Cloud VPCs',
      'Cloud Core Services (AWS / GCP / Azure)',
      'Containers (Docker & Kubernetes Basics)',
      'Infrastructure as Code (Terraform)',
      'CI/CD & Cloud Monitoring',
    ],
    technologies: ['AWS', 'Linux', 'Docker', 'Terraform', 'GitHub Actions', 'Kubernetes', 'Nginx', 'Python / Bash'],
    potentialJobRoles: [
      'Cloud Engineer Intern',
      'Junior DevOps / Cloud Engineer',
      'Site Reliability Engineering (SRE) Intern',
      'Platform Operations Associate',
    ],
    beginnerProjects: [
      {
        title: 'Containerized App with CI/CD Pipeline',
        description: 'Dockerize a web API, run automated tests in GitHub Actions, and publish the container image.',
        skills: ['Docker', 'GitHub Actions', 'Linux'],
      },
      {
        title: 'Terraform Static Site & Cloud Storage Stack',
        description: 'Provision cloud object storage, CDN routing, and IAM policies declaratively with Terraform.',
        skills: ['AWS', 'Terraform', 'Networking'],
      },
    ],
    matchingInterests: ['Cloud Computing', 'Software Engineering', 'Cybersecurity'],
    relatedSkills: ['AWS', 'Docker', 'Linux', 'Cloud Fundamentals', 'Computer Networks', 'Operating Systems', 'Git & GitHub', 'Python', 'Go'],
  },
];

const OTHER_INTEREST_KEYWORDS = {
  'full-stack-developer': ['full stack', 'fullstack', 'web', 'mern', 'software'],
  'frontend-developer': ['frontend', 'front-end', 'ui', 'ux', 'react', 'css', 'design'],
  'backend-developer': ['backend', 'back-end', 'api', 'server', 'database', 'microservices'],
  'machine-learning-engineer': ['machine learning', 'ml', 'deep learning', 'computer vision', 'pytorch', 'tensorflow'],
  'data-scientist': ['data science', 'data scientist', 'data analysis', 'analytics', 'statistics', 'bi'],
  'ai-engineer': ['ai', 'llm', 'generative', 'rag', 'agent', 'nlp', 'chatbot'],
  'cybersecurity-analyst': ['cyber', 'security', 'infosec', 'soc', 'pentest', 'ethical hacking', 'network'],
  'cloud-engineer': ['cloud', 'aws', 'azure', 'gcp', 'devops', 'sre', 'kubernetes', 'docker', 'terraform'],
};

export const getStudentSkillsList = (onboardingData) => {
  const skillsBlock = onboardingData?.skills || {};
  return Array.from(
    new Set([
      ...(skillsBlock.programmingLanguages || []),
      ...(skillsBlock.technicalSkills || []),
      ...(skillsBlock.frameworksAndTools || []),
    ])
  );
};

export const getPredefinedCareerById = (careerId) =>
  PREDEFINED_CAREERS.find((career) => career.id === careerId) || null;

export const rankCareersForStudent = (onboardingData) => {
  const selectedInterests = onboardingData?.interests?.selectedInterests || [];
  const otherInterest = onboardingData?.interests?.otherInterest?.trim() || '';
  const otherLower = otherInterest.toLowerCase();
  const studentSkills = getStudentSkillsList(onboardingData);
  const branch = onboardingData?.academic?.branch?.trim() || '';

  return PREDEFINED_CAREERS.map((career, index) => {
    const matchedInterests = career.matchingInterests.filter((interest) =>
      selectedInterests.includes(interest)
    );
    const matchesOtherKeyword =
      selectedInterests.includes('Other') &&
      otherLower.length > 0 &&
      (OTHER_INTEREST_KEYWORDS[career.id] || []).some((kw) => otherLower.includes(kw));

    const primaryInterestHit = selectedInterests.includes(career.category);
    const matchedSkills = career.relatedSkills.filter((skill) =>
      studentSkills.includes(skill)
    );

    const priorityScore =
      (primaryInterestHit ? 40 : 0) +
      matchedInterests.length * 25 +
      (matchesOtherKeyword ? 20 : 0) +
      matchedSkills.length * 4 -
      index * 0.1;

    let matchReason;
    if (matchedInterests.length > 0 && matchedSkills.length > 0) {
      matchReason = `Matches your interest in ${matchedInterests.join(' & ')} and aligns with your ${matchedSkills.slice(0, 3).join(', ')} skills.`;
    } else if (matchedInterests.length > 0) {
      matchReason = `Directly aligns with your selected interest in ${matchedInterests.join(' & ')}${branch ? ` and complements your ${branch} studies` : ''}.`;
    } else if (matchesOtherKeyword) {
      matchReason = `Aligns with your stated interest in "${otherInterest}"${matchedSkills.length > 0 ? ` and builds on your ${matchedSkills.slice(0, 3).join(', ')} skills` : ''}.`;
    } else if (matchedSkills.length > 0) {
      matchReason = `Builds on your existing skills (${matchedSkills.slice(0, 3).join(', ')}) as an adjacent technical path.`;
    } else {
      matchReason = `Core technology track${otherInterest ? ` relevant alongside ${otherInterest}` : ''} if you want to broaden beyond your primary interests.`;
    }

    return {
      ...career,
      priorityScore,
      isDirectInterestMatch: matchedInterests.length > 0 || matchesOtherKeyword,
      matchedInterests,
      matchedSkills,
      matchReason,
    };
  }).sort((a, b) => b.priorityScore - a.priorityScore);
};
