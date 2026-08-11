import React from 'react';
import {
  Sparkles,
  TrendingUp,
  Brain,
  FileSearch,
  Target,
  Bot,
  Award,
  ArrowRight,
  ShieldCheck,
  Building2,
  GraduationCap,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onOpenAdmin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onOpenAdmin }) => {
  return (
    <div className="min-h-screen bg-[#101415] text-[#e0e3e5] pt-20 pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-6 pt-8 pb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d2022] border border-[#44e2cd]/30 text-[#44e2cd] text-xs font-mono shadow-[0_0_20px_rgba(68,226,205,0.15)]">
          <Sparkles className="w-4 h-4 text-[#44e2cd]" />
          <span>Next-Gen Placement Intelligence for College Students</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
          CareerPilot AI – Intelligent Placement Prediction & <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#44e2cd] via-[#d0bcff] to-[#9162fc]">Career System</span>
        </h1>

        <p className="text-lg text-[#c6c6cd] max-w-2xl mx-auto leading-relaxed">
          Analyze placement readiness, optimize resume ATS compatibility, bridge skill gaps, practice interactive AI mock interviews, and receive tailored job recommendations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={onGetStarted}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-sm hover:shadow-[0_0_30px_rgba(68,226,205,0.4)] transition-all flex items-center gap-2 active:scale-95"
          >
            <span>Launch Student Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenAdmin}
            className="px-6 py-3.5 rounded-xl bg-[#1d2022] hover:bg-[#323537] text-white border border-[#45464d]/50 font-medium text-sm transition-all flex items-center gap-2"
          >
            <Building2 className="w-4 h-4 text-[#d0bcff]" />
            <span>Placement Officer Portal</span>
          </button>
        </div>
      </div>

      {/* Hero Stats Card Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#44e2cd]/10 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-mono uppercase text-[#909097]">Placement Rate</span>
            <span className="flex items-center gap-1 text-xs text-[#44e2cd] bg-[#44e2cd]/10 px-2.5 py-1 rounded-full font-mono">
              <TrendingUp className="w-3.5 h-3.5" /> +4.2% YoY
            </span>
          </div>
          <div className="text-4xl font-bold text-white mb-2">78%</div>
          <p className="text-xs text-[#c6c6cd]">Cohort campus placement conversion rate tracked in real-time.</p>
        </div>

        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#d0bcff]/10 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-mono uppercase text-[#909097]">AI Interview Accuracy</span>
            <span className="text-xs text-[#d0bcff] bg-[#d0bcff]/10 px-2.5 py-1 rounded-full font-mono">
              Gemini 3.6
            </span>
          </div>
          <div className="text-4xl font-bold text-[#d0bcff] mb-2">94.8%</div>
          <p className="text-xs text-[#c6c6cd]">Real-time technical and STAR evaluation alignment.</p>
        </div>

        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-mono uppercase text-[#909097]">Average ATS Boost</span>
            <span className="text-xs text-[#44e2cd] bg-[#44e2cd]/10 px-2.5 py-1 rounded-full font-mono">
              +28 Score
            </span>
          </div>
          <div className="text-4xl font-bold text-[#44e2cd] mb-2">88 / 100</div>
          <p className="text-xs text-[#c6c6cd]">Average student resume score post AI optimization.</p>
        </div>
      </div>

      {/* Main Modules Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">System Core Modules</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'AI Resume Analyzer',
              desc: 'Upload PDF or paste resume text. Gemini AI parses skills, projects, missing sections, and generates an ATS compatibility score from 0-100.',
              icon: FileSearch,
              tag: 'ATS Optimization'
            },
            {
              title: 'Job Description Matcher',
              desc: 'Compare student profile against any target JD. Shows overall match %, matching skills, missing skills, and application insights.',
              icon: Target,
              tag: 'Role Alignment'
            },
            {
              title: 'Personalized Roadmap',
              desc: 'Automated 6-week study schedule addressing specific skill gaps for target job roles with weekly goals and tasks.',
              icon: Brain,
              tag: '6-Week Plan'
            },
            {
              title: 'AI Mock Interviewer',
              desc: 'Live interactive interviewer asking technical, HR, and project questions with live audio transcript, scoring, and mistakes breakdown.',
              icon: Bot,
              tag: 'Live Interview'
            },
            {
              title: 'DSA Practice Tracker',
              desc: 'Monitor solved LeetCode style problems across Easy, Medium, Hard and visualize weak topics (Arrays, Trees, DP, Graphs).',
              icon: Award,
              tag: 'DSA Analytics'
            },
            {
              title: 'AI Career Assistant',
              desc: 'Interactive chatbot answering custom student questions, Java interview preparation, and 30-day placement plans.',
              icon: Sparkles,
              tag: '24/7 Advisor'
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={onGetStarted}
                className="bg-[#1d2022] hover:bg-[#272a2c] rounded-2xl p-6 border border-[#45464d]/30 hover:border-[#44e2cd]/40 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#44e2cd]/10 text-[#44e2cd] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-[#44e2cd] bg-[#44e2cd]/10 px-2 py-1 rounded">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#44e2cd] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#c6c6cd] leading-relaxed mb-4">{item.desc}</p>
                </div>
                <div className="flex items-center text-xs font-semibold text-[#44e2cd] group-hover:translate-x-1 transition-transform">
                  <span>Explore Feature</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
