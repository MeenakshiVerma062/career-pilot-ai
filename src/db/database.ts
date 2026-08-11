import {
  User,
  StudentProfile,
  ResumeAnalysis,
  JobMatchAnalysis,
  LearningRoadmap,
  MockInterviewSession,
  DSAProgress,
  JobRecommendation,
  AdminAnalytics,
  ChatMessage
} from '../types';

// In-Memory Database Store initialized with rich realistic placement data
class DatabaseStore {
  private users: User[] = [
    {
      id: 'usr-alex',
      name: 'Alex Rivers',
      email: 'alex@college.edu',
      role: 'student',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA',
      createdAt: '2026-01-10T10:00:00Z'
    },
    {
      id: 'usr-admin',
      name: 'Dr. Robert Vance',
      email: 'admin@college.edu',
      role: 'admin',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZSU8laWtNhYNOy8M9RokcMCeemOzRpZOrIH4I9S6AZWgIpPV-pFK-ihv2wNLpw8xljyp6Mi6FTrMrAF6jZzKkmZkchQW7jfbsi2yTQwOZHtapCuPMvYqszfCUKhrKCdulmwZCo2nmfDn-UnJ7SAGmyVMw7qSipqazWP3EyRwYxTK6yGB-m0ICj_roXwfvHzXkFrYK4-RuxFyFBfyLRnEsT5yCM7wU8ZdQPk9i0gSoF0YBOi_B3zE',
      createdAt: '2025-08-01T10:00:00Z'
    }
  ];

