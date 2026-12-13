export const mockUser = {
  id: 'user_123',
  name: 'Alex Chen',
  email: 'alex.chen@university.edu',
  avatar: null,
  role: 'Senior Computer Science Student',
  university: 'Stanford University',
  graduationYear: 2024,
  onboardingComplete: true,
  assessmentComplete: true,
  createdAt: '2024-01-15T10:30:00Z',
  preferences: {
    theme: 'dark',
    emailNotifications: true,
    weeklyDigest: true,
  },
};

export const mockProfile = {
  education: {
    degree: 'bachelor',
    field: 'Computer Science',
    university: 'Stanford University',
    graduationYear: 2024,
    gpa: '3.8 / 4.0',
    certifications: 'AWS Certified Solutions Architect\nGoogle Cloud Associate Engineer',
  },
  technicalSkills: {
    programmingLanguages: [
      { name: 'Python', level: 4 },
      { name: 'TypeScript', level: 3 },
      { name: 'JavaScript', level: 4 },
      { name: 'Java', level: 2 },
      { name: 'SQL', level: 3 },
      { name: 'Go', level: 1 },
    ],
    frameworks: [
      { name: 'React', level: 4 },
      { name: 'Next.js', level: 3 },
      { name: 'Node.js', level: 3 },
      { name: 'FastAPI', level: 2 },
      { name: 'Django', level: 1 },
    ],
    tools: [
      { name: 'Git', level: 4 },
      { name: 'Docker', level: 3 },
      { name: 'AWS', level: 2 },
      { name: 'Linux', level: 3 },
      { name: 'CI/CD', level: 2 },
    ],
    databases: [
      { name: 'PostgreSQL', level: 3 },
      { name: 'MongoDB', level: 2 },
      { name: 'Redis', level: 2 },
    ],
  },
  interests: {
    interestAreas: ['ai_ml', 'web_dev', 'data_science'],
    workStyle: 'collaborative',
    industryPreference: ['big_tech', 'startup', 'healthtech'],
  },
  preferences: {
    salaryExpectation: '100-150k',
    remotePreference: 'hybrid',
    companySize: ['51-200', '201-1000', '1001-5000'],
    values: ['learning', 'impact', 'autonomy', 'innovation', 'work_life_balance'],
    timeline: 'soon',
  },
};

export const skillProgress = [
  { category: 'Programming Languages', progress: 78, total: 6, completed: 5 },
  { category: 'Frameworks & Libraries', progress: 65, total: 5, completed: 3 },
  { name: 'Tools & Platforms', progress: 55, total: 5, completed: 3 },
  { name: 'Databases', progress: 45, total: 3, completed: 1 },
];

export const recentActivity = [
  { id: 1, type: 'assessment', title: 'Completed Career Assessment', time: '2 days ago', icon: 'ClipboardCheck' },
  { id: 2, type: 'roadmap', title: 'Started ML Engineer Roadmap', time: '1 day ago', icon: 'Map' },
  { id: 3, type: 'skill', title: 'Completed: Python for Data Science', time: '5 hours ago', icon: 'BookOpen' },
  { id: 4, type: 'recommendation', title: 'Viewed ML Engineer Recommendation', time: '3 days ago', icon: 'Target' },
];

export const learningStats = {
  totalHours: 47,
  completedSkills: 12,
  inProgressSkills: 5,
  completedProjects: 3,
  currentStreak: 7,
  longestStreak: 14,
};