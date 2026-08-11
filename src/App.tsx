import React, { useState, useEffect } from 'react';
import { User, StudentProfile, JobRecommendation, AdminAnalytics } from './types';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { StudentDashboard } from './components/StudentDashboard';
import { ProfileView } from './components/ProfileView';
import { ResumeAnalyzerView } from './components/ResumeAnalyzerView';
import { JobAnalyzerView } from './components/JobAnalyzerView';
import { SkillGapRoadmapView } from './components/SkillGapRoadmapView';
import { MockInterviewView } from './components/MockInterviewView';
import { DSATrackerView } from './components/DSATrackerView';
import { JobRecommendationsView } from './components/JobRecommendationsView';
import { CareerAssistantChat } from './components/CareerAssistantChat';
import { AdminDashboardView } from './components/AdminDashboardView';

export function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>({
    id: 'usr-alex',
    name: 'Alex Rivers',
    email: 'alex@college.edu',
    role: 'student',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA'
  });

  const [profile, setProfile] = useState<StudentProfile>({
    id: 'usr-alex',
    name: 'Alex Rivers',
    email: 'alex@college.edu',
    college: 'Apex Institute of Technology',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering',
    cgpa: 8.92,
    graduationYear: 2026,
    technicalSkills: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'Docker', 'AWS'],
    programmingLanguages: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
    projects: [
      {
        id: 'p-1',
        title: 'Distributed System Monitoring Dashboard',
        description: 'Real-time microservices telemetric visualizer processing 10k events/sec using WebSockets.',
        techStack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind CSS']
      },
      {
        id: 'p-2',
        title: 'AI Code Review Assistant',
        description: 'Integrated Gemini API for automated pull request vulnerability scanning.',
        techStack: ['Python', 'Gemini API', 'FastAPI', 'Docker']
      }
    ],
    internships: [
      {
        id: 'i-1',
        company: 'TechCorp Solutions',
        role: 'Frontend Engineering Intern',
        duration: '3 Months (May 2025 - Aug 2025)',
        description: 'Migrated legacy Angular components to React 18, improving page load speeds by 38%.'
      }
    ],
    certifications: [
      { id: 'c-1', title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: 2025 },
      { id: 'c-2', title: 'Meta Front-End Developer Professional Certificate', issuer: 'Coursera / Meta', year: 2024 }
    ],
    preferredRole: 'Software Engineer / Frontend Lead',
    preferredLocation: 'San Francisco, CA / Hybrid',
    readinessScore: 94,
    atsScore: 88
  });

  const [jobs, setJobs] = useState<JobRecommendation[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobRecommendation | null>(null);
  const [adminAnalytics, setAdminAnalytics] = useState<AdminAnalytics | null>(null);

  // Fetch initial profile, jobs, and admin analytics from Express REST API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, jobsRes, adminRes] = await Promise.all([
          fetch('/api/profile'),
          fetch('/api/jobs/recommended'),
          fetch('/api/admin/analytics')
        ]);

        if (profileRes.ok) {
          const data = await profileRes.json();
          if (data.profile) setProfile(data.profile);
        }

        if (jobsRes.ok) {
          const data = await jobsRes.json();
          if (data.jobs) setJobs(data.jobs);
        }

        if (adminRes.ok) {
          const data = await adminRes.json();
          if (data.analytics) setAdminAnalytics(data.analytics);
        }
      } catch (err) {
        console.error('API load error:', err);
      }
    };

    fetchData();
  }, []);

  const handleSaveProfile = async (updated: Partial<StudentProfile>) => {
    const newProfile = { ...profile, ...updated };
    setProfile(newProfile);

    try {
      await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {
      console.error('Failed to save profile:', err);
    }
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen bg-[#101415] text-[#e0e3e5] font-sans antialiased selection:bg-[#44e2cd] selection:text-[#003731] overflow-x-hidden">
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthOpen(true)}
        readinessScore={profile.readinessScore}
      />

      <main className={`pt-20 px-4 sm:px-8 pb-20 max-w-full overflow-x-hidden transition-all duration-300 ${currentView !== 'landing' ? 'md:ml-72' : ''}`}>
        {currentView === 'landing' && (
          <LandingPage
            onGetStarted={() => setCurrentView('dashboard')}
            onOpenAdmin={() => {
              if (user?.role === 'admin') {
                setCurrentView('admin');
              } else {
                setIsAuthOpen(true);
              }
            }}
          />
        )}

        {currentView === 'dashboard' && (
          <StudentDashboard
            profile={profile}
            jobs={jobs}
            onNavigate={(view) => setCurrentView(view)}
            onSelectJob={(job) => setSelectedJob(job)}
          />
        )}

        {currentView === 'profile' && (
          <ProfileView profile={profile} onSaveProfile={handleSaveProfile} />
        )}

        {currentView === 'resume' && (
          <ResumeAnalyzerView
            profile={profile}
            onAnalysisComplete={(atsScore) => {
              setProfile((prev) => ({ ...prev, atsScore }));
            }}
          />
        )}

        {currentView === 'job-analyzer' && (
          <JobAnalyzerView
            profile={profile}
            selectedJob={selectedJob}
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'skill-gap' && <SkillGapRoadmapView profile={profile} />}

        {currentView === 'interview' && <MockInterviewView profile={profile} />}

        {currentView === 'dsa' && <DSATrackerView profile={profile} />}

        {currentView === 'jobs' && (
          <JobRecommendationsView
            jobs={jobs}
            profile={profile}
            onSelectJob={(job) => {
              setSelectedJob(job);
              setCurrentView('job-analyzer');
            }}
          />
        )}

        {currentView === 'chat' && <CareerAssistantChat profile={profile} />}

        {currentView === 'admin' && (
          <AdminDashboardView
            analytics={
              adminAnalytics || {
                totalStudents: 450,
                avgReadinessScore: 76.5,
                placementRate: 78.0,
                readinessDistribution: { high: 45, medium: 35, low: 20 },
                topTalents: [
                  { name: 'Alex Rivers', branch: 'B.Tech CSE', cgpa: 8.92, skills: ['React', 'TypeScript', 'Docker'], score: 94 },
                  { name: 'Sarah Lin', branch: 'B.Tech IT', cgpa: 9.15, skills: ['Python', 'Machine Learning', 'SQL'], score: 92 },
                  { name: 'David Kim', branch: 'B.Tech ECE', cgpa: 8.75, skills: ['C++', 'Embedded Systems', 'Algorithms'], score: 89 }
                ],
                topCompanies: [
                  { name: 'Google', roles: 12, avgSalary: '$165k' },
                  { name: 'Meta', roles: 8, avgSalary: '$160k' },
                  { name: 'Amazon', roles: 15, avgSalary: '$150k' }
                ]
              }
            }
          />
        )}
      </main>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
