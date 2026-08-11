export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  college: string;
  degree: string;
  branch: string;
  cgpa: number;
  graduationYear: number;
  technicalSkills: string[];
  programmingLanguages: string[];
  projects: Project[];
  internships: Internship[];
  certifications: Certification[];
  preferredRole: string;
  preferredLocation: string;
  avatarUrl?: string;
  readinessScore: number;
  atsScore: number;
}

export interface ResumeAnalysis {
  atsScore: number;
  skillsExtracted: string[];
  educationFound: string;
  projectsCount: number;
  internshipsCount: number;
  certificationsCount: number;
  weakSections: string[];
  improvementSuggestions: string[];
  atsKeywordsMatched: string[];
  summary: string;
}

export interface JobMatchAnalysis {
  jobTitle: string;
  companyName: string;
  matchPercentage: number;
  matchingSkills: string[];
  missingSkills: string[];
  relevantExperience: string;
  recommendedSkillsToLearn: string[];
  aiApplicationInsight: string;
}

export interface SkillCategory {
  strong: string[];
  average: string[];
  weak: string[];
  missing: string[];
}

export interface RoadmapWeek {
  weekNumber: number;
  topic: string;
  focusArea: string;
  description: string;
  tasks: string[];
  completed: boolean;
}

export interface LearningRoadmap {
  targetRole: string;
  weeks: RoadmapWeek[];
  totalDurationWeeks: number;
}

export interface InterviewQuestion {
  id: string;
  questionNumber: number;
  category: 'Technical' | 'HR' | 'Project';
  questionText: string;
  userAnswer?: string;
  aiEvaluation?: {
    score: number;
    feedback: string;
    keyMistakes: string[];
    suggestedAnswer: string;
  };
}

export interface MockInterviewSession {
  id: string;
  studentId: string;
  targetRole: string;
  interviewerName: string;
  interviewerTitle: string;
  overallScore: number;
  confidenceScore: number;
  pacingWpm: number;
  status: 'active' | 'completed';
  questions: InterviewQuestion[];
  currentQuestionIndex: number;
  createdAt: string;
}

export interface DSATopic {
  topic: string;
  solved: number;
  total: number;
  percentage: number;
  level: 'Strong' | 'Average' | 'Weak';
}

export interface DSAProgress {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  topics: DSATopic[];
}

export interface JobRecommendation {
  id: string;
  roleTitle: string;
  companyName: string;
  companyLogoUrl?: string;
  location: string;
  salaryRange: string;
  matchPercentage: number;
  requiredSkills: string[];
  missingSkills: string[];
  prepRecommendations: string;
  postedDate: string;
  isSaved?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: string;
}

export interface TalentToWatch {
  id: string;
  name: string;
  major: string;
  aiScore: number;
  status: 'Interviewing' | 'Offer Received' | 'Seeking';
  avatarUrl: string;
}

export interface TopHiringCompany {
  name: string;
  domain: string;
  hires: number;
}

export interface AdminAnalytics {
  totalStudents: number;
  averageReadinessScore: number;
  placementRatePercentage: number;
  readinessDistribution: {
    beginner: number;
    novice: number;
    intermediate: number;
    advanced: number;
    expert: number;
  };
  mostCommonSkills: { skill: string; count: number }[];
  mostCommonTargetRoles: { role: string; count: number }[];
  topSkillGaps: { skill: string; gapCount: number }[];
  topHiringCompanies: TopHiringCompany[];
  topTalents: TalentToWatch[];
}
