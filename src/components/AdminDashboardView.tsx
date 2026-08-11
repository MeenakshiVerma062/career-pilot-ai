import React, { useState } from 'react';
import { AdminAnalytics } from '../types';
import {
  TrendingUp,
  Users,
  Building2,
  Award,
  Download,
  Database,
  BarChart3,
  Search,
  CheckCircle2,
  X,
  FileCode
} from 'lucide-react';

interface AdminDashboardViewProps {
  analytics: AdminAnalytics;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ analytics }) => {
  const [showSqlModal, setShowSqlModal] = useState(false);
  const [sqlSchema, setSqlSchema] = useState('');
  const [copied, setCopied] = useState(false);

  const fetchSqlSchema = async () => {
    try {
      const res = await fetch('/api/schema.sql');
      const text = await res.text();
      setSqlSchema(text);
      setShowSqlModal(true);
    } catch (err) {
      console.error('Failed to load SQL schema:', err);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d0bcff]/10 border border-[#d0bcff]/20 text-[#d0bcff] text-xs font-mono mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Placement Officer & Admin Intelligence</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#e0e3e5]">College Campus Placement Analytics</h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchSqlSchema}
            className="bg-[#1d2022] hover:bg-[#323537] text-[#44e2cd] border border-[#44e2cd]/30 font-mono text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
          >
            <Database className="w-4 h-4" />
            <span>View MySQL DDL Schema</span>
          </button>
        </div>
      </div>

      {/* Top Stat Cards (Matching Screenshot 2) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-mono text-[#909097] uppercase">Campus Placement Rate</span>
            <span className="flex items-center gap-1 text-xs text-[#44e2cd] bg-[#44e2cd]/10 px-2 py-0.5 rounded font-mono">
              <TrendingUp className="w-3 h-3" /> +4.2%
            </span>
          </div>
          <div className="text-4xl font-extrabold text-white font-mono">{analytics.placementRate}%</div>
          <p className="text-[11px] text-[#c6c6cd] mt-2">Overall cohort placement conversion</p>
        </div>

        <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#909097] uppercase">Registered Students</span>
          <div className="text-4xl font-extrabold text-white font-mono mt-3">{analytics.totalStudents}</div>
          <p className="text-[11px] text-[#c6c6cd] mt-2">B.Tech 2026 Batch</p>
        </div>

        <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#909097] uppercase">Avg Readiness Score</span>
          <div className="text-4xl font-extrabold text-[#44e2cd] font-mono mt-3">{analytics.avgReadinessScore}%</div>
          <p className="text-[11px] text-[#c6c6cd] mt-2">Based on Gemini evaluation</p>
        </div>

        <div className="bg-[#1d2022] rounded-2xl p-5 border border-[#45464d]/30">
          <span className="text-xs font-mono text-[#909097] uppercase">Partner Hiring Drives</span>
          <div className="text-4xl font-extrabold text-[#d0bcff] font-mono mt-3">28</div>
          <p className="text-[11px] text-[#c6c6cd] mt-2">Active recruitment partners</p>
        </div>
      </div>

      {/* Cohort Readiness Distribution Bar Chart */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#44e2cd]" />
          <span>Cohort Placement Readiness Distribution</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#101415] p-5 rounded-xl border border-[#44e2cd]/30 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono text-[#44e2cd] uppercase">High Readiness (80-100%)</span>
              <span className="text-xl font-bold text-[#44e2cd] font-mono">{analytics.readinessDistribution.high}%</span>
            </div>
            <div className="w-full h-2 bg-[#323537] rounded-full overflow-hidden">
              <div className="h-full bg-[#44e2cd] rounded-full" style={{ width: `${analytics.readinessDistribution.high}%` }}></div>
            </div>
            <p className="text-[11px] text-[#909097]">Ready for Tier 1 product companies</p>
          </div>

          <div className="bg-[#101415] p-5 rounded-xl border border-[#d0bcff]/30 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono text-[#d0bcff] uppercase">Medium Readiness (60-80%)</span>
              <span className="text-xl font-bold text-[#d0bcff] font-mono">{analytics.readinessDistribution.medium}%</span>
            </div>
            <div className="w-full h-2 bg-[#323537] rounded-full overflow-hidden">
              <div className="h-full bg-[#d0bcff] rounded-full" style={{ width: `${analytics.readinessDistribution.medium}%` }}></div>
            </div>
            <p className="text-[11px] text-[#909097]">Requires targeted roadmap tuning</p>
          </div>

          <div className="bg-[#101415] p-5 rounded-xl border border-[#ffb4ab]/30 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono text-[#ffb4ab] uppercase">Needs Support (&lt;60%)</span>
              <span className="text-xl font-bold text-[#ffb4ab] font-mono">{analytics.readinessDistribution.low}%</span>
            </div>
            <div className="w-full h-2 bg-[#323537] rounded-full overflow-hidden">
              <div className="h-full bg-[#ffb4ab] rounded-full" style={{ width: `${analytics.readinessDistribution.low}%` }}></div>
            </div>
            <p className="text-[11px] text-[#909097]">Assigned mandatory mock sessions</p>
          </div>
        </div>
      </div>

      {/* Top Talents Table */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-[#d0bcff]" />
            <span>Top Student Talents To Watch</span>
          </h3>
          <span className="text-xs font-mono text-[#909097]">Sorted by AI Readiness Score</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#45464d]/30 text-xs font-mono text-[#909097] uppercase">
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Degree & Branch</th>
                <th className="py-3 px-4">CGPA</th>
                <th className="py-3 px-4">Top Skills</th>
                <th className="py-3 px-4">Readiness Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#45464d]/20 text-xs">
              {analytics.topTalents.map((student, idx) => (
                <tr key={idx} className="hover:bg-[#272a2c] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white">{student.name}</td>
                  <td className="py-3.5 px-4 text-[#c6c6cd]">{student.branch}</td>
                  <td className="py-3.5 px-4 font-mono text-[#44e2cd]">{student.cgpa}</td>
                  <td className="py-3.5 px-4 text-[#c6c6cd]">{student.skills.join(', ')}</td>
                  <td className="py-3.5 px-4">
                    <span className="bg-[#44e2cd]/10 text-[#44e2cd] border border-[#44e2cd]/30 px-2.5 py-1 rounded font-mono font-bold">
                      {student.score}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MySQL Schema Exporter Modal */}
      {showSqlModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#1d2022] border border-[#45464d]/40 rounded-2xl w-full max-w-3xl p-6 relative shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-[#45464d]/30 pb-3">
              <div className="flex items-center gap-2">
                <FileCode className="w-5 h-5 text-[#44e2cd]" />
                <h3 className="text-base font-bold text-white">MySQL Database DDL Schema</h3>
              </div>
              <button onClick={() => setShowSqlModal(false)} className="text-[#909097] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#c6c6cd]">
              This MySQL schema file contains table structures for Users, Profiles, Resumes, Job Postings, Roadmaps, Mock Interviews, and Placement Analytics.
            </p>

            <pre className="bg-[#101415] border border-[#45464d]/30 rounded-xl p-4 text-xs font-mono text-[#44e2cd] overflow-y-auto flex-1 scrollbar-thin leading-relaxed">
              {sqlSchema}
            </pre>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={handleCopySql}
                className="bg-[#44e2cd] text-[#003731] font-bold text-xs px-5 py-2.5 rounded-xl hover:shadow-[0_0_15px_rgba(68,226,205,0.4)] transition-all flex items-center gap-2"
              >
                {copied ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                <span>{copied ? 'Copied SQL Script!' : 'Copy DDL Script'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
