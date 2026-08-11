import React from 'react';
import { StudentProfile, JobRecommendation } from '../types';
import {
  TrendingUp,
  Calendar,
  Building2,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Brain
} from 'lucide-react';

interface StudentDashboardProps {
  profile: StudentProfile;
  jobs: JobRecommendation[];
  onNavigate: (view: string) => void;
  onSelectJob: (job: JobRecommendation) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  profile,
  jobs,
  onNavigate,
  onSelectJob
}) => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Welcome Greeting Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#e0e3e5] tracking-tight">
          Welcome back, {profile.name.split(' ')[0]}.
        </h2>
        <p className="text-sm sm:text-base text-[#c6c6cd] mt-1">
          Here is your placement readiness intelligence overview for today.
        </p>
      </div>

      {/* Hero Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Readiness Score Hero Card (Spans 2 columns on lg) */}
        <div className="lg:col-span-2 bg-[#272a2c] rounded-2xl p-6 border border-[#45464d]/30 shadow-[0px_10px_30px_rgba(0,0,0,0.4)] relative overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 bg-gradient-to-br from-[#44e2cd]/10 to-[#9162fc]/10 backdrop-blur-[12px] pointer-events-none"></div>

          <div className="relative z-10 flex justify-between items-start mb-8">
            <div>
              <h3 className="text-lg font-medium text-[#e0e3e5]">AI Placement Readiness</h3>
              <p className="text-[11px] font-mono uppercase text-[#c6c6cd] tracking-wider mt-0.5">
                Composite Candidate Benchmark
              </p>
            </div>
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#44e2cd] to-[#d0bcff] px-3 py-1 rounded-full text-[#0f172a] text-xs font-bold font-mono shadow-[0_0_15px_rgba(68,226,205,0.3)]">
              <TrendingUp className="w-3.5 h-3.5" /> Top 5% Candidate
            </span>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl sm:text-6xl font-extrabold text-[#44e2cd] tracking-tight font-sans">
                {profile.readinessScore || 94}%
              </span>
            </div>

            <div className="w-full max-w-md h-3 bg-[#1d2022] rounded-full mb-2 overflow-hidden border border-[#45464d]/20">
              <div
                className="h-full bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(68,226,205,0.6)]"
                style={{ width: `${profile.readinessScore || 94}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Upcoming Action Card */}
        <div className="bg-[#272a2c] rounded-2xl p-6 border border-[#45464d]/30 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[#d0bcff]/5 backdrop-blur-[12px] pointer-events-none"></div>

          <div className="relative z-10 flex justify-between items-start mb-4">
            <h3 className="text-base font-semibold text-[#e0e3e5]">Upcoming Action</h3>
            <Calendar className="w-5 h-5 text-[#d0bcff]" />
          </div>

          <div className="relative z-10 bg-[#191c1e] rounded-xl p-4 border border-[#45464d]/30 mb-4">
            <p className="text-xs font-mono text-[#d0bcff] mb-1">2:00 PM Today</p>
            <p className="text-sm font-semibold text-white">AI Mock Interview Round</p>
            <p className="text-xs font-mono text-[#c6c6cd] mt-1">Focus: System Design & React State</p>
          </div>

          <button
            onClick={() => onNavigate('interview')}
            className="relative z-10 w-full bg-[#44e2cd] text-[#003731] font-bold text-sm py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Prepare Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Suggested Job Matches Carousel */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-[#e0e3e5]">Suggested Job Matches</h3>
          <button
            onClick={() => onNavigate('jobs')}
            className="text-xs font-mono text-[#44e2cd] hover:underline uppercase flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.slice(0, 3).map((job) => (
            <div
              key={job.id}
              className="bg-[#1d2022] hover:bg-[#272a2c] rounded-2xl p-5 border border-[#45464d]/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1.5 shrink-0 shadow-sm">
                    {job.companyLogoUrl ? (
                      <img src={job.companyLogoUrl} alt={job.companyName} className="w-full h-full object-contain" />
                    ) : (
                      <Building2 className="w-5 h-5 text-[#101415]" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white truncate">{job.roleTitle}</p>
                    <p className="text-xs font-mono text-[#c6c6cd]">{job.companyName}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#323537] px-2.5 py-1 rounded text-xs text-[#c6c6cd]">
                    {job.location}
                  </span>
                  <span className="bg-[#44e2cd]/10 text-[#44e2cd] border border-[#44e2cd]/20 px-2.5 py-1 rounded text-xs font-mono font-semibold">
                    {job.matchPercentage}% Match
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onSelectJob(job);
                  onNavigate('job-analyzer');
                }}
                className="w-full bg-transparent border border-[#45464d]/50 text-white font-medium text-xs py-2 rounded-xl hover:bg-[#323537] transition-colors"
              >
                View Match Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Growth Section */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-[#e0e3e5]">Skill Growth & Proficiency</h3>
          <span className="text-xs font-mono text-[#d0bcff]">Target Role: {profile.preferredRole}</span>
        </div>

        <div className="space-y-5">
          {[
            { name: 'Python & Data Structures', level: 'Advanced', percent: 85, color: 'bg-[#d0bcff]' },
            { name: 'System Architecture & Design', level: 'Intermediate', percent: 60, color: 'bg-[#44e2cd]' },
            { name: 'React & Frontend State Management', level: 'Developing', percent: 40, color: 'bg-[#909097]' }
          ].map((skill, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1.5 text-xs">
                <span className="text-[#e0e3e5] font-medium">{skill.name}</span>
                <span className="font-mono text-[#d0bcff]">{skill.level}</span>
              </div>
              <div className="w-full h-2 bg-[#323537] rounded-full overflow-hidden">
                <div
                  className={`h-full ${skill.color} rounded-full transition-all duration-700`}
                  style={{ width: `${skill.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