  private studentProfiles: Record<string, StudentProfile> = {
    'usr-alex': {
      id: 'prof-alex',
      userId: 'usr-alex',
      name: 'Alex Rivers',
      email: 'alex@college.edu',
      college: 'Apex Institute of Technology',
      degree: 'B.Tech',
      branch: 'Computer Science & Engineering',
      cgpa: 8.92,
      graduationYear: 2026,
      technicalSkills: [
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'Python',
        'System Architecture',
        'Tailwind CSS',
        'Redux',
        'REST APIs',
        'SQL'
      ],
      programmingLanguages: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++'],
      projects: [
        {
          id: 'proj-1',
          title: 'Distributed System Monitoring Dashboard',
          description: 'Built a real-time microservices telemetric visualizer processing 10k events/sec using WebSockets and React.',
          techStack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind']
        },
        {
          id: 'proj-2',
          title: 'AI Code Review Assistant',
          description: 'Developed a CLI and web interface integrating Gemini API for automated pull request vulnerability scanning.',
          techStack: ['Python', 'Gemini API', 'FastAPI', 'Docker']
        }
      ],
      internships: [
        {
          id: 'intern-1',
          company: 'TechCorp Solutions',
          role: 'Frontend Engineering Intern',
          duration: 'May 2025 - Aug 2025',
          description: 'Migrated legacy Angular components to React 18, improving page load speeds by 38% and optimizing bundle size.'
        }
      ],
      certifications: [
        { id: 'cert-1', title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025' },
        { id: 'cert-2', title: 'Meta Front-End Developer Professional Certificate', issuer: 'Coursera / Meta', year: '2024' }
      ],
      preferredRole: 'Software Engineer / Frontend Engineer',
      preferredLocation: 'San Francisco, CA (Hybrid / Remote)',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA',
      readinessScore: 94,
      atsScore: 88
    }
  };

  private dsaProgress: Record<string, DSAProgress> = {
    'usr-alex': {
      totalSolved: 342,
      easySolved: 140,
      mediumSolved: 165,
      hardSolved: 37,
      topics: [
        { topic: 'Arrays & Hashing', solved: 85, total: 100, percentage: 85, level: 'Strong' },
        { topic: 'Strings & Two Pointers', solved: 75, total: 100, percentage: 75, level: 'Strong' },
        { topic: 'Trees & Binary Search', solved: 45, total: 100, percentage: 45, level: 'Average' },
        { topic: 'Graphs & BFS/DFS', solved: 30, total: 100, percentage: 30, level: 'Weak' },
        { topic: 'Dynamic Programming', solved: 25, total: 100, percentage: 25, level: 'Weak' }
      ]
    }
  };

  private jobRecommendations: JobRecommendation[] = [
    {
      id: 'job-1',
      roleTitle: 'Software Engineer (Frontend / Full Stack)',
      companyName: 'Google',
      companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd7g6blIHtcinkW7K1UIEj7zH7NmFE5EVxuOM1Smjxo5CRbdb3nllBZlutLmqaelQJnp_asf92jdOnQBeSd8nHuiAR-LkrjLthdB8CSb_5SGidvcGovKMbXd4gz80crpCX4PteIphmzlKFWs_VW35CJqWVQaORXsX--NhYoCwQRlpPwfw1wO6DGJgYYppgLX3KyhCymHKQmr0FNn_xbTMSl0X5LnzrHkknBm3QVg_Z1JOFyo-HaIA',
      location: 'Mountain View, CA (Hybrid)',
      salaryRange: '$140k - $175k',
      matchPercentage: 98,
      requiredSkills: ['React', 'TypeScript', 'System Design', 'Algorithms'],
      missingSkills: ['GraphQL', 'Web Vitals'],
      prepRecommendations: 'Revise web performance metrics and state transition architecture.',
      postedDate: 'Posted 1 day ago',
      isSaved: true
    },
    {
      id: 'job-2',
      roleTitle: 'Full Stack Engineer',
      companyName: 'Meta',
      companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn52Ky7eFT8FdJX2JqQ7chTOh9LRABkfSZiVXRSkIV3GNGQ-PKbqVOiBLothsUd8Ftm9Jtb8zWYPoT4fP1Cv5gbPkgtfFmrRO3kxI1TSf1jWqbwbBX48za1HjglNYgLuuwnXFPZesk45F92bOZY6VLQX0PRPFBwHKo1iFOZ6LsJb3O564hYGd5LdPouSIWb5KIWJYVVBNFUS7CbNIqpUsFXdY8jZRmhWwG8x6X_uFb3Q9Qm_jSCuM',
      location: 'Menlo Park, CA (Hybrid)',
      salaryRange: '$150k - $185k',
      matchPercentage: 92,
      requiredSkills: ['React', 'Node.js', 'GraphQL', 'System Architecture'],
      missingSkills: ['GraphQL', 'Relay'],
      prepRecommendations: 'Complete a crash course in GraphQL query optimizations.',
      postedDate: 'Posted 2 days ago'
    },
    {
      id: 'job-3',
      roleTitle: 'ML Application Engineer',
      companyName: 'OpenAI',
      location: 'San Francisco, CA',
      salaryRange: '$160k - $200k',
      matchPercentage: 89,
      requiredSkills: ['Python', 'TypeScript', 'LLM APIs', 'Docker'],
      missingSkills: ['PyTorch basics', 'Vector DBs'],
      prepRecommendations: 'Build a small project integrating Pinecone or Chroma DB.',
      postedDate: 'Posted 3 days ago'
    },
    {
      id: 'job-4',
      roleTitle: 'Senior Frontend Developer',
      companyName: 'Acme Tech Corp',
      location: 'San Francisco, CA (Hybrid)',
      salaryRange: '$150k - $180k',
      matchPercentage: 88,
      requiredSkills: ['React', 'TypeScript', 'State Management', 'Web Performance'],
      missingSkills: ['GraphQL', 'Web Performance Optimization'],
      prepRecommendations: 'Highlight your React migration project at TechCorp in your application.',
      postedDate: 'Posted 2 days ago'
    }
  ];

  private mockSessions: Record<string, MockInterviewSession[]> = {
    'usr-alex': [
      {
        id: 'mock-1',
        studentId: 'usr-alex',
        targetRole: 'Software Engineer',
        interviewerName: 'Alexia AI',
        interviewerTitle: 'Senior Engineering Manager AI',
        overallScore: 92,
        confidenceScore: 88,
        pacingWpm: 135,
        status: 'active',
        createdAt: new Date().toISOString(),
        currentQuestionIndex: 1,
        questions: [
          {
            id: 'q-1',
            questionNumber: 1,
            category: 'Technical',
            questionText: 'Could you describe a time when you had to optimize a complex React frontend or system? What was your approach and the specific outcome?',
            userAnswer: 'In my last role at TechCorp, we noticed our main dashboard re-rendered heavily during real-time data pushes. I benchmarked with Chrome Profiler, identified unmemoized context providers, applied React.memo, and split state stores using Zustand. Page load time dropped by 38%.',
            aiEvaluation: {
              score: 95,
              feedback: 'Outstanding technical structure! Using Chrome Profiler metrics and splitting Zustand stores directly solved the bottleneck with crisp 38% quantification.',
              keyMistakes: ['Could briefly mention how Web Vitals (LCP/INP) were affected.'],
              suggestedAnswer: 'In my internship at TechCorp, I addressed excessive re-renders during high-frequency WebSocket streams. I used React DevTools Profiler to locate broad context re-renders, migrated state to Zustand with granular selectors, and memoized heavy components. This reduced frame drops by 60% and improved LCP by 38%.'
            }
          },
          {
            id: 'q-2',
            questionNumber: 2,
            category: 'Technical',
            questionText: 'How do you handle error boundaries and graceful fallbacks in a React single-page application under network degradation?',
            userAnswer: ''
          }
        ]
      }
    ]
  };

  private defaultRoadmap: LearningRoadmap = {
    targetRole: 'Software Engineer / Frontend Lead',
    totalDurationWeeks: 6,
    weeks: [
      {
        weekNumber: 1,
        topic: 'Advanced TypeScript & Component Patterns',
        focusArea: 'Generics, Discriminated Unions, Custom Hooks & Composition',
        description: 'Master strict type safety and modular design patterns in high-scale frontends.',
        tasks: ['Implement type-safe event buses', 'Build custom hook for debounced API calls', 'Solve 15 Medium DSA Array problems'],
        completed: true
      },
      {
        weekNumber: 2,
        topic: 'State Management & Performance Optimization',
        focusArea: 'Zustand, React Query, Web Vitals, Profiler',
        description: 'Eliminate redundant re-renders and reduce Interaction to Next Paint (INP).',
        tasks: ['Audit bundle with Vite Visualizer', 'Implement virtualized list for 10,000 items', 'Solve 15 Tree/Binary Search problems'],
        completed: true
      },
      {
        weekNumber: 3,
        topic: 'GraphQL & API Integration',
        focusArea: 'Apollo Client, Schema Design, Caching & Mutations',
        description: 'Address missing skill gap for Meta and Acme Tech Corp requirements.',
        tasks: ['Create GraphQL server with Express & Apollo', 'Implement cache normalization', 'Solve 15 Graph BFS/DFS problems'],
        completed: false
      },
      {
        weekNumber: 4,
        topic: 'System Design for Frontends & Micro-Frontends',
        focusArea: 'Asset Delivery, CDN, Module Federation, Caching Strategies',
        description: 'Learn scalable architecture patterns expected in senior technical interviews.',
        tasks: ['Design a real-time collaborative Google Docs frontend architecture', 'Solve 10 Dynamic Programming problems'],
        completed: false
      },
      {
        weekNumber: 5,
        topic: 'Docker, CI/CD & Cloud Fundamentals',
        focusArea: 'Containerization, GitHub Actions, AWS S3 / CloudFront Deployment',
        description: 'Solidify DevOps capabilities and continuous integration workflows.',
        tasks: ['Dockerize full-stack Express + React application', 'Set up GitHub Actions automated testing'],
        completed: false
      },
      {
        weekNumber: 6,
        topic: 'Full-Scale Mock Interview Blitz & Resume Polish',
        focusArea: 'Behavioral STAR method, Live Coding, Portfolio Defense',
        description: 'Final interview readiness refinement with AI Alexia interviewer.',
        tasks: ['Complete 3 full AI Mock Interview sessions', 'Update resume ATS keywords and project links'],
        completed: false
      }
    ]
  };

  // Admin / Placement Analytics Data
  private adminAnalytics: AdminAnalytics = {
    totalStudents: 480,
    averageReadinessScore: 81.4,
    placementRatePercentage: 78,
    readinessDistribution: {
      beginner: 15,
      novice: 30,
      intermediate: 65,
      advanced: 85,
      expert: 40
    },
    mostCommonSkills: [
      { skill: 'Java', count: 320 },
      { skill: 'Python', count: 290 },
      { skill: 'React', count: 240 },
      { skill: 'SQL', count: 380 },
      { skill: 'Data Structures', count: 410 }
    ],
    mostCommonTargetRoles: [
      { role: 'Software Engineer', count: 210 },
      { role: 'Full Stack Developer', count: 120 },
      { role: 'Data Analyst', count: 85 },
      { role: 'Java Developer', count: 65 }
    ],
    topSkillGaps: [
      { skill: 'System Design', gapCount: 195 },
      { skill: 'Docker / Kubernetes', gapCount: 180 },
      { skill: 'AWS / Cloud', gapCount: 165 },
      { skill: 'Dynamic Programming', gapCount: 140 },
      { skill: 'GraphQL', gapCount: 110 }
    ],
    topHiringCompanies: [
      { name: 'TechNova', domain: 'Software Eng.', hires: 24 },
      { name: 'DataSphere', domain: 'Data Science', hires: 18 },
      { name: 'CloudCore', domain: 'DevOps', hires: 12 },
      { name: 'Google', domain: 'Software Eng.', hires: 9 },
      { name: 'Meta', domain: 'Frontend / FullStack', hires: 7 }
    ],
    topTalents: [
      {
        id: 't-1',
        name: 'Elena Rodriguez',
        major: 'Computer Science',
        aiScore: 98,
        status: 'Interviewing',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOXqZ1WRPrMOAR1t4yoSIHms_-LBkfEWWdL8RgUmLIRyprrJ6OjK3ObBdJkcizn6lvG7kfbojk5HMICc02EqqLP71iozGrlQmNTQtAC6DWl0JbZSgCk3Cf42caYBQLX4AZQM6TzTX2oyLzMdTajO5aLsqK8EwLu2qXBFaX9Tl27eHkDRCmn-Eh4ig62wMcDXBf_uEUd_GXuLFHvcV1ik6KAjX1yuKRUfieUFzpClBLpdhLh441Ku8'
      },
      {
        id: 't-2',
        name: 'David Chen',
        major: 'Data Science',
        aiScore: 95,
        status: 'Offer Received',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDZSnr0PkoA67JX3Ml1ecZw-SJojNIkve7Pn4X-XWhQiHEiu-aFapeLMGE7pCHP0WOIPdDkyMmxtXRyBIppGiD2XmbA0RCrbjkPokeAN5BpPOZc1K22SQIQjiJLbg8DoaUWiJsqv3CvU6Y_FNYvESJ-AmhqaHW-_g-hHnkqhEkQZJ-IL2VKMB3OWWsyzx7ea7fjg0IuyljbCWJCbRFV9zT32b_DR4_xGgA_t5Gu0Oup6C1JF24HW0'
      },
      {
        id: 't-3',
        name: 'Sarah Jenkins',
        major: 'UX Design',
        aiScore: 92,
        status: 'Seeking',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJOJ3NzT8mZmYQofF1qf9atf9QPXsizK416had62W7IiiiN-8v1CXAil9Lc-uU7y9zMJAHOqdxjd2eF7hN4KwHuqVz6mnUJ4K_1MSia-qfd_k2A2dJuDHok1CxGoEe-mOO8m_E8_etbpp-nZCos_koZjOkOXEWrlDc5cBqN2Dw9e9JAy0qPXwaK7sfTTrJNMz7sDkHNd_MASrtDh4A4UfJEtOOlOeV9yxo1qDbUC9ABJlaxj9JiZU'
      }
    ]
  };

  // Get User by Email
  public getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  // Create User
  public createUser(name: string, email: string, role: 'student' | 'admin'): User {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role,
      avatarUrl: role === 'student'
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA'
        : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZSU8laWtNhYNOy8M9RokcMCeemOzRpZOrIH4I9S6AZWgIpPV-pFK-ihv2wNLpw8xljyp6Mi6FTrMrAF6jZzKkmZkchQW7jfbsi2yTQwOZHtapCuPMvYqszfCUKhrKCdulmwZCo2nmfDn-UnJ7SAGmyVMw7qSipqazWP3EyRwYxTK6yGB-m0ICj_roXwfvHzXkFrYK4-RuxFyFBfyLRnEsT5yCM7wU8ZdQPk9i0gSoF0YBOi_B3zE',
      createdAt: new Date().toISOString()
    };
    this.users.push(newUser);

    if (role === 'student') {
      this.studentProfiles[newUser.id] = {
        id: `prof-${Date.now()}`,
        userId: newUser.id,
        name,
        email,
        college: 'Apex Institute of Technology',
        degree: 'B.Tech',
        branch: 'Computer Science',
        cgpa: 8.0,
        graduationYear: 2026,
        technicalSkills: ['Java', 'Python', 'SQL', 'Data Structures'],
        programmingLanguages: ['Java', 'Python', 'C++'],
        projects: [],
        internships: [],
        certifications: [],
        preferredRole: 'Software Developer',
        preferredLocation: 'Bangalore / Remote',
        readinessScore: 75,
        atsScore: 70
      };

      this.dsaProgress[newUser.id] = {
        totalSolved: 120,
        easySolved: 70,
        mediumSolved: 40,
        hardSolved: 10,
        topics: [
          { topic: 'Arrays & Hashing', solved: 40, total: 50, percentage: 80, level: 'Strong' },
          { topic: 'Strings & Two Pointers', solved: 30, total: 50, percentage: 60, level: 'Average' },
          { topic: 'Trees & Binary Search', solved: 20, total: 50, percentage: 40, level: 'Weak' },
          { topic: 'Graphs & BFS/DFS', solved: 15, total: 50, percentage: 30, level: 'Weak' },
          { topic: 'Dynamic Programming', solved: 15, total: 50, percentage: 30, level: 'Weak' }
        ]
      };
    }

    return newUser;
  }

