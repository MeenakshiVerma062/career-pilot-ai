import React from 'react';
import { User } from '../types';
import {
  User as UserIcon,
  Brain,
  History,
  Bookmark,
  Settings,
  LayoutDashboard,
  Mic,
  Briefcase,
  BarChart3,
  LogOut,
  FileText,
  Search,
  Code2,
  Compass,
  Bot,
  Database,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: User | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  readinessScore?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  user,
  onLogout,
  onOpenAuth,
  readinessScore = 94
}) => {
  const isStudent = !user || user.role === 'student';

  const navItems = isStudent
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: UserIcon },
        { id: 'resume', label: 'Resume Analyzer', icon: FileText },
        { id: 'job-analyzer', label: 'Job Matcher', icon: Search },
        { id: 'skill-gap', label: 'Skill Gap & Roadmap', icon: Compass },
        { id: 'interview', label: 'AI Mock Interview', icon: Mic },
        { id: 'dsa', label: 'DSA Practice Tracker', icon: Code2 },
        { id: 'jobs', label: 'Recommended Jobs', icon: Briefcase },
        { id: 'chat', label: 'AI Career Assistant', icon: Bot },
      ]
    : [
        { id: 'admin', label: 'Placement Analytics', icon: BarChart3 },
        { id: 'schema', label: 'MySQL Schema & DB', icon: Database },
      ];

  return (
    <>
      {/* Top App Bar (Fixed) */}
      <header className="bg-[#101415]/80 backdrop-blur-xl fixed top-0 left-0 w-full z-50 border-b border-[#45464d]/30 shadow-[0px_10px_30px_rgba(0,0,0,0.4)] flex justify-between items-center px-4 md:px-8 h-16">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView(isStudent ? 'dashboard' : 'admin')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#44e2cd] to-[#9162fc] flex items-center justify-center p-0.5 shadow-[0_0_15px_rgba(68,226,205,0.3)]">
            <div className="w-full h-full bg-[#101415] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#44e2cd]" />
            </div>
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#44e2cd] via-[#bec6e0] to-[#d0bcff]">
            CareerPulse AI
          </span>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block text-xs font-mono text-[#44e2cd] bg-[#44e2cd]/10 border border-[#44e2cd]/20 px-2.5 py-1 rounded-full">
                {user.role === 'admin' ? 'Placement Officer' : `Readiness: ${readinessScore}%`}
              </span>
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 text-xs text-[#c6c6cd] hover:text-white bg-[#1d2022] hover:bg-[#323537] px-3 py-1.5 rounded-lg border border-[#45464d]/30 transition-all"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="bg-[#44e2cd] text-[#003731] font-semibold text-xs px-4 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(68,226,205,0.4)] transition-all"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Navigation Drawer (Desktop Sidebar - Left) */}
      {currentView !== 'landing' && (
        <nav className="hidden md:flex bg-[#191c1e] text-[#c6c6cd] w-72 rounded-r-2xl border-r border-[#45464d]/30 shadow-2xl flex-col p-5 fixed left-0 top-16 bottom-0 z-40">
          <div className="mb-5 flex items-center gap-3.5 p-3 rounded-xl bg-[#1d2022] border border-[#45464d]/30">
            <img
              src={user?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA'}
              alt="User avatar"
              className="w-10 h-10 rounded-full object-cover border border-[#44e2cd]/30 shrink-0"
            />
            <div className="overflow-hidden">
              <h3 className="font-semibold text-xs text-[#e0e3e5] truncate">{user?.name || 'Alex Rivers'}</h3>
              <p className="text-[11px] text-[#909097] truncate">{user?.role === 'admin' ? 'Placement Officer' : 'Computer Science Senior'}</p>
              {isStudent && (
                <span className="font-mono text-[10px] text-[#44e2cd] block mt-0.5">
                  AI Readiness: {readinessScore}%
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1 flex-1 overflow-y-auto pr-1 scrollbar-thin">
            <span className="text-[10px] font-mono uppercase text-[#909097] px-3 mb-1 tracking-wider">
              Main Navigation
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#44e2cd]/10 text-[#44e2cd] border-r-4 border-[#44e2cd] shadow-[0_0_15px_rgba(68,226,205,0.15)] font-semibold'
                      : 'text-[#c6c6cd] hover:bg-[#323537]/50 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#44e2cd]' : 'text-[#909097]'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-3 border-t border-[#45464d]/20 text-center shrink-0">
            <p className="text-[10px] font-mono text-[#909097]">CareerPilot AI v2.5 • B.Tech 2026</p>
          </div>
        </nav>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden bg-[#1d2022]/95 backdrop-blur-xl fixed bottom-0 left-0 w-full z-50 rounded-t-2xl border-t border-[#45464d]/30 shadow-[0px_-10px_30px_rgba(0,0,0,0.5)] flex justify-around items-center py-2 px-2">
        <button
          onClick={() => setCurrentView(isStudent ? 'dashboard' : 'admin')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all ${
            currentView === 'dashboard' || currentView === 'admin'
              ? 'text-[#003731] bg-[#03c6b2]'
              : 'text-[#c6c6cd] hover:text-[#44e2cd]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-mono mt-0.5">Overview</span>
        </button>

        <button
          onClick={() => setCurrentView('interview')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all ${
            currentView === 'interview'
              ? 'text-[#003731] bg-[#03c6b2]'
              : 'text-[#c6c6cd] hover:text-[#44e2cd]'
          }`}
        >
          <Mic className="w-5 h-5" />
          <span className="text-[10px] font-mono mt-0.5">Interview</span>
        </button>

        <button
          onClick={() => setCurrentView('job-analyzer')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all ${
            currentView === 'job-analyzer' || currentView === 'jobs'
              ? 'text-[#003731] bg-[#03c6b2]'
              : 'text-[#c6c6cd] hover:text-[#44e2cd]'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span className="text-[10px] font-mono mt-0.5">Jobs</span>
        </button>

        <button
          onClick={() => setCurrentView('chat')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all ${
            currentView === 'chat'
              ? 'text-[#003731] bg-[#03c6b2]'
              : 'text-[#c6c6cd] hover:text-[#44e2cd]'
          }`}
        >
          <Bot className="w-5 h-5" />
          <span className="text-[10px] font-mono mt-0.5">AI Chat</span>
        </button>
      </nav>
    </>
  );
};
