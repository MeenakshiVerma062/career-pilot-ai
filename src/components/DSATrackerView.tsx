import React, { useState } from 'react';
import { DSAProgress, StudentProfile } from '../types';
import {
  Code2,
  CheckCircle2,
  Plus,
  BarChart,
  Award,
  AlertTriangle,
  ArrowUpRight,
  Zap
} from 'lucide-react';

interface DSATrackerViewProps {
  profile: StudentProfile;
}

export const DSATrackerView: React.FC<DSATrackerViewProps> = ({ profile }) => {
  const [dsaStats, setDsaStats] = useState<DSAProgress>({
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
  });

  const [easyInput, setEasyInput] = useState(0);
  const [mediumInput, setMediumInput] = useState(0);
  const [hardInput, setHardInput] = useState(0);

  const handleAddPractice = (e: React.FormEvent) => {
    e.preventDefault();
    const newEasy = dsaStats.easySolved + Number(easyInput);
    const newMed = dsaStats.mediumSolved + Number(mediumInput);
    const newHard = dsaStats.hardSolved + Number(hardInput);
    const newTotal = newEasy + newMed + newHard;

    setDsaStats({
      ...dsaStats,
      easySolved: newEasy,
      mediumSolved: newMed,
      hardSolved: newHard,
      totalSolved: newTotal
    });

    setEasyInput(0);
    setMediumInput(0);
    setHardInput(0);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">DSA Practice & Problem Tracker</h2>
          <p className="text-xs text-[#c6c6cd] mt-0.5">
            Log your daily LeetCode/GeeksforGeeks practice to identify weak algorithm topics.
          </p>
        </div>
      </div>

      {/* Problem Solved Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30 text-center">
          <span className="text-xs font-mono text-[#909097] uppercase">Total Solved</span>
          <div className="text-3xl font-extrabold text-[#44e2cd] font-mono mt-1">{dsaStats.totalSolved}</div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30 text-center">
          <span className="text-xs font-mono text-[#44e2cd] uppercase">Easy</span>
          <div className="text-3xl font-extrabold text-white font-mono mt-1">{dsaStats.easySolved}</div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30 text-center">
          <span className="text-xs font-mono text-[#d0bcff] uppercase">Medium</span>
          <div className="text-3xl font-extrabold text-white font-mono mt-1">{dsaStats.mediumSolved}</div>
        </div>

        <div className="bg-[#1d2022] p-5 rounded-2xl border border-[#45464d]/30 text-center">
          <span className="text-xs font-mono text-[#ffb4ab] uppercase">Hard</span>
          <div className="text-3xl font-extrabold text-white font-mono mt-1">{dsaStats.hardSolved}</div>
        </div>
      </div>

      {/* Topic Mastery Progress Breakdown */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-5">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart className="w-5 h-5 text-[#44e2cd]" />
          <span>Topic Mastery Distribution</span>
        </h3>

        <div className="space-y-4">
          {dsaStats.topics.map((t, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1 text-xs">
                <span className="text-white font-semibold">{t.topic}</span>
                <span
                  className={`font-mono ${
                    t.level === 'Strong'
                      ? 'text-[#44e2cd]'
                      : t.level === 'Average'
                      ? 'text-[#d0bcff]'
                      : 'text-[#ffb4ab]'
                  }`}
                >
                  {t.percentage}% ({t.level})
                </span>
              </div>

              <div className="w-full h-2 bg-[#101415] rounded-full overflow-hidden border border-[#45464d]/20">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    t.level === 'Strong'
                      ? 'bg-[#44e2cd]'
                      : t.level === 'Average'
                      ? 'bg-[#d0bcff]'
                      : 'bg-[#ffb4ab]'
                  }`}
                  style={{ width: `${t.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Log Practice Form */}
      <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#44e2cd]" />
          <span>Log New Solved Problems</span>
        </h3>

        <form onSubmit={handleAddPractice} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Easy Solved</label>
            <input
              type="number"
              min="0"
              value={easyInput}
              onChange={(e) => setEasyInput(Number(e.target.value))}
              className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Medium Solved</label>
            <input
              type="number"
              min="0"
              value={mediumInput}
              onChange={(e) => setMediumInput(Number(e.target.value))}
              className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Hard Solved</label>
            <input
              type="number"
              min="0"
              value={hardInput}
              onChange={(e) => setHardInput(Number(e.target.value))}
              className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#44e2cd] text-[#003731] font-bold text-xs hover:shadow-[0_0_15px_rgba(68,226,205,0.4)] transition-all"
            >
              Update Tracker
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
