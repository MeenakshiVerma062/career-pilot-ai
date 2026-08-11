import React, { useState } from 'react';
import { StudentProfile, Project, Internship, Certification } from '../types';
import {
  User,
  GraduationCap,
  Code,
  Briefcase,
  Award,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  MapPin,
  Building
} from 'lucide-react';

interface ProfileViewProps {
  profile: StudentProfile;
  onSaveProfile: (updatedProfile: Partial<StudentProfile>) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ profile, onSaveProfile }) => {
  const [formData, setFormData] = useState<StudentProfile>({ ...profile });
  const [newSkill, setNewSkill] = useState('');
  const [newLang, setNewLang] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Handlers for adding/removing items
  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.technicalSkills.includes(newSkill.trim())) {
      setFormData({ ...formData, technicalSkills: [...formData.technicalSkills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setFormData({ ...formData, technicalSkills: formData.technicalSkills.filter(s => s !== skill) });
  };

  const handleAddLang = () => {
    if (newLang.trim() && !formData.programmingLanguages.includes(newLang.trim())) {
      setFormData({ ...formData, programmingLanguages: [...formData.programmingLanguages, newLang.trim()] });
      setNewLang('');
    }
  };

  const handleRemoveLang = (lang: string) => {
    setFormData({ ...formData, programmingLanguages: formData.programmingLanguages.filter(l => l !== lang) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">Student Profile Management</h2>
          <p className="text-xs text-[#c6c6cd] mt-0.5">
            Keep your academic details, skills, and projects updated for accurate AI placement prediction.
          </p>
        </div>

        {saveSuccess && (
          <div className="flex items-center gap-1.5 text-xs text-[#44e2cd] bg-[#44e2cd]/10 border border-[#44e2cd]/20 px-3 py-1.5 rounded-xl font-mono">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Academic Details Card */}
        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#45464d]/20 pb-3">
            <GraduationCap className="w-5 h-5 text-[#44e2cd]" />
            <h3 className="text-base font-semibold text-white">Academic Credentials</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">College / Institute</label>
              <input
                type="text"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Degree</label>
              <input
                type="text"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Branch / Stream</label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">CGPA (out of 10)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || 0 })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Graduation Year</label>
              <input
                type="number"
                value={formData.graduationYear}
                onChange={(e) => setFormData({ ...formData, graduationYear: parseInt(e.target.value) || 2026 })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
            </div>
          </div>
        </div>

        {/* Technical Skills & Languages Card */}
        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#45464d]/20 pb-3">
            <Code className="w-5 h-5 text-[#d0bcff]" />
            <h3 className="text-base font-semibold text-white">Skills & Languages</h3>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Technical Skills</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add skill (e.g., Docker, GraphQL, Redis)"
                className="flex-1 bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="bg-[#44e2cd]/20 text-[#44e2cd] hover:bg-[#44e2cd] hover:text-[#003731] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.technicalSkills.map((s, idx) => (
                <span
                  key={idx}
                  className="bg-[#323537] text-white px-3 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 border border-[#45464d]/30"
                >
                  {s}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(s)}
                    className="text-[#909097] hover:text-[#ffb4ab]"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#909097] mb-1">Programming Languages</label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newLang}
                onChange={(e) => setNewLang(e.target.value)}
                placeholder="Add language (e.g., TypeScript, Python, Java)"
                className="flex-1 bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
              />
              <button
                type="button"
                onClick={handleAddLang}
                className="bg-[#d0bcff]/20 text-[#d0bcff] hover:bg-[#d0bcff] hover:text-[#23005c] px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.programmingLanguages.map((l, idx) => (
                <span
                  key={idx}
                  className="bg-[#323537] text-white px-3 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 border border-[#45464d]/30"
                >
                  {l}
                  <button
                    type="button"
                    onClick={() => handleRemoveLang(l)}
                    className="text-[#909097] hover:text-[#ffb4ab]"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Preferences Card */}
        <div className="bg-[#1d2022] rounded-2xl p-6 border border-[#45464d]/30 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#45464d]/20 pb-3">
            <Briefcase className="w-5 h-5 text-[#44e2cd]" />
            <h3 className="text-base font-semibold text-white">Career Preferences</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Target Job Role</label>
              <input
                type="text"
                value={formData.preferredRole}
                onChange={(e) => setFormData({ ...formData, preferredRole: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
                placeholder="e.g., Software Engineer, Full Stack Developer"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#909097] mb-1">Preferred Location</label>
              <input
                type="text"
                value={formData.preferredLocation}
                onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl px-3 py-2 text-sm text-white focus:border-[#44e2cd] outline-none"
                placeholder="e.g., San Francisco, CA / Remote"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#44e2cd] to-[#03c6b2] text-[#003731] font-bold text-sm hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <Save className="w-4 h-4" />
          <span>Save Profile Changes</span>
        </button>
      </form>
    </div>
  );
};
