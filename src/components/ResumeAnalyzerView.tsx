import React, { useState } from 'react';
import { ResumeAnalysis, StudentProfile } from '../types';
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Award,
  Zap,
  Target
} from 'lucide-react';

interface ResumeAnalyzerViewProps {
  profile: StudentProfile;
  onAnalysisComplete: (score: number) => void;
}

export const ResumeAnalyzerView: React.FC<ResumeAnalyzerViewProps> = ({
  profile,
  onAnalysisComplete
}) => {
  const [resumeText, setResumeText] = useState(
    `ALEX RIVERS
Computer Science Senior • Apex Institute of Technology • CGPA: 8.92 / 10
Email: alex@college.edu • Preferred Role: Software Engineer / Frontend Developer

SUMMARY
Passionate B.Tech Computer Science student with hands-on experience building distributed systems and high-performance React frontends. Proficient in TypeScript, Node.js, Express, and Python.

TECHNICAL SKILLS
- Languages: TypeScript, JavaScript, Python, Java, SQL, C++
- Frameworks & Libraries: React 18, Node.js, Express, Tailwind CSS, Redux, Zustand, REST APIs
- Tools & Cloud: Git, Docker, Webpack, Vite, AWS S3

WORK EXPERIENCE
TechCorp Solutions — Frontend Engineering Intern (May 2025 – Aug 2025)
- Migrated legacy Angular components to React 18, improving page load speeds by 38% and reducing bundle sizes.
- Built reusable UI component system used across 4 internal web applications.
- Collaborated in agile 2-week sprints with senior engineers and product designers.

PROJECTS
1. Distributed System Monitoring Dashboard (React, WebSockets, Node.js)
   - Built a real-time microservices telemetric visualizer processing 10k events/sec using WebSockets.
2. AI Code Review Assistant (Python, Gemini API, FastAPI)
   - Integrated Gemini API for automated pull request vulnerability scanning and code suggestions.

CERTIFICATIONS & EDUCATION
- AWS Certified Cloud Practitioner (2025)
- Meta Front-End Developer Professional Certificate (2024)`
  );

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>({
    atsScore: profile.atsScore || 88,
    skillsExtracted: profile.technicalSkills,
    educationFound: 'B.Tech in Computer Science & Engineering (8.92 CGPA)',
    projectsCount: 2,
    internshipsCount: 1,
    certificationsCount: 2,
    weakSections: ['Missing quantify metrics in project #2', 'No explicit GraphQL mention'],
    improvementSuggestions: [
      'Add quantifiable impact metrics (e.g. reduced latency by 25%) to your AI Code Review Assistant project.',
      'Incorporate keywords for state management libraries (e.g., Zustand, Redux Toolkit) in the skills summary.',
      'Format month/year dates uniformly across all education and internship headers for parser reliability.'
    ],
    atsKeywordsMatched: ['React 18', 'TypeScript', 'Node.js', 'REST APIs', 'Docker', 'AWS'],
    summary: 'Strong technical profile with excellent engineering fundamentals for frontend and full-stack software engineer roles.'
  });

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole: profile.preferredRole
        })
      });

      const data = await res.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
        onAnalysisComplete(data.analysis.atsScore);
      }
    } catch (err) {
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setResumeText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#44e2cd]/10 border border-[#44e2cd]/20 text-[#44e2cd] text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini AI Resume Intelligence</span>
          </div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">AI Resume Analyzer & ATS Optimizer</h2>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-xs px-5 py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing Resume...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Run Gemini AI Analysis</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Resume Text / File Upload */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#44e2cd]" />
              <div>
                <h3 className="text-sm font-semibold text-white">Resume Document Text</h3>
                <p className="text-xs text-[#909097]">Paste raw text or upload a plain text/PDF file.</p>
              </div>
            </div>

            <label className="cursor-pointer bg-[#323537] hover:bg-[#45464d] text-white px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
              <input type="file" accept=".txt,.pdf,.doc,.docx" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={18}
            className="w-full bg-[#101415] border border-[#45464d]/40 rounded-2xl p-4 text-xs font-mono text-[#e0e3e5] focus:border-[#44e2cd] outline-none leading-relaxed scrollbar-thin"
            placeholder="Paste your resume contents here..."
          />
        </div>

        {/* Right Column: AI Analysis Output */}
        <div className="lg:col-span-6 space-y-6">
          {analysis && (
            <>
              {/* ATS Score Card */}
              <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0px_10px_30px_rgba(0,0,0,0.4)]">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-xs font-mono uppercase text-[#909097]">Overall ATS Compatibility Score</span>
                  <h3 className="text-xl font-bold text-white">Target: {profile.preferredRole}</h3>
                  <p className="text-xs text-[#c6c6cd]">{analysis.summary}</p>
                </div>

                <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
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
                      strokeDashoffset={263.8 - (263.8 * analysis.atsScore) / 100}
                      strokeLinecap="round"
                      className="drop-shadow-[0_0_8px_rgba(68,226,205,0.8)] transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-[#44e2cd] font-mono">{analysis.atsScore}</span>
                    <span className="text-[10px] font-mono text-[#909097]">/ 100</span>
                  </div>
                </div>
              </div>

              {/* Extracted Breakdown */}
              <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#d0bcff]" />
                  <span>Parsed Sections & Keywords</span>
                </h3>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-[#101415] p-3 rounded-xl border border-[#45464d]/30">
                    <span className="text-xl font-bold text-[#44e2cd] font-mono">{analysis.projectsCount}</span>
                    <p className="text-[10px] font-mono text-[#909097]">Projects</p>
                  </div>

                  <div className="bg-[#101415] p-3 rounded-xl border border-[#45464d]/30">
                    <span className="text-xl font-bold text-[#d0bcff] font-mono">{analysis.internshipsCount}</span>
                    <p className="text-[10px] font-mono text-[#909097]">Internships</p>
                  </div>

                  <div className="bg-[#101415] p-3 rounded-xl border border-[#45464d]/30">
                    <span className="text-xl font-bold text-[#44e2cd] font-mono">{analysis.certificationsCount}</span>
                    <p className="text-[10px] font-mono text-[#909097]">Certifications</p>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-[#909097] block mb-2">Extracted Technical Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.skillsExtracted.map((s, idx) => (
                      <span key={idx} className="bg-[#44e2cd]/10 text-[#44e2cd] border border-[#44e2cd]/20 px-2.5 py-1 rounded-md text-xs font-mono">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actionable Improvement Suggestions */}
              <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#ffb4ab]" />
                  <span>ATS Improvement Recommendations</span>
                </h3>

                <ul className="space-y-2.5 text-xs text-[#c6c6cd]">
                  {analysis.improvementSuggestions.map((sug, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 bg-[#101415] p-3 rounded-xl border border-[#45464d]/20">
                      <CheckCircle2 className="w-4 h-4 text-[#44e2cd] shrink-0 mt-0.5" />
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
