/**
 * Predefined structured roadmaps for all 8 CareerPilot paths.
 *
 * Common schema designed for direct compatibility with future Gemini API generation:
 * {
 *   careerId: string,
 *   title: string,
 *   summary: string,
 *   estimatedDuration: string,
 *   phases: Array<{
 *     id: string,
 *     order: number,
 *     title: string,
 *     description: string,
 *     estimatedDuration: string,
 *     topics: Array<{ id: string, title: string }>,
 *     technologies: string[],
 *     tasks: Array<{ id: string, title: string, type: 'assignment' | 'checklist' }>,
 *     projects: Array<{ id: string, title: string, level: 'mini' | 'major', description: string }>,
 *     milestone: string,
 *     resources: Array<{ title: string, url: string }>
 *   }>
 * }
 */
export const PREDEFINED_ROADMAPS = {
  'machine-learning-engineer': {
    careerId: 'machine-learning-engineer',
    title: 'Machine Learning Engineer Roadmap',
    summary:
      'Build strong foundations in Python, mathematics, data analysis, classical ML, deep learning, and end-to-end model deployment.',
    estimatedDuration: '24–30 weeks',
    phases: [
      {
        id: 'ml-phase-1',
        order: 1,
        title: 'Phase 1: Python Programming',
        description: 'Master clean Python programming, object-oriented design, data structures, and numerical arrays.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'ml-p1-t1', title: 'Python fundamentals' },
          { id: 'ml-p1-t2', title: 'Functions and OOP' },
          { id: 'ml-p1-t3', title: 'Data structures' },
          { id: 'ml-p1-t4', title: 'NumPy basics' },
        ],
        technologies: ['Python 3', 'NumPy', 'VS Code', 'Jupyter Notebook'],
        tasks: [
          { id: 'ml-p1-task-1', title: 'Implement list, dict, and set utilities without built-in shortcuts', type: 'assignment' },
          { id: 'ml-p1-task-2', title: 'Write a modular OOP class hierarchy for dataset preprocessing', type: 'assignment' },
          { id: 'ml-p1-task-3', title: 'Complete vectorized matrix operations and broadcasting drills in NumPy', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p1-proj-1',
            title: 'CLI CSV Data Profiler',
            level: 'mini',
            description: 'Build a Python CLI tool using OOP and NumPy to compute summary stats and detect missing values.',
          },
        ],
        milestone: 'Write clean, vectorized Python scripts and manipulate multi-dimensional NumPy arrays confidently.',
        resources: [
          { title: 'Official Python Tutorial', url: 'https://docs.python.org/3/tutorial/' },
          { title: 'NumPy Quickstart Guide', url: 'https://numpy.org/doc/stable/user/quickstart.html' },
        ],
      },
      {
        id: 'ml-phase-2',
        order: 2,
        title: 'Phase 2: Mathematics and Statistics',
        description: 'Understand the linear algebra, probability, statistics, and calculus behind how ML algorithms learn.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ml-p2-t1', title: 'Linear algebra' },
          { id: 'ml-p2-t2', title: 'Probability' },
          { id: 'ml-p2-t3', title: 'Statistics' },
          { id: 'ml-p2-t4', title: 'Calculus fundamentals' },
        ],
        technologies: ['NumPy', 'SciPy', 'Matplotlib'],
        tasks: [
          { id: 'ml-p2-task-1', title: 'Compute dot products, eigenvalues, and matrix projections in Python', type: 'assignment' },
          { id: 'ml-p2-task-2', title: 'Simulate probability distributions and Bayes rule with NumPy', type: 'assignment' },
          { id: 'ml-p2-task-3', title: 'Implement gradient descent for a 2-variable loss function from scratch', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p2-proj-1',
            title: 'Gradient Descent Visualizer',
            level: 'mini',
            description: 'Plot cost convergence across learning rates for linear regression using only NumPy and Matplotlib.',
          },
        ],
        milestone: 'Explain gradients, variance, Bayes theorem, and matrix multiplication intuitively and in code.',
        resources: [
          { title: 'Khan Academy Linear Algebra', url: 'https://www.khanacademy.org/math/linear-algebra' },
          { title: '3Blue1Brown Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
        ],
      },
      {
        id: 'ml-phase-3',
        order: 3,
        title: 'Phase 3: Data Analysis',
        description: 'Learn real-world data wrangling, cleaning, exploratory analysis, and visualization.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'ml-p3-t1', title: 'NumPy' },
          { id: 'ml-p3-t2', title: 'Pandas' },
          { id: 'ml-p3-t3', title: 'Matplotlib' },
          { id: 'ml-p3-t4', title: 'Data cleaning and visualization' },
        ],
        technologies: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
        tasks: [
          { id: 'ml-p3-task-1', title: 'Clean a raw CSV with missing values, duplicates, and mixed date formats', type: 'assignment' },
          { id: 'ml-p3-task-2', title: 'Build groupby aggregations and pivot summaries in Pandas', type: 'assignment' },
          { id: 'ml-p3-task-3', title: 'Create correlation heatmaps and distribution charts in Matplotlib', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p3-proj-1',
            title: 'Student Placement Dataset EDA Notebook',
            level: 'mini',
            description: 'Produce an insight-driven exploratory notebook identifying factors correlated with placement outcomes.',
          },
        ],
        milestone: 'Transform messy tabular datasets into clean, visualization-backed analytical notebooks.',
        resources: [
          { title: 'Pandas Getting Started Tutorials', url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html' },
          { title: 'Matplotlib Tutorials', url: 'https://matplotlib.org/stable/tutorials/index.html' },
        ],
      },
      {
        id: 'ml-phase-4',
        order: 4,
        title: 'Phase 4: Machine Learning',
        description: 'Master classical supervised and unsupervised algorithms, feature engineering, and model validation.',
        estimatedDuration: '5–6 weeks',
        topics: [
          { id: 'ml-p4-t1', title: 'Supervised learning' },
          { id: 'ml-p4-t2', title: 'Unsupervised learning' },
          { id: 'ml-p4-t3', title: 'Regression and classification' },
          { id: 'ml-p4-t4', title: 'Model evaluation' },
          { id: 'ml-p4-t5', title: 'Scikit-learn' },
        ],
        technologies: ['Scikit-learn', 'XGBoost', 'Pandas', 'Joblib'],
        tasks: [
          { id: 'ml-p4-task-1', title: 'Build Scikit-learn ColumnTransformer + Pipeline without data leakage', type: 'assignment' },
          { id: 'ml-p4-task-2', title: 'Compare Logistic Regression, Random Forest, and Gradient Boosting with k-fold CV', type: 'assignment' },
          { id: 'ml-p4-task-3', title: 'Run K-Means clustering and PCA dimensionality reduction on customer data', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p4-proj-1',
            title: 'Customer Churn Prediction System',
            level: 'major',
            description: 'Train, tune (ROC-AUC / F1), and export a Scikit-learn classification pipeline on imbalanced churn data.',
          },
        ],
        milestone: 'Build leakage-free Scikit-learn pipelines and select models using cross-validated metrics.',
        resources: [
          { title: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
          { title: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
        ],
      },
      {
        id: 'ml-phase-5',
        order: 5,
        title: 'Phase 5: Deep Learning',
        description: 'Build neural networks, convolutional vision models, and transformer fundamentals.',
        estimatedDuration: '5–6 weeks',
        topics: [
          { id: 'ml-p5-t1', title: 'Neural networks' },
          { id: 'ml-p5-t2', title: 'TensorFlow or PyTorch' },
          { id: 'ml-p5-t3', title: 'CNN fundamentals' },
          { id: 'ml-p5-t4', title: 'Transformer fundamentals' },
        ],
        technologies: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers'],
        tasks: [
          { id: 'ml-p5-task-1', title: 'Write a PyTorch training loop with Dataset, DataLoader, loss, and backprop', type: 'assignment' },
          { id: 'ml-p5-task-2', title: 'Apply transfer learning with a pretrained ResNet model on custom images', type: 'assignment' },
          { id: 'ml-p5-task-3', title: 'Fine-tune a pretrained Transformer text classifier using Hugging Face', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p5-proj-1',
            title: 'Plant Disease Image Classifier',
            level: 'major',
            description: 'Train and evaluate a CNN classifier with data augmentation and confusion matrix diagnostics.',
          },
        ],
        milestone: 'Train custom PyTorch/TensorFlow models and understand CNN and self-attention architectures.',
        resources: [
          { title: 'PyTorch Learn the Basics', url: 'https://pytorch.org/tutorials/beginner/basics/intro.html' },
          { title: 'Hugging Face NLP Course', url: 'https://huggingface.co/learn/nlp-course/chapter1/1' },
        ],
      },
      {
        id: 'ml-phase-6',
        order: 6,
        title: 'Phase 6: Deployment and Projects',
        description: 'Serve ML models as APIs, version code properly, and ship complete end-to-end ML applications.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ml-p6-t1', title: 'FastAPI' },
          { id: 'ml-p6-t2', title: 'Model deployment' },
          { id: 'ml-p6-t3', title: 'Git and GitHub' },
          { id: 'ml-p6-t4', title: 'End-to-end ML projects' },
        ],
        technologies: ['FastAPI', 'Pydantic', 'Docker', 'Git & GitHub'],
        tasks: [
          { id: 'ml-p6-task-1', title: 'Wrap a trained model in a FastAPI /predict endpoint with Pydantic validation', type: 'assignment' },
          { id: 'ml-p6-task-2', title: 'Containerize the inference API with a clean Dockerfile and healthcheck', type: 'assignment' },
          { id: 'ml-p6-task-3', title: 'Publish project documentation, evaluation metrics, and reproducible setup on GitHub', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ml-p6-proj-1',
            title: 'End-to-End Loan Default Predictor Web Service',
            level: 'major',
            description: 'Full pipeline from data preprocessing and model training to a FastAPI backend and live web demo.',
          },
        ],
        milestone: 'Ship a documented, containerized ML service ready for technical interviews and portfolio reviews.',
        resources: [
          { title: 'FastAPI Official Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
          { title: 'Docker Getting Started', url: 'https://docs.docker.com/get-started/' },
        ],
      },
    ],
  },

  'full-stack-developer': {
    careerId: 'full-stack-developer',
    title: 'Full Stack Developer Roadmap',
    summary:
      'Go from web fundamentals and React interfaces to relational databases, secure APIs, testing, and production cloud deployment.',
    estimatedDuration: '20–26 weeks',
    phases: [
      {
        id: 'fs-phase-1',
        order: 1,
        title: 'Phase 1: Web Foundations & Modern JavaScript',
        description: 'Build solid semantic HTML, responsive CSS layouts, and asynchronous JavaScript fluency.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'fs-p1-t1', title: 'Semantic HTML5 & Accessibility' },
          { id: 'fs-p1-t2', title: 'CSS Flexbox, Grid & Responsive Design' },
          { id: 'fs-p1-t3', title: 'JavaScript ES6+, Closures & Async/Await' },
          { id: 'fs-p1-t4', title: 'Git & GitHub branching workflows' },
        ],
        technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript ES6+', 'Git'],
        tasks: [
          { id: 'fs-p1-task-1', title: 'Build a responsive 3-section landing page using CSS Grid and Flexbox', type: 'assignment' },
          { id: 'fs-p1-task-2', title: 'Practice fetch, promises, and error handling with a public REST API', type: 'assignment' },
          { id: 'fs-p1-task-3', title: 'Push clean feature-branch commits and pull requests on GitHub', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fs-p1-proj-1',
            title: 'Interactive Weather & Travel Planner',
            level: 'mini',
            description: 'Responsive web app fetching live forecast data with saved favorite cities in localStorage.',
          },
        ],
        milestone: 'Build mobile-first static & API-connected web pages with clean version control.',
        resources: [
          { title: 'MDN Web Docs: Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
          { title: 'JavaScript.info Modern Tutorial', url: 'https://javascript.info/' },
        ],
      },
      {
        id: 'fs-phase-2',
        order: 2,
        title: 'Phase 2: Frontend Architecture with React & TypeScript',
        description: 'Master component composition, React hooks, client-side routing, and type-safe UI code.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'fs-p2-t1', title: 'React components, props, and state' },
          { id: 'fs-p2-t2', title: 'Hooks (useState, useEffect, custom hooks)' },
          { id: 'fs-p2-t3', title: 'React Router & protected layouts' },
          { id: 'fs-p2-t4', title: 'TypeScript interfaces & form validation' },
        ],
        technologies: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'Vite'],
        tasks: [
          { id: 'fs-p2-task-1', title: 'Build reusable form input, modal, and filter components in React', type: 'assignment' },
          { id: 'fs-p2-task-2', title: 'Convert a multi-page React app to strict TypeScript types', type: 'assignment' },
          { id: 'fs-p2-task-3', title: 'Handle loading, empty, and error UI states cleanly on API fetches', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fs-p2-proj-1',
            title: 'Kanban Study Board',
            level: 'mini',
            description: 'Multi-column task board with filtering, priority tags, and persistent local state.',
          },
        ],
        milestone: 'Architect modular, type-safe React applications with client-side routing.',
        resources: [
          { title: 'React Official Documentation', url: 'https://react.dev/learn' },
          { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
        ],
      },
      {
        id: 'fs-phase-3',
        order: 3,
        title: 'Phase 3: Backend APIs & Relational Databases',
        description: 'Build structured server endpoints and model relational data in PostgreSQL.',
        estimatedDuration: '5–6 weeks',
        topics: [
          { id: 'fs-p3-t1', title: 'Node.js & Express (or FastAPI) REST APIs' },
          { id: 'fs-p3-t2', title: 'Request validation & error middleware' },
          { id: 'fs-p3-t3', title: 'PostgreSQL schema design, joins & indexes' },
          { id: 'fs-p3-t4', title: 'ORM workflows (Prisma / SQLAlchemy)' },
        ],
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Postman'],
        tasks: [
          { id: 'fs-p3-task-1', title: 'Design a normalized 3-table schema (users, projects, tasks) with foreign keys', type: 'assignment' },
          { id: 'fs-p3-task-2', title: 'Implement CRUD endpoints with Zod/Pydantic payload validation', type: 'assignment' },
          { id: 'fs-p3-task-3', title: 'Write pagination, sorting, and parameterized SQL queries', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fs-p3-proj-1',
            title: 'Campus Event & Registration API',
            level: 'mini',
            description: 'REST API backed by PostgreSQL supporting event creation, capacity limits, and registrations.',
          },
        ],
        milestone: 'Create well-structured, validated REST APIs connected to a relational database.',
        resources: [
          { title: 'Express.js Guide', url: 'https://expressjs.com/en/guide/routing.html' },
          { title: 'PostgreSQL Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
        ],
      },
      {
        id: 'fs-phase-4',
        order: 4,
        title: 'Phase 4: Authentication, Security & Full-Stack Integration',
        description: 'Connect frontend and backend securely with sessions/JWT, role checks, and file/media flows.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'fs-p4-t1', title: 'Password hashing (bcrypt/Argon2) & JWT/Cookie sessions' },
          { id: 'fs-p4-t2', title: 'Role-based authorization & CORS configuration' },
          { id: 'fs-p4-t3', title: 'Connecting React frontend to backend APIs' },
          { id: 'fs-p4-t4', title: 'OWASP web security basics (XSS, CSRF, SQLi)' },
        ],
        technologies: ['JWT / HTTP-Only Cookies', 'bcrypt', 'CORS', 'React Query'],
        tasks: [
          { id: 'fs-p4-task-1', title: 'Implement signup, login, logout, and protected route middleware', type: 'assignment' },
          { id: 'fs-p4-task-2', title: 'Configure environment variables cleanly without committing secrets', type: 'checklist' },
          { id: 'fs-p4-task-3', title: 'Audit endpoints for SQL injection and unauthorized resource access', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fs-p4-proj-1',
            title: 'Student Internship Tracker (Full Stack)',
            level: 'major',
            description: 'Authenticated React + Express + PostgreSQL app to track internship applications, statuses, and notes.',
          },
        ],
        milestone: 'Ship an end-to-end authenticated web application with secure database persistence.',
        resources: [
          { title: 'OWASP Top 10 Web Security', url: 'https://owasp.org/www-project-top-ten/' },
          { title: 'MDN HTTP Cookies & Auth', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies' },
        ],
      },
      {
        id: 'fs-phase-5',
        order: 5,
        title: 'Phase 5: Testing, Docker & Production Deployment',
        description: 'Automate tests, containerize full-stack services, and deploy to production with CI/CD.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'fs-p5-t1', title: 'Unit & End-to-End testing (Vitest & Playwright)' },
          { id: 'fs-p5-t2', title: 'Docker & Docker Compose for local/prod parity' },
          { id: 'fs-p5-t3', title: 'CI/CD pipelines with GitHub Actions' },
          { id: 'fs-p5-t4', title: 'Production hosting & environment management' },
        ],
        technologies: ['Vitest', 'Playwright', 'Docker', 'GitHub Actions', 'Netlify / Render'],
        tasks: [
          { id: 'fs-p5-task-1', title: 'Write integration tests for core auth and CRUD API routes', type: 'assignment' },
          { id: 'fs-p5-task-2', title: 'Create a Docker Compose setup running frontend, backend, and Postgres together', type: 'assignment' },
          { id: 'fs-p5-task-3', title: 'Set up a GitHub Actions workflow that runs lint, tests, and build on every PR', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fs-p5-proj-1',
            title: 'Peer Code Review & Mentorship Platform',
            level: 'major',
            description: 'Deployed full-stack capstone with automated tests, CI checks, and clean README architecture docs.',
          },
        ],
        milestone: 'Deploy a tested, CI-verified full-stack capstone ready for internship and placement interviews.',
        resources: [
          { title: 'Playwright Testing Docs', url: 'https://playwright.dev/docs/intro' },
          { title: 'GitHub Actions Quickstart', url: 'https://docs.github.com/en/actions/quickstart' },
        ],
      },
    ],
  },

  'frontend-developer': {
    careerId: 'frontend-developer',
    title: 'Frontend Developer Roadmap',
    summary:
      'Specialize in modern HTML/CSS, TypeScript, React architecture, state management, accessibility, and web performance.',
    estimatedDuration: '16–22 weeks',
    phases: [
      {
        id: 'fe-phase-1',
        order: 1,
        title: 'Phase 1: Semantic HTML, Modern CSS & Accessibility',
        description: 'Master layout systems, responsive typography, CSS architecture, and WCAG accessibility basics.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'fe-p1-t1', title: 'Semantic HTML5 landmarks & forms' },
          { id: 'fe-p1-t2', title: 'CSS Flexbox, Grid, and Custom Properties' },
          { id: 'fe-p1-t3', title: 'Responsive breakpoints & fluid spacing' },
          { id: 'fe-p1-t4', title: 'Keyboard navigation, focus states & ARIA' },
        ],
        technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'Figma'],
        tasks: [
          { id: 'fe-p1-task-1', title: 'Recreate a SaaS pricing page using CSS Grid with zero horizontal overflow on mobile', type: 'assignment' },
          { id: 'fe-p1-task-2', title: 'Audit a form page for keyboard-only navigation and ARIA error announcements', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fe-p1-proj-1',
            title: 'Accessible Multi-Theme Design Showcase',
            level: 'mini',
            description: 'Build a responsive landing page supporting CSS variable light/dark themes and keyboard focus rings.',
          },
        ],
        milestone: 'Build pixel-accurate, responsive, and accessible layouts without relying on brittle CSS hacks.',
        resources: [
          { title: 'web.dev Learn CSS', url: 'https://web.dev/learn/css' },
          { title: 'WAI-ARIA Authoring Practices', url: 'https://www.w3.org/WAI/ARIA/apg/' },
        ],
      },
      {
        id: 'fe-phase-2',
        order: 2,
        title: 'Phase 2: JavaScript Deep Dive & TypeScript',
        description: 'Understand browser execution, async data flows, DOM events, and strict TypeScript typing.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'fe-p2-t1', title: 'Event loop, closures, and ES modules' },
          { id: 'fe-p2-t2', title: 'Fetch API, AbortController & async error handling' },
          { id: 'fe-p2-t3', title: 'TypeScript types, generics, and narrowing' },
          { id: 'fe-p2-t4', title: 'Browser storage & URLSearchParams state' },
        ],
        technologies: ['JavaScript ES6+', 'TypeScript', 'Vite'],
        tasks: [
          { id: 'fe-p2-task-1', title: 'Implement debounced search and AbortController cancellation for rapid typing', type: 'assignment' },
          { id: 'fe-p2-task-2', title: 'Type API response schemas and generic table helpers in TypeScript', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fe-p2-proj-1',
            title: 'GitHub User & Repo Finder',
            level: 'mini',
            description: 'TypeScript search app syncing filter parameters to the URL and handling API rate-limit errors.',
          },
        ],
        milestone: 'Write predictable, strongly typed frontend logic and clean async data handlers.',
        resources: [
          { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
          { title: 'TypeScript for JS Programmers', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html' },
        ],
      },
      {
        id: 'fe-phase-3',
        order: 3,
        title: 'Phase 3: React, Routing & State Management',
        description: 'Build scalable component hierarchies, custom hooks, forms, and server-state caching.',
        estimatedDuration: '5–6 weeks',
        topics: [
          { id: 'fe-p3-t1', title: 'Thinking in React & lifting state cleanly' },
          { id: 'fe-p3-t2', title: 'Custom hooks & React Context' },
          { id: 'fe-p3-t3', title: 'React Router nested layouts & dynamic routes' },
          { id: 'fe-p3-t4', title: 'TanStack Query / Zustand for app & server state' },
        ],
        technologies: ['React', 'React Router', 'TanStack Query', 'Zustand'],
        tasks: [
          { id: 'fe-p3-task-1', title: 'Build a reusable multi-step wizard with per-step validation', type: 'assignment' },
          { id: 'fe-p3-task-2', title: 'Implement optimistic UI updates and cache invalidation on mutations', type: 'assignment' },
          { id: 'fe-p3-task-3', title: 'Eliminate unnecessary re-renders and prop drilling using clean composition', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fe-p3-proj-1',
            title: 'Course & Flashcard Learning Dashboard',
            level: 'major',
            description: 'Interactive React + TypeScript dashboard with search, filters, spaced-repetition cards, and progress charts.',
          },
        ],
        milestone: 'Structure medium-to-large React apps with clean state boundaries and smooth UX.',
        resources: [
          { title: 'React Official Reference', url: 'https://react.dev/reference/react' },
          { title: 'TanStack Query Docs', url: 'https://tanstack.com/query/latest/docs/framework/react/overview' },
        ],
      },
      {
        id: 'fe-phase-4',
        order: 4,
        title: 'Phase 4: Next.js, Design Systems & UI Engineering',
        description: 'Build production SSR/SSG apps and reusable component primitives.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'fe-p4-t1', title: 'Next.js App Router, SSR & Static Generation' },
          { id: 'fe-p4-t2', title: 'Component library tokens & variant APIs' },
          { id: 'fe-p4-t3', title: 'Micro-interactions & CSS transitions' },
          { id: 'fe-p4-t4', title: 'SEO metadata & OpenGraph tags' },
        ],
        technologies: ['Next.js', 'Tailwind CSS', 'Storybook', 'Lucide Icons'],
        tasks: [
          { id: 'fe-p4-task-1', title: 'Document 8 reusable UI primitives (Button, Card, Input, Badge, Modal) with variants', type: 'assignment' },
          { id: 'fe-p4-task-2', title: 'Create dynamic SEO metadata and responsive image optimization in Next.js', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fe-p4-proj-1',
            title: 'SaaS Analytics & Billing Portal UI',
            level: 'major',
            description: 'Next.js + Tailwind multi-view interface with design-system components and responsive tables.',
          },
        ],
        milestone: 'Ship polished, SSR-capable frontend apps backed by reusable UI primitives.',
        resources: [
          { title: 'Next.js App Router Docs', url: 'https://nextjs.org/docs' },
          { title: 'Tailwind CSS Documentation', url: 'https://tailwindcss.com/docs' },
        ],
      },
      {
        id: 'fe-phase-5',
        order: 5,
        title: 'Phase 5: Performance, Testing & Production Polish',
        description: 'Measure and optimize Core Web Vitals and automate component & browser tests.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'fe-p5-t1', title: 'Core Web Vitals (LCP, INP, CLS) & Lighthouse audits' },
          { id: 'fe-p5-t2', title: 'Code splitting & lazy loading routes' },
          { id: 'fe-p5-t3', title: 'Component testing with Vitest & Testing Library' },
          { id: 'fe-p5-t4', title: 'E2E user flow testing with Playwright' },
        ],
        technologies: ['Vitest', 'React Testing Library', 'Playwright', 'Chrome DevTools'],
        tasks: [
          { id: 'fe-p5-task-1', title: 'Write unit/component tests for form validation and interactive filters', type: 'assignment' },
          { id: 'fe-p5-task-2', title: 'Improve a Lighthouse score above 95 across Performance and Accessibility', type: 'checklist' },
        ],
        projects: [
          {
            id: 'fe-p5-proj-1',
            title: 'Tested & Audited Frontend Portfolio Suite',
            level: 'major',
            description: 'Deployed React/Next.js application with automated Playwright E2E coverage and performance report.',
          },
        ],
        milestone: 'Verify UI reliability with automated tests and measurable web performance metrics.',
        resources: [
          { title: 'web.dev Core Web Vitals', url: 'https://web.dev/articles/vitals' },
          { title: 'Testing Library Docs', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
        ],
      },
    ],
  },

  'backend-developer': {
    careerId: 'backend-developer',
    title: 'Backend Developer Roadmap',
    summary:
      'Master server-side programming, relational & NoSQL databases, secure authentication, caching, system design, and container deployment.',
    estimatedDuration: '20–24 weeks',
    phases: [
      {
        id: 'be-phase-1',
        order: 1,
        title: 'Phase 1: Backend Language, HTTP & Git Fundamentals',
        description: 'Understand how servers handle HTTP requests, routing, and modular application structure.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'be-p1-t1', title: 'Python or Node.js backend fundamentals' },
          { id: 'be-p1-t2', title: 'HTTP methods, status codes, headers & JSON' },
          { id: 'be-p1-t3', title: 'Data structures & algorithmic complexity' },
          { id: 'be-p1-t4', title: 'Git workflows & environment configuration' },
        ],
        technologies: ['Python / Node.js', 'Git', 'HTTP / curl', 'Linux CLI'],
        tasks: [
          { id: 'be-p1-task-1', title: 'Build a clean CLI and JSON file processor using modular packages', type: 'assignment' },
          { id: 'be-p1-task-2', title: 'Inspect HTTP request/response headers and status codes with curl', type: 'checklist' },
        ],
        projects: [
          {
            id: 'be-p1-proj-1',
            title: 'Log Parser & Rate Report CLI',
            level: 'mini',
            description: 'Parse server access logs to summarize slowest endpoints, error codes, and top routes.',
          },
        ],
        milestone: 'Structure clean backend modules and debug HTTP traffic confidently.',
        resources: [
          { title: 'MDN Overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
          { title: 'Node.js Learn Docs', url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' },
        ],
      },
      {
        id: 'be-phase-2',
        order: 2,
        title: 'Phase 2: REST API Engineering & Validation',
        description: 'Design clean, documented, schema-validated APIs using FastAPI or Express.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'be-p2-t1', title: 'RESTful resource modeling & versioning' },
          { id: 'be-p2-t2', title: 'Request/response validation (Pydantic / Zod)' },
          { id: 'be-p2-t3', title: 'Middleware, error handling & OpenAPI docs' },
          { id: 'be-p2-t4', title: 'Pagination, filtering & sorting patterns' },
        ],
        technologies: ['FastAPI', 'Express', 'OpenAPI / Swagger', 'Postman'],
        tasks: [
          { id: 'be-p2-task-1', title: 'Build a multi-router API with global exception handlers and structured JSON errors', type: 'assignment' },
          { id: 'be-p2-task-2', title: 'Generate and test OpenAPI documentation for every endpoint', type: 'checklist' },
        ],
        projects: [
          {
            id: 'be-p2-proj-1',
            title: 'Bookmark & Tagging REST Service',
            level: 'mini',
            description: 'Validated REST API supporting nested tags, full-text search filters, and cursor pagination.',
          },
        ],
        milestone: 'Design predictable, self-documented APIs with strict input/output validation.',
        resources: [
          { title: 'FastAPI User Guide', url: 'https://fastapi.tiangolo.com/tutorial/' },
          { title: 'RESTful API Design Best Practices', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design' },
        ],
      },
      {
        id: 'be-phase-3',
        order: 3,
        title: 'Phase 3: Databases, SQL & Performance',
        description: 'Model relational data, write migrations, optimize queries, and introduce caching.',
        estimatedDuration: '5 weeks',
        topics: [
          { id: 'be-p3-t1', title: 'Relational modeling, normalization & foreign keys' },
          { id: 'be-p3-t2', title: 'SQL joins, CTEs, transactions & ACID guarantees' },
          { id: 'be-p3-t3', title: 'Database migrations (Alembic / Prisma)' },
          { id: 'be-p3-t4', title: 'Query indexing (EXPLAIN ANALYZE) & Redis caching' },
        ],
        technologies: ['PostgreSQL', 'SQLAlchemy / Prisma', 'Redis', 'Alembic'],
        tasks: [
          { id: 'be-p3-task-1', title: 'Model an orders/inventory schema using database transactions to avoid race conditions', type: 'assignment' },
          { id: 'be-p3-task-2', title: 'Use EXPLAIN ANALYZE to diagnose a slow query and speed it up with an index', type: 'assignment' },
          { id: 'be-p3-task-3', title: 'Cache expensive read endpoints in Redis with explicit TTL invalidation', type: 'checklist' },
        ],
        projects: [
          {
            id: 'be-p3-proj-1',
            title: 'URL Shortener with Postgres & Redis Cache',
            level: 'major',
            description: 'High-throughput link service storing analytics in PostgreSQL and caching hot redirects in Redis.',
          },
        ],
        milestone: 'Design transactional schemas, write safe migrations, and optimize slow database queries.',
        resources: [
          { title: 'PostgreSQL Indexes Documentation', url: 'https://www.postgresql.org/docs/current/indexes.html' },
          { title: 'Redis University / Docs', url: 'https://redis.io/docs/latest/' },
        ],
      },
      {
        id: 'be-phase-4',
        order: 4,
        title: 'Phase 4: Authentication, Security & Background Jobs',
        description: 'Protect user accounts, enforce permissions, and offload slow work to async queues.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'be-p4-t1', title: 'Argon2/bcrypt hashing, JWT & refresh token rotation' },
          { id: 'be-p4-t2', title: 'RBAC permissions & API rate limiting' },
          { id: 'be-p4-t3', title: 'Background queues & scheduled jobs (Celery / BullMQ)' },
          { id: 'be-p4-t4', title: 'Webhooks & third-party API integrations' },
        ],
        technologies: ['OAuth2 / JWT', 'Argon2 / bcrypt', 'Celery / BullMQ', 'Pytest'],
        tasks: [
          { id: 'be-p4-task-1', title: 'Implement login, refresh tokens, and role-protected admin endpoints', type: 'assignment' },
          { id: 'be-p4-task-2', title: 'Move email notifications or PDF generation into a retryable background worker', type: 'assignment' },
          { id: 'be-p4-task-3', title: 'Add IP/user rate limiting to auth and search endpoints', type: 'checklist' },
        ],
        projects: [
          {
            id: 'be-p4-proj-1',
            title: 'Multi-Tenant Project & Webhook API',
            level: 'major',
            description: 'Secure backend with RBAC teams, rate limiting, background job processing, and webhook delivery logs.',
          },
        ],
        milestone: 'Secure APIs end-to-end and run reliable asynchronous background tasks.',
        resources: [
          { title: 'OWASP API Security Top 10', url: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
          { title: 'JWT Introduction', url: 'https://jwt.io/introduction' },
        ],
      },
      {
        id: 'be-phase-5',
        order: 5,
        title: 'Phase 5: Testing, Observability & System Design',
        description: 'Build production-ready reliability with automated tests, Docker, structured logs, and scaling patterns.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'be-p5-t1', title: 'Automated API integration tests (Pytest / Supertest)' },
          { id: 'be-p5-t2', title: 'Docker multi-stage builds & healthchecks' },
          { id: 'be-p5-t3', title: 'Structured logging, metrics & graceful shutdown' },
          { id: 'be-p5-t4', title: 'System design basics (load balancers, replication, queues)' },
        ],
        technologies: ['Pytest', 'Docker', 'GitHub Actions', 'Nginx'],
        tasks: [
          { id: 'be-p5-task-1', title: 'Achieve 80%+ integration test coverage against a test Postgres container', type: 'assignment' },
          { id: 'be-p5-task-2', title: 'Add correlation request IDs and JSON structured logging to all routes', type: 'checklist' },
        ],
        projects: [
          {
            id: 'be-p5-proj-1',
            title: 'Scalable Job Board Backend System',
            level: 'major',
            description: 'Containerized, tested API service with Redis caching, worker queue, CI pipeline, and architecture doc.',
          },
        ],
        milestone: 'Deliver tested, observable, containerized backend services ready for system design interviews.',
        resources: [
          { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
          { title: 'Pytest Documentation', url: 'https://docs.pytest.org/en/stable/' },
        ],
      },
    ],
  },

  'data-scientist': {
    careerId: 'data-scientist',
    title: 'Data Scientist Roadmap',
    summary:
      'Develop strong statistical intuition, SQL mastery, Python data analysis, predictive modeling, experimentation, and business storytelling.',
    estimatedDuration: '22–26 weeks',
    phases: [
      {
        id: 'ds-phase-1',
        order: 1,
        title: 'Phase 1: Python & SQL for Data Analysis',
        description: 'Query relational databases cleanly and manipulate datasets efficiently in Python.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ds-p1-t1', title: 'Python data structures & scripting' },
          { id: 'ds-p1-t2', title: 'SQL SELECT, JOINs, GROUP BY & CTEs' },
          { id: 'ds-p1-t3', title: 'SQL Window Functions (RANK, LAG, rolling averages)' },
          { id: 'ds-p1-t4', title: 'Pandas DataFrames, merging & reshaping' },
        ],
        technologies: ['Python', 'PostgreSQL / SQLite', 'Pandas', 'Jupyter'],
        tasks: [
          { id: 'ds-p1-task-1', title: 'Solve 20 SQL window function and cohort aggregation queries', type: 'assignment' },
          { id: 'ds-p1-task-2', title: 'Clean and merge 3 multi-source CSV tables into an analysis-ready DataFrame', type: 'assignment' },
        ],
        projects: [
          {
            id: 'ds-p1-proj-1',
            title: 'Retail Revenue & Customer Cohort SQL Report',
            level: 'mini',
            description: 'Analyze order history with SQL CTEs and Pandas to measure monthly retention and top segments.',
          },
        ],
        milestone: 'Extract and prepare complex multi-table datasets independently with SQL and Pandas.',
        resources: [
          { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
          { title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/' },
        ],
      },
      {
        id: 'ds-phase-2',
        order: 2,
        title: 'Phase 2: Probability, Statistics & Experimentation',
        description: 'Apply descriptive statistics, probability distributions, hypothesis testing, and A/B testing.',
        estimatedDuration: '5 weeks',
        topics: [
          { id: 'ds-p2-t1', title: 'Descriptive statistics, variance & sampling' },
          { id: 'ds-p2-t2', title: 'Probability distributions & Central Limit Theorem' },
          { id: 'ds-p2-t3', title: 'Confidence intervals & hypothesis tests (t-test, chi-square)' },
          { id: 'ds-p2-t4', title: 'A/B testing design, sample size & p-value pitfalls' },
        ],
        technologies: ['SciPy', 'Statsmodels', 'NumPy'],
        tasks: [
          { id: 'ds-p2-task-1', title: 'Calculate statistical power and minimum sample size for a product A/B test', type: 'assignment' },
          { id: 'ds-p2-task-2', title: 'Run two-sample t-tests and chi-square independence checks in SciPy', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ds-p2-proj-1',
            title: 'Checkout Funnel A/B Experiment Audit',
            level: 'mini',
            description: 'Evaluate conversion lift, guardrail metrics, and statistical significance for a simulated product launch.',
          },
        ],
        milestone: 'Design sound experiments and avoid false conclusions from noisy data.',
        resources: [
          { title: 'Seeing Theory: Visual Probability & Statistics', url: 'https://seeing-theory.brown.edu/' },
          { title: 'Statsmodels User Guide', url: 'https://www.statsmodels.org/stable/user-guide.html' },
        ],
      },
      {
        id: 'ds-phase-3',
        order: 3,
        title: 'Phase 3: Exploratory Data Visualization & Storytelling',
        description: 'Communicate quantitative patterns clearly through charts, dashboards, and executive summaries.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'ds-p3-t1', title: 'Choosing the right chart for distributions & comparisons' },
          { id: 'ds-p3-t2', title: 'Matplotlib, Seaborn & interactive Plotly charts' },
          { id: 'ds-p3-t3', title: 'Outlier detection & missing-data diagnostics' },
          { id: 'ds-p3-t4', title: 'Writing clear executive insight summaries' },
        ],
        technologies: ['Matplotlib', 'Seaborn', 'Plotly', 'Streamlit'],
        tasks: [
          { id: 'ds-p3-task-1', title: 'Redesign 3 cluttered charts into clean, annotated visual stories', type: 'assignment' },
          { id: 'ds-p3-task-2', title: 'Build an interactive metric explorer using Plotly or Streamlit', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ds-p3-proj-1',
            title: 'Public Transit / Bike-Share Demand Dashboard',
            level: 'mini',
            description: 'Interactive Streamlit dashboard uncovering weather, rush-hour, and seasonal usage patterns.',
          },
        ],
        milestone: 'Turn raw EDA findings into clear, decision-ready visual narratives.',
        resources: [
          { title: 'Seaborn Tutorial', url: 'https://seaborn.pydata.org/tutorial.html' },
          { title: 'Streamlit Documentation', url: 'https://docs.streamlit.io/' },
        ],
      },
      {
        id: 'ds-phase-4',
        order: 4,
        title: 'Phase 4: Applied Machine Learning & Interpretability',
        description: 'Build predictive models and explain why predictions happen using feature importance and SHAP.',
        estimatedDuration: '5–6 weeks',
        topics: [
          { id: 'ds-p4-t1', title: 'Linear & Logistic Regression diagnostics' },
          { id: 'ds-p4-t2', title: 'Tree ensembles (Random Forest, XGBoost, LightGBM)' },
          { id: 'ds-p4-t3', title: 'Clustering & Customer Segmentation' },
          { id: 'ds-p4-t4', title: 'Model explainability (SHAP values & partial dependence)' },
        ],
        technologies: ['Scikit-learn', 'XGBoost', 'SHAP'],
        tasks: [
          { id: 'ds-p4-task-1', title: 'Compare baseline linear models against XGBoost using cross-validation', type: 'assignment' },
          { id: 'ds-p4-task-2', title: 'Generate global and per-user SHAP explanations for a churn model', type: 'assignment' },
        ],
        projects: [
          {
            id: 'ds-p4-proj-1',
            title: 'Explainable Credit Risk & Churn Case Study',
            level: 'major',
            description: 'End-to-end modeling study translating SHAP feature drivers into concrete business actions.',
          },
        ],
        milestone: 'Build accurate, interpretable predictive models tied to measurable business metrics.',
        resources: [
          { title: 'An Introduction to Statistical Learning', url: 'https://www.statlearning.com/' },
          { title: 'SHAP Documentation', url: 'https://shap.readthedocs.io/en/latest/' },
        ],
      },
      {
        id: 'ds-phase-5',
        order: 5,
        title: 'Phase 5: Time Series, Pipelines & Portfolio Case Studies',
        description: 'Tackle forecasting problems, reproducible workflows, and interview-ready case studies.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ds-p5-t1', title: 'Time-series decomposition, seasonality & backtesting' },
          { id: 'ds-p5-t2', title: 'Reproducible data pipelines (DuckDB / dbt basics)' },
          { id: 'ds-p5-t3', title: 'Product sense & metric tree case studies' },
        ],
        technologies: ['DuckDB', 'Statsmodels', 'Scikit-learn', 'Git & GitHub'],
        tasks: [
          { id: 'ds-p5-task-1', title: 'Perform rolling-origin time-series validation without future leakage', type: 'assignment' },
          { id: 'ds-p5-task-2', title: 'Publish 3 structured case studies with clear Problem → Method → Impact READMEs', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ds-p5-proj-1',
            title: 'Weekly Demand Forecasting & KPI Simulator',
            level: 'major',
            description: 'Forecast store/product demand with seasonal baselines and present scenario recommendations.',
          },
        ],
        milestone: 'Present a cohesive Data Science portfolio combining SQL, statistics, ML, and product impact.',
        resources: [
          { title: 'Forecasting: Principles and Practice', url: 'https://otexts.com/fpp3/' },
          { title: 'DuckDB Documentation', url: 'https://duckdb.org/docs/' },
        ],
      },
    ],
  },

  'ai-engineer': {
    careerId: 'ai-engineer',
    title: 'AI Engineer Roadmap',
    summary:
      'Learn how to design LLM-powered software systems using structured prompting, embeddings, RAG, tool calling, evaluations, and production APIs.',
    estimatedDuration: '18–24 weeks',
    phases: [
      {
        id: 'ai-phase-1',
        order: 1,
        title: 'Phase 1: Python, Async APIs & Foundation Model Basics',
        description: 'Build strong Python backend fundamentals and understand how modern LLMs work at an API level.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'ai-p1-t1', title: 'Python typing, Pydantic schemas & async/await' },
          { id: 'ai-p1-t2', title: 'Tokens, context windows, temperature & embeddings' },
          { id: 'ai-p1-t3', title: 'REST APIs & streaming responses (SSE)' },
          { id: 'ai-p1-t4', title: 'Git, virtual environments & secret management' },
        ],
        technologies: ['Python', 'FastAPI', 'Pydantic', 'httpx'],
        tasks: [
          { id: 'ai-p1-task-1', title: 'Build a FastAPI service with strict Pydantic request/response contracts', type: 'assignment' },
          { id: 'ai-p1-task-2', title: 'Measure token counts and latency across sample prompts locally', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ai-p1-proj-1',
            title: 'Structured Text Extractor API',
            level: 'mini',
            description: 'FastAPI endpoint that validates messy text inputs and returns clean, schema-checked JSON records.',
          },
        ],
        milestone: 'Build clean async Python APIs and understand LLM tokenization, limits, and cost tradeoffs.',
        resources: [
          { title: 'FastAPI Async & Tutorials', url: 'https://fastapi.tiangolo.com/async/' },
          { title: 'Google Gemini API Docs', url: 'https://ai.google.dev/gemini-api/docs' },
        ],
      },
      {
        id: 'ai-phase-2',
        order: 2,
        title: 'Phase 2: Prompt Engineering & Structured Outputs',
        description: 'Design reliable prompts, system instructions, JSON schemas, and deterministic fallback logic.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'ai-p2-t1', title: 'System instructions, few-shot examples & delimiters' },
          { id: 'ai-p2-t2', title: 'Schema-constrained JSON generation & validation retries' },
          { id: 'ai-p2-t3', title: 'Prompt injection risks & input sanitization' },
        ],
        technologies: ['JSON Schema', 'Pydantic', 'Gemini / OpenAI SDKs'],
        tasks: [
          { id: 'ai-p2-task-1', title: 'Design a 10-case prompt test suite comparing zero-shot vs few-shot reliability', type: 'assignment' },
          { id: 'ai-p2-task-2', title: 'Implement schema validation with automatic retry/repair on malformed outputs', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ai-p2-proj-1',
            title: 'Syllabus-to-Study-Plan JSON Parser',
            level: 'mini',
            description: 'Convert unstructured course syllabi into structured weekly topic and milestone JSON objects.',
          },
        ],
        milestone: 'Produce consistent, schema-valid AI outputs instead of fragile free-form text.',
        resources: [
          { title: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/' },
          { title: 'Google AI Structured Output Guide', url: 'https://ai.google.dev/gemini-api/docs/structured-output' },
        ],
      },
      {
        id: 'ai-phase-3',
        order: 3,
        title: 'Phase 3: Embeddings & Retrieval-Augmented Generation (RAG)',
        description: 'Ground model answers in real documents using chunking, vector search, and citations.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ai-p3-t1', title: 'Text chunking strategies & metadata filtering' },
          { id: 'ai-p3-t2', title: 'Dense embeddings & cosine similarity search' },
          { id: 'ai-p3-t3', title: 'Vector databases (pgvector / Qdrant / Chroma)' },
          { id: 'ai-p3-t4', title: 'Hybrid search, reranking & source citations' },
        ],
        technologies: ['pgvector / Chroma', 'PostgreSQL', 'Sentence Transformers', 'Python'],
        tasks: [
          { id: 'ai-p3-task-1', title: 'Index markdown/PDF documents into chunks with page/section metadata', type: 'assignment' },
          { id: 'ai-p3-task-2', title: 'Compare chunk sizes and top-k retrieval recall on 15 test questions', type: 'assignment' },
        ],
        projects: [
          {
            id: 'ai-p3-proj-1',
            title: 'Course & Documentation RAG Assistant',
            level: 'major',
            description: 'Document Q&A app retrieving top passages via vector similarity and citing exact sources.',
          },
        ],
        milestone: 'Build a working RAG pipeline with verifiable citations and metadata filtering.',
        resources: [
          { title: 'pgvector GitHub & Docs', url: 'https://github.com/pgvector/pgvector' },
          { title: 'Hugging Face Embeddings Guide', url: 'https://huggingface.co/blog/getting-started-with-embeddings' },
        ],
      },
      {
        id: 'ai-phase-4',
        order: 4,
        title: 'Phase 4: Function Calling, Agents & Tool Use',
        description: 'Enable models to invoke external tools safely with clear guardrails and human-in-the-loop checks.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ai-p4-t1', title: 'Tool / function calling schemas' },
          { id: 'ai-p4-t2', title: 'Multi-step workflows & state management' },
          { id: 'ai-p4-t3', title: 'Safety guardrails, timeouts & permission boundaries' },
          { id: 'ai-p4-t4', title: 'Streaming UI integration in React' },
        ],
        technologies: ['FastAPI', 'React', 'Function Calling', 'WebSockets / SSE'],
        tasks: [
          { id: 'ai-p4-task-1', title: 'Define 3 typed tools (search, calculator, calendar lookup) with validation guards', type: 'assignment' },
          { id: 'ai-p4-task-2', title: 'Stream step-by-step tool status updates cleanly to a React frontend', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ai-p4-proj-1',
            title: 'AI Study & Interview Prep Copilot',
            level: 'major',
            description: 'Tool-using assistant that queries saved notes, generates practice quizzes, and logs scores.',
          },
        ],
        milestone: 'Implement safe tool-calling workflows with clear state transitions and streaming UX.',
        resources: [
          { title: 'Gemini Function Calling Docs', url: 'https://ai.google.dev/gemini-api/docs/function-calling' },
          { title: 'Model Context Protocol (MCP) Intro', url: 'https://modelcontextprotocol.io/introduction' },
        ],
      },
      {
        id: 'ai-phase-5',
        order: 5,
        title: 'Phase 5: Evaluation, Cost Control & Production Deployment',
        description: 'Measure answer quality systematically, monitor latency/cost, and deploy reliably.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'ai-p5-t1', title: 'Automated eval datasets & LLM-as-a-judge checks' },
          { id: 'ai-p5-t2', title: 'Semantic caching, rate limiting & fallback models' },
          { id: 'ai-p5-t3', title: 'Tracing, logging & Docker deployment' },
        ],
        technologies: ['Docker', 'Pytest', 'Redis', 'GitHub Actions'],
        tasks: [
          { id: 'ai-p5-task-1', title: 'Build a 25-prompt regression eval script that runs in CI before merges', type: 'assignment' },
          { id: 'ai-p5-task-2', title: 'Add response caching and request cost/token logging middleware', type: 'checklist' },
        ],
        projects: [
          {
            id: 'ai-p5-proj-1',
            title: 'Evaluated Production AI Web App',
            level: 'major',
            description: 'Deployed RAG + tool-calling application complete with automated eval suite and latency telemetry.',
          },
        ],
        milestone: 'Ship AI software backed by automated quality evaluations, caching, and monitoring.',
        resources: [
          { title: 'OpenAI Evals & Evaluation Best Practices', url: 'https://platform.openai.com/docs/guides/evals' },
          { title: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
        ],
      },
    ],
  },

  'cybersecurity-analyst': {
    careerId: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst Roadmap',
    summary:
      'Build strong foundations in networking, Linux, web & API security, threat detection, cryptography basics, and defensive labs.',
    estimatedDuration: '20–24 weeks',
    phases: [
      {
        id: 'sec-phase-1',
        order: 1,
        title: 'Phase 1: Computer Networks & Linux Foundations',
        description: 'Understand how packets travel across networks and how to administer Linux systems safely.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'sec-p1-t1', title: 'OSI & TCP/IP models, IPv4, subnets & ports' },
          { id: 'sec-p1-t2', title: 'DNS, DHCP, HTTP/HTTPS & TLS handshakes' },
          { id: 'sec-p1-t3', title: 'Linux file permissions, processes & systemd' },
          { id: 'sec-p1-t4', title: 'Packet inspection with Wireshark & tcpdump' },
        ],
        technologies: ['Linux (Ubuntu/Kali)', 'Wireshark', 'tcpdump', 'Bash'],
        tasks: [
          { id: 'sec-p1-task-1', title: 'Capture and inspect DNS, HTTP, and TLS handshake packets in Wireshark', type: 'assignment' },
          { id: 'sec-p1-task-2', title: 'Audit Linux file permissions, open ports (ss/netstat), and SSH config', type: 'checklist' },
        ],
        projects: [
          {
            id: 'sec-p1-proj-1',
            title: 'Hardened Linux VM Baseline Lab',
            level: 'mini',
            description: 'Configure UFW firewall rules, key-only SSH, fail2ban, and document the security checklist.',
          },
        ],
        milestone: 'Read packet captures and lock down a Linux host with minimal exposed attack surface.',
        resources: [
          { title: 'Linux Journey', url: 'https://linuxjourney.com/' },
          { title: 'Wireshark User Guide', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' },
        ],
      },
      {
        id: 'sec-phase-2',
        order: 2,
        title: 'Phase 2: Security Principles & Applied Cryptography',
        description: 'Learn core security models, hashing, encryption, TLS certificates, and identity concepts.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'sec-p2-t1', title: 'CIA Triad, least privilege & defense in depth' },
          { id: 'sec-p2-t2', title: 'Symmetric vs Asymmetric encryption & PKI' },
          { id: 'sec-p2-t3', title: 'Password hashing (Argon2/bcrypt) & digital signatures' },
          { id: 'sec-p2-t4', title: 'OAuth2, MFA & session management risks' },
        ],
        technologies: ['OpenSSL', 'Python', 'SSH / TLS'],
        tasks: [
          { id: 'sec-p2-task-1', title: 'Inspect X.509 certificate chains and verify signatures using OpenSSL', type: 'assignment' },
          { id: 'sec-p2-task-2', title: 'Compare salted Argon2 hashing against unsalted SHA-256 in Python', type: 'checklist' },
        ],
        projects: [
          {
            id: 'sec-p2-proj-1',
            title: 'TLS & Certificate Health Checker Script',
            level: 'mini',
            description: 'Python tool that inspects domain TLS versions, cipher suites, and certificate expiration dates.',
          },
        ],
        milestone: 'Apply cryptography and identity principles accurately without rolling unsafe custom crypto.',
        resources: [
          { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
          { title: 'How HTTPS Works', url: 'https://howhttps.works/' },
        ],
      },
      {
        id: 'sec-phase-3',
        order: 3,
        title: 'Phase 3: Web Application & API Security (OWASP)',
        description: 'Identify, reproduce, and remediate the most common web and API vulnerabilities.',
        estimatedDuration: '5 weeks',
        topics: [
          { id: 'sec-p3-t1', title: 'Broken Access Control & IDOR vulnerabilities' },
          { id: 'sec-p3-t2', title: 'SQL Injection & parameterized query fixes' },
          { id: 'sec-p3-t3', title: 'XSS, CSRF & Content Security Policy (CSP)' },
          { id: 'sec-p3-t4', title: 'Security scanning with OWASP ZAP & Burp Suite' },
        ],
        technologies: ['OWASP ZAP', 'Burp Suite Community', 'Chrome DevTools'],
        tasks: [
          { id: 'sec-p3-task-1', title: 'Complete SQLi, XSS, and Broken Access Control labs in a local legal sandbox', type: 'assignment' },
          { id: 'sec-p3-task-2', title: 'Write developer-friendly remediation notes for each discovered vulnerability', type: 'checklist' },
        ],
        projects: [
          {
            id: 'sec-p3-proj-1',
            title: 'OWASP Juice Shop Vulnerability & Patch Report',
            level: 'major',
            description: 'Perform an authorized assessment on OWASP Juice Shop and publish a structured remediation report.',
          },
        ],
        milestone: 'Spot OWASP Top 10 flaws in web apps and explain exact code-level fixes.',
        resources: [
          { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
          { title: 'OWASP Top 10 Project', url: 'https://owasp.org/www-project-top-ten/' },
        ],
      },
      {
        id: 'sec-phase-4',
        order: 4,
        title: 'Phase 4: SOC Monitoring, Log Analysis & Incident Response',
        description: 'Detect suspicious behavior in logs, triage alerts, and follow incident response playbooks.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'sec-p4-t1', title: 'SIEM concepts, log ingestion & correlation rules' },
          { id: 'sec-p4-t2', title: 'Windows/Linux event logs & brute-force detection' },
          { id: 'sec-p4-t3', title: 'MITRE ATT&CK framework & threat intelligence' },
          { id: 'sec-p4-t4', title: 'Incident response lifecycle (Preparation → Recovery)' },
        ],
        technologies: ['Wazuh / Elastic SIEM', 'Python', 'Sigma Rules'],
        tasks: [
          { id: 'sec-p4-task-1', title: 'Write a Python parser to extract suspicious IPs and spikes from auth/nginx logs', type: 'assignment' },
          { id: 'sec-p4-task-2', title: 'Map 5 sample attack behaviors to MITRE ATT&CK tactics and techniques', type: 'checklist' },
        ],
        projects: [
          {
            id: 'sec-p4-proj-1',
            title: 'Mini-SOC Log Triage & Alert Pipeline',
            level: 'major',
            description: 'Ingest simulated web and SSH logs, trigger alert rules, and write an incident triage summary.',
          },
        ],
        milestone: 'Investigate security logs, classify alerts accurately, and follow structured triage playbooks.',
        resources: [
          { title: 'MITRE ATT&CK Matrix', url: 'https://attack.mitre.org/' },
          { title: 'Wazuh Documentation', url: 'https://documentation.wazuh.com/' },
        ],
      },
      {
        id: 'sec-phase-5',
        order: 5,
        title: 'Phase 5: Cloud Security & Security Automation',
        description: 'Secure cloud IAM, storage, containers, and automate security checks in CI pipelines.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'sec-p5-t1', title: 'Cloud IAM least-privilege policies & secret scanning' },
          { id: 'sec-p5-t2', title: 'Container image scanning & dependency audits' },
          { id: 'sec-p5-t3', title: 'Automated security checks in GitHub Actions' },
        ],
        technologies: ['AWS IAM', 'Trivy', 'GitHub Actions', 'Python'],
        tasks: [
          { id: 'sec-p5-task-1', title: 'Scan a Docker container and npm/pip dependencies with Trivy', type: 'assignment' },
          { id: 'sec-p5-task-2', title: 'Audit a sample IAM JSON policy for overly permissive wildcards', type: 'checklist' },
        ],
        projects: [
          {
            id: 'sec-p5-proj-1',
            title: 'DevSecOps CI Pipeline Template',
            level: 'major',
            description: 'GitHub Actions pipeline running secret scanning, dependency checks, and container CVE scans.',
          },
        ],
        milestone: 'Combine defensive cloud hygiene and automated security checks for entry-level security roles.',
        resources: [
          { title: 'AWS Security Best Practices', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
          { title: 'Trivy Security Scanner Docs', url: 'https://aquasecurity.github.io/trivy/' },
        ],
      },
    ],
  },

  'cloud-engineer': {
    careerId: 'cloud-engineer',
    title: 'Cloud Engineer Roadmap',
    summary:
      'Master Linux, cloud networking, core AWS/GCP services, Docker containers, Terraform Infrastructure as Code, CI/CD, and observability.',
    estimatedDuration: '20–24 weeks',
    phases: [
      {
        id: 'cl-phase-1',
        order: 1,
        title: 'Phase 1: Linux, Bash Scripting & Networking',
        description: 'Build fluency with Linux administration, shell automation, DNS, HTTP, and firewalls.',
        estimatedDuration: '4 weeks',
        topics: [
          { id: 'cl-p1-t1', title: 'Linux filesystem, users, services & systemd' },
          { id: 'cl-p1-t2', title: 'Bash scripting, pipes & cron automation' },
          { id: 'cl-p1-t3', title: 'IP addressing, CIDR subnets, DNS & load balancing' },
          { id: 'cl-p1-t4', title: 'Reverse proxies & TLS with Nginx' },
        ],
        technologies: ['Linux', 'Bash', 'Nginx', 'SSH', 'Git'],
        tasks: [
          { id: 'cl-p1-task-1', title: 'Write a Bash backup & disk-health script scheduled with cron', type: 'assignment' },
          { id: 'cl-p1-task-2', title: 'Configure Nginx as a reverse proxy routing traffic to a local app server', type: 'checklist' },
        ],
        projects: [
          {
            id: 'cl-p1-proj-1',
            title: 'Automated Linux Server Bootstrap Script',
            level: 'mini',
            description: 'Idempotent shell setup script configuring users, firewall rules, and Nginx reverse proxy.',
          },
        ],
        milestone: 'Administer Linux environments comfortably and troubleshoot DNS/routing issues.',
        resources: [
          { title: 'The Linux Command Line', url: 'https://linuxcommand.org/' },
          { title: 'Nginx Beginner Guide', url: 'https://nginx.org/en/docs/beginners_guide.html' },
        ],
      },
      {
        id: 'cl-phase-2',
        order: 2,
        title: 'Phase 2: Core Cloud Services & Networking (AWS)',
        description: 'Understand IAM, VPC subnets, compute instances, object storage, and managed databases.',
        estimatedDuration: '5 weeks',
        topics: [
          { id: 'cl-p2-t1', title: 'IAM users, roles, policies & billing alarms' },
          { id: 'cl-p2-t2', title: 'VPCs, public/private subnets, NAT & security groups' },
          { id: 'cl-p2-t3', title: 'Compute (EC2 / Cloud Run) & Object Storage (S3)' },
          { id: 'cl-p2-t4', title: 'Managed RDS databases & CloudFront CDN' },
        ],
        technologies: ['AWS (IAM, VPC, EC2, S3, RDS)', 'AWS CLI'],
        tasks: [
          { id: 'cl-p2-task-1', title: 'Set up an AWS free-tier account with MFA and a zero-spend billing alert', type: 'checklist' },
          { id: 'cl-p2-task-2', title: 'Design a VPC diagram separating public load balancer and private database tiers', type: 'assignment' },
        ],
        projects: [
          {
            id: 'cl-p2-proj-1',
            title: 'Static Web App + S3 + CDN Architecture',
            level: 'mini',
            description: 'Host a React build on object storage behind HTTPS CDN caching with least-privilege bucket policies.',
          },
        ],
        milestone: 'Architect secure multi-tier cloud networks and configure core cloud storage and compute.',
        resources: [
          { title: 'AWS Skill Builder & Free Training', url: 'https://aws.amazon.com/training/digital/' },
          { title: 'AWS VPC User Guide', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' },
        ],
      },
      {
        id: 'cl-phase-3',
        order: 3,
        title: 'Phase 3: Docker & Container Orchestration',
        description: 'Package applications into slim containers and understand Kubernetes scheduling concepts.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'cl-p3-t1', title: 'Dockerfiles, layers & multi-stage builds' },
          { id: 'cl-p3-t2', title: 'Docker Compose networking & volumes' },
          { id: 'cl-p3-t3', title: 'Kubernetes Pods, Deployments, Services & Ingress' },
          { id: 'cl-p3-t4', title: 'ConfigMaps, Secrets & readiness probes' },
        ],
        technologies: ['Docker', 'Docker Compose', 'Kubernetes (kind / minikube)'],
        tasks: [
          { id: 'cl-p3-task-1', title: 'Shrink a Node/Python Docker image size by 50%+ using multi-stage builds', type: 'assignment' },
          { id: 'cl-p3-task-2', title: 'Deploy a 2-service app on local Kubernetes with liveness and readiness probes', type: 'assignment' },
        ],
        projects: [
          {
            id: 'cl-p3-proj-1',
            title: 'Multi-Service Kubernetes Local Cluster',
            level: 'major',
            description: 'Run frontend, API, and Postgres on local K8s with persistent volumes and rolling updates.',
          },
        ],
        milestone: 'Containerize apps cleanly and deploy resilient workloads on Kubernetes.',
        resources: [
          { title: 'Docker Official Guides', url: 'https://docs.docker.com/guides/' },
          { title: 'Kubernetes Basics Tutorial', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
        ],
      },
      {
        id: 'cl-phase-4',
        order: 4,
        title: 'Phase 4: Infrastructure as Code (Terraform) & CI/CD',
        description: 'Automate infrastructure provisioning and continuous deployment safely.',
        estimatedDuration: '4–5 weeks',
        topics: [
          { id: 'cl-p4-t1', title: 'Terraform providers, state, variables & modules' },
          { id: 'cl-p4-t2', title: 'Plan/apply workflows & remote state locking' },
          { id: 'cl-p4-t3', title: 'CI/CD pipelines in GitHub Actions' },
          { id: 'cl-p4-t4', title: 'OIDC keyless cloud auth from CI runners' },
        ],
        technologies: ['Terraform', 'GitHub Actions', 'AWS / GCP'],
        tasks: [
          { id: 'cl-p4-task-1', title: 'Write reusable Terraform modules for a VPC + compute + storage stack', type: 'assignment' },
          { id: 'cl-p4-task-2', title: 'Automate terraform fmt, validate, and plan on pull requests', type: 'checklist' },
        ],
        projects: [
          {
            id: 'cl-p4-proj-1',
            title: 'Terraform-Managed Cloud API Stack',
            level: 'major',
            description: 'Provision networking, container registry, and service deployment reproducibly via Terraform and CI.',
          },
        ],
        milestone: 'Provision and tear down cloud environments repeatably from version-controlled IaC.',
        resources: [
          { title: 'HashiCorp Terraform Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
          { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions' },
        ],
      },
      {
        id: 'cl-phase-5',
        order: 5,
        title: 'Phase 5: Observability, Reliability & FinOps',
        description: 'Monitor system health with metrics, logs, alerts, and cloud cost controls.',
        estimatedDuration: '3–4 weeks',
        topics: [
          { id: 'cl-p5-t1', title: 'Metrics & dashboards (Prometheus & Grafana)' },
          { id: 'cl-p5-t2', title: 'Centralized logging & alert thresholds' },
          { id: 'cl-p5-t3', title: 'SLIs, SLOs, backups & disaster recovery basics' },
          { id: 'cl-p5-t4', title: 'Cloud cost tagging & autoscaling policies' },
        ],
        technologies: ['Prometheus', 'Grafana', 'CloudWatch', 'Python'],
        tasks: [
          { id: 'cl-p5-task-1', title: 'Set up a Prometheus + Grafana dashboard tracking request rate, errors, and latency', type: 'assignment' },
          { id: 'cl-p5-task-2', title: 'Document an SLO and incident runbook for high API error rate', type: 'checklist' },
        ],
        projects: [
          {
            id: 'cl-p5-proj-1',
            title: 'Observable Cloud Service with Auto-Dashboards',
            level: 'major',
            description: 'Complete cloud project featuring IaC provisioning, CI/CD deploy, and live Prometheus/Grafana metrics.',
          },
        ],
        milestone: 'Operate cloud workloads with full visibility into performance, reliability, and cost.',
        resources: [
          { title: 'Prometheus Getting Started', url: 'https://prometheus.io/docs/prometheus/latest/getting_started/' },
          { title: 'Google SRE Book (Free Online)', url: 'https://sre.google/sre-book/table-of-contents/' },
        ],
      },
    ],
  },
};

export const getPredefinedRoadmapByCareerId = (careerId) =>
  PREDEFINED_ROADMAPS[careerId] || null;