  // Get Profile
  public getProfile(userId: string): StudentProfile {
    if (!this.studentProfiles[userId]) {
      // return default mock
      return this.studentProfiles['usr-alex'];
    }
    return this.studentProfiles[userId];
  }

  // Update Profile
  public updateProfile(userId: string, updates: Partial<StudentProfile>): StudentProfile {
    const current = this.getProfile(userId);
    const updated = { ...current, ...updates };
    
    // Recalculate readiness score based on profile inputs
    let score = 50;
    if (updated.cgpa >= 8.5) score += 15;
    else if (updated.cgpa >= 7.5) score += 10;
    
    if (updated.projects.length >= 2) score += 15;
    else if (updated.projects.length >= 1) score += 8;

    if (updated.internships.length >= 1) score += 10;
    if (updated.certifications.length >= 1) score += 10;

    updated.readinessScore = Math.min(100, score);
    this.studentProfiles[userId] = updated;
    return updated;
  }

  // Get DSA Progress
  public getDSAProgress(userId: string): DSAProgress {
    return this.dsaProgress[userId] || this.dsaProgress['usr-alex'];
  }

  // Update DSA Progress
  public updateDSAProgress(userId: string, progress: Partial<DSAProgress>): DSAProgress {
    const current = this.getDSAProgress(userId);
    const updated = { ...current, ...progress };
    this.dsaProgress[userId] = updated;
    return updated;
  }

  // Get Job Recommendations
  public getJobRecommendations(): JobRecommendation[] {
    return this.jobRecommendations;
  }

  // Get Mock Sessions
  public getMockSessions(userId: string): MockInterviewSession[] {
    return this.mockSessions[userId] || this.mockSessions['usr-alex'];
  }

  // Save Mock Session
  public saveMockSession(userId: string, session: MockInterviewSession): void {
    if (!this.mockSessions[userId]) {
      this.mockSessions[userId] = [];
    }
    const idx = this.mockSessions[userId].findIndex(s => s.id === session.id);
    if (idx >= 0) {
      this.mockSessions[userId][idx] = session;
    } else {
      this.mockSessions[userId].push(session);
    }
  }

  // Get Default Roadmap
  public getRoadmap(): LearningRoadmap {
    return this.defaultRoadmap;
  }

  // Get Admin Analytics
  public getAdminAnalytics(): AdminAnalytics {
    return this.adminAnalytics;
  }
}

export const db = new DatabaseStore();
