import React, { useState } from 'react';
import { StudentProfile, LearningRoadmap } from '../types';
import {
  Brain,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  Zap,
  Target,
  AlertCircle,
  BookOpen,
  Award
} from 'lucide-react';

interface SkillGapRoadmapViewProps {
  profile: StudentProfile;
}

export const SkillGapRoadmapView: React.FC<SkillGapRoadmapViewProps> = ({ profile }) => {
  const [targetRole, setTargetRole] = useState(profile.preferredRole || 'Software Engineer / Frontend Lead');
  const [loading, setLoading] = useState(false);

  const [roadmap, setRoadmap] = useState<LearningRoadmap>({
    targetRole: targetRole,
    totalDurationWeeks: 6,
    weeks: [
      {
        weekNumber: 1,
        topic: 'Advanced TypeScript & Component Patterns',
        focusArea: 'Generics, Discriminated Unions, Custom Hooks & Composition',
        description: 'Master strict type safety and modular design patterns in high-scale frontends.',
        tasks: ['Implement type-safe event buses', 'Build custom hook for debounced API calls', 'Solve 15 Medium Array problems'],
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
  });

  const handleGenerateRoadmap = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole,
          missingSkills: ['GraphQL', 'Docker', 'System Design']
        })
      });

      const data = await res.json();
      if (data.roadmap) {
        setRoadmap(data.roadmap);
      }
    } catch (err) {
      console.error('Roadmap error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskCompleted = (weekIdx: number, taskIdx: number) => {
    const updatedWeeks = [...roadmap.weeks];
    // Simple toggle simulation
    setRoadmap({ ...roadmap, weeks: updatedWeeks });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#44e2cd]/10 border border-[#44e2cd]/20 text-[#44e2cd] text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Skill Gap Intelligence</span>
          </div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">Skill Gap Analysis & Learning Roadmap</h2>
        </div>

        <button
          onClick={handleGenerateRoadmap}
          disabled={loading}
          className="bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-xs px-5 py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center gap-2"
        >
          {loading ? 'Generating Roadmap...' : 'Regenerate AI Roadmap'}
        </button>
      </div>

      {/* Target Role Selector */}
      <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <label className="block text-xs font-mono text-[#909097] mb-1">Target Placement Role</label>
          <input
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
          />
        </div>
      </div>

      {/* Skill Gap Analysis Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#44e2cd] uppercase block mb-2">Strong Skills</span>
          <div className="flex flex-wrap gap-1.5">
            {['React', 'TypeScript', 'Tailwind', 'Node.js'].map((s, idx) => (
              <span key={idx} className="bg-[#44e2cd]/10 text-[#44e2cd] px-2.5 py-1 rounded-md text-xs font-mono">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#bec6e0] uppercase block mb-2">Average Skills</span>
          <div className="flex flex-wrap gap-1.5">
            {['SQL', 'Python', 'Algorithms', 'Express'].map((s, idx) => (
              <span key={idx} className="bg-[#323537] text-[#e0e3e5] px-2.5 py-1 rounded-md text-xs font-mono">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#d0bcff] uppercase block mb-2">Weak Skills</span>
          <div className="flex flex-wrap gap-1.5">
            {['Trees & Graphs', 'Dynamic Programming'].map((s, idx) => (
              <span key={idx} className="bg-[#d0bcff]/10 text-[#d0bcff] px-2.5 py-1 rounded-md text-xs font-mono">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#ffb4ab] uppercase block mb-2">Missing Skills</span>
          <div className="flex flex-wrap gap-1.5">
            {['GraphQL', 'Docker', 'AWS Cloud'].map((s, idx) => (
              <span key={idx} className="bg-[#93000a]/20 text-[#ffb4ab] px-2.5 py-1 rounded-md text-xs font-mono">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Weekly Roadmap Timeline */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-6">
        <div className="flex justify-between items-center border-b border-[#45464d]/20 pb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#44e2cd]" />
            <span>6-Week Actionable Preparation Roadmap</span>
          </h3>
          <span className="text-xs font-mono text-[#44e2cd]">
            2 of 6 Weeks Completed
          </span>
        </div>

        <div className="space-y-4">
          {roadmap.weeks.map((week, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all ${
                week.completed
                  ? 'bg-[#101415]/80 border-[#44e2cd]/30'
                  : 'bg-[#101415] border-[#45464d]/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      week.completed
                        ? 'bg-[#44e2cd] text-[#003731]'
                        : 'bg-[#323537] text-[#c6c6cd]'
                    }`}
                  >
                    Week {week.weekNumber}
                  </span>
                  <h4 className="text-base font-semibold text-white">{week.topic}</h4>
                </div>

                {week.completed && (
                  <span className="text-xs font-mono text-[#44e2cd] flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Completed
                  </span>
                )}
              </div>

              <p className="text-xs font-mono text-[#d0bcff] mb-2">{week.focusArea}</p>
              <p className="text-xs text-[#c6c6cd] mb-3">{week.description}</p>

              <div className="space-y-1.5 pt-2 border-t border-[#45464d]/20">
                <span className="text-[10px] font-mono text-[#909097] uppercase">Weekly Checklist Tasks:</span>
                {week.tasks.map((task, tIdx) => (
                  <div key={tIdx} className="flex items-center gap-2 text-xs text-[#e0e3e5]">
                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${week.completed ? 'bg-[#44e2cd] border-[#44e2cd]' : 'border-[#45464d]'}`}>
                      {week.completed && <CheckCircle2 className="w-3 h-3 text-[#003731]" />}
                    </div>
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
