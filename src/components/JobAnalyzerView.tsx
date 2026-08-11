import React, { useState } from 'react';
import { JobMatchAnalysis, StudentProfile, JobRecommendation } from '../types';
import {
  Sparkles,
  ArrowLeft,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Bookmark,
  Zap,
  TrendingUp,
  Brain
} from 'lucide-react';

interface JobAnalyzerViewProps {
  profile: StudentProfile;
  selectedJob?: JobRecommendation | null;
  onBack?: () => void;
}

export const JobAnalyzerView: React.FC<JobAnalyzerViewProps> = ({
  profile,
  selectedJob,
  onBack
}) => {
  const [jobTitle, setJobTitle] = useState(selectedJob?.roleTitle || 'Senior Frontend Developer');
  const [companyName, setCompanyName] = useState(selectedJob?.companyName || 'Acme Tech Corp');
  const [jdText, setJdText] = useState(
    selectedJob?.prepRecommendations
      ? `We are looking for a Senior Frontend Developer proficient in React, TypeScript, state management (Redux/Zustand), and web performance optimization. Experience with GraphQL API integration is a major plus.`
      : `Job Description for Senior Frontend Developer at Acme Tech Corp:
- 3+ years experience building production React applications.
- Strong proficiency in TypeScript, modern state management (Zustand/Redux), and RESTful APIs.
- Familiarity with GraphQL schemas, queries, and mutations.
- Deep understanding of browser rendering pipelines, Web Vitals, and Lighthouse audit metrics.`
  );

  const [loading, setLoading] = useState(false);
  const [matchResult, setMatchResult] = useState<JobMatchAnalysis | null>({
    jobTitle: jobTitle,
    companyName: companyName,
    matchPercentage: selectedJob?.matchPercentage || 88,
    matchingSkills: ['React & Ecosystem', 'TypeScript', 'State Management (Redux/Zustand)'],
    missingSkills: ['GraphQL', 'Web Performance Optimization'],
    relevantExperience: '4+ years experience detected in React 18 component architectures and TypeScript.',
    recommendedSkillsToLearn: ['GraphQL Query Optimization', 'Lighthouse & Core Web Vitals Auditing'],
    aiApplicationInsight:
      'To maximize your chances, emphasize your TypeScript migration project from your last role. Acme Tech is currently scaling their frontend architecture and values candidates who have handled complex state management transitions. Consider adding a brief cover note addressing your willingness to quickly upskill in GraphQL.'
  });

  const handleAnalyzeJD = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/analyze-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle,
          companyName,
          jobDescription: jdText
        })
      });

      const data = await res.json();
      if (data.matchAnalysis) {
        setMatchResult(data.matchAnalysis);
      }
    } catch (err) {
      console.error('JD analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in pb-12">
      {/* Top Bar Navigation */}
      <div className="flex justify-between items-center border-b border-[#45464d]/30 pb-4">
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-mono text-[#44e2cd] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
        ) : (
          <div className="text-xs font-mono text-[#909097]">Job Match Intelligence • Gemini AI</div>
        )}

        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#44e2cd]" />
          <span className="text-xs font-mono text-[#44e2cd]">Job Description Matcher</span>
        </div>
      </div>

      {/* Input / Custom JD Analyzer Form */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#44e2cd]" />
          <span>Paste Target Job Description</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Target Job Title</label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-[#909097] mb-1">Job Description Text</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            rows={4}
            className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl p-3 text-xs font-mono text-white focus:border-[#44e2cd] outline-none"
          />
        </div>

        <button
          onClick={handleAnalyzeJD}
          disabled={loading}
          className="bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-xs px-6 py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center gap-2"
        >
          {loading ? 'Analyzing Job Match...' : 'Calculate AI Match Score'}
        </button>
      </div>

      {/* Hero Match Details Display (Matching Screenshot 3) */}
      {matchResult && (
        <div className="space-y-6 pt-4">
          {/* Job Title Header Card */}
          <section className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-[#1d2022] p-6 rounded-2xl border border-[#45464d]/30">
            <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center border border-[#45464d]/30 overflow-hidden shrink-0">
              <Building2 className="w-8 h-8 text-[#44e2cd]" />
            </div>

            <div className="flex-1">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#03c6b2]/20 text-[#44e2cd] font-mono text-xs border border-[#44e2cd]/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  AI MATCHED
                </span>
                <span className="text-[#c6c6cd] font-mono text-xs">{matchResult.companyName}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-white">{matchResult.jobTitle}</h1>

              <div className="flex flex-wrap gap-4 mt-3 text-[#c6c6cd] text-xs font-mono">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#44e2cd]" /> San Francisco, CA (Hybrid)
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-[#44e2cd]" /> $150k - $180k
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#44e2cd]" /> Posted 2 days ago
                </div>
              </div>
            </div>
          </section>

          {/* Bento Breakdown Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Match Score Gauge Card */}
            <div className="md:col-span-4 bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#44e2cd]/10 rounded-full blur-2xl"></div>

              <h2 className="text-base font-semibold text-white mb-1">Match Score</h2>
              <p className="text-xs text-[#909097] mb-6">Based on your profile & skills</p>

              <div className="relative w-36 h-36 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#323537" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#44e2cd"
                    strokeWidth="8"
                    strokeDasharray="263.8"
                    strokeDashoffset={263.8 - (263.8 * matchResult.matchPercentage) / 100}
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_12px_rgba(68,226,205,0.8)] transition-all duration-1000"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-[#44e2cd] font-mono leading-none">
                    {matchResult.matchPercentage}
                  </span>
                  <span className="text-xs font-mono text-[#44e2cd]">%</span>
                </div>
              </div>

              <div className="text-xs font-mono text-[#44e2cd] uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#44e2cd] animate-ping"></span>
                HIGHLY COMPATIBLE
              </div>
            </div>

            {/* Skills You Have & Skills to Improve */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Skills You Have */}
              <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#45464d]/20">
                  <CheckCircle2 className="w-5 h-5 text-[#44e2cd]" />
                  <h3 className="text-sm font-semibold text-white">Skills You Have</h3>
                </div>

                <ul className="space-y-3.5">
                  {matchResult.matchingSkills.map((sk, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#e0e3e5]">
                      <CheckCircle2 className="w-4 h-4 text-[#44e2cd] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">{sk}</div>
                        <div className="text-[10px] text-[#909097] mt-0.5">Strong match with job requirements</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills to Improve */}
              <div className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#45464d]/20">
                  <TrendingUp className="w-5 h-5 text-[#d0bcff]" />
                  <h3 className="text-sm font-semibold text-white">Skills to Improve</h3>
                </div>

                <ul className="space-y-3.5">
                  {matchResult.missingSkills.map((ms, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#e0e3e5]">
                      <AlertTriangle className="w-4 h-4 text-[#d0bcff] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">{ms}</div>
                        <div className="text-[10px] text-[#909097] mt-0.5">Required for role. Suggesting crash course.</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AI Application Insights Card */}
            <div className="md:col-span-12 bg-[#1d2022]/80 backdrop-blur-xl rounded-2xl border border-[#d0bcff]/30 p-6 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#101415] border border-[#45464d]/40 text-xs font-mono text-[#d0bcff]">
                <Brain className="w-4 h-4 text-[#d0bcff]" />
                <span>AI Application Insights</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">Optimize Your Approach</h3>
              <p className="text-xs sm:text-sm text-[#c6c6cd] leading-relaxed">
                {matchResult.aiApplicationInsight}
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex justify-end gap-3 pt-2">
            <button className="px-6 py-2.5 rounded-xl border border-[#45464d]/50 text-white font-mono text-xs hover:bg-[#323537] transition-colors flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#909097]" />
              <span>Save Match</span>
            </button>

            <button className="px-8 py-2.5 rounded-xl bg-[#44e2cd] text-[#003731] font-bold text-xs shadow-[0_0_15px_rgba(68,226,205,0.3)] hover:shadow-[0_0_25px_rgba(68,226,205,0.5)] transition-all flex items-center gap-2 active:scale-95">
              <Send className="w-4 h-4" />
              <span>Quick Apply</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
