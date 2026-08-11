import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { X, Sparkles, User as UserIcon, Building2, Lock, Mail, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User, token: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('Alex Rivers');
  const [email, setEmail] = useState('alex@college.edu');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const body = isRegister ? { name, email, role, password } : { email, role, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#1d2022] border border-[#45464d]/40 rounded-2xl w-full max-w-md p-6 relative shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#909097] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-[#44e2cd]" />
          <h2 className="text-xl font-bold text-white">
            {isRegister ? 'Create Student Account' : 'Welcome to CareerPilot AI'}
          </h2>
        </div>
        <p className="text-xs text-[#c6c6cd] mb-6">
          {isRegister
            ? 'Enter your academic credentials to generate your AI readiness baseline.'
            : 'Sign in to access placement analytics, mock interviews, and ATS resume tools.'}
        </p>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#101415] rounded-xl border border-[#45464d]/30 mb-6">
          <button
            type="button"
            onClick={() => {
              setRole('student');
              setEmail('alex@college.edu');
              setName('Alex Rivers');
            }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
              role === 'student'
                ? 'bg-[#44e2cd] text-[#003731] shadow-[0_0_10px_rgba(68,226,205,0.3)]'
                : 'text-[#c6c6cd] hover:text-white'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole('admin');
              setEmail('admin@college.edu');
              setName('Dr. Robert Vance');
            }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
              role === 'admin'
                ? 'bg-[#d0bcff] text-[#23005c] shadow-[0_0_10px_rgba(208,188,255,0.3)]'
                : 'text-[#c6c6cd] hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Placement Officer</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[#93000a]/20 border border-[#ffb4ab]/30 rounded-xl text-xs text-[#ffb4ab]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#909097] absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#44e2cd] outline-none"
                  placeholder="e.g. Alex Rivers"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#909097] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#44e2cd] outline-none"
                placeholder="student@college.edu"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#909097] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#44e2cd] outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-sm hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>{isRegister ? 'Complete Registration' : 'Sign In to Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-[#909097]">
          {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-[#44e2cd] underline font-medium hover:text-white"
          >
            {isRegister ? 'Sign In' : 'Register Now'}
          </button>
        </div>
      </div>
    </div>
  );
};
