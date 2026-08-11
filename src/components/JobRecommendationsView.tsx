import React, { useState } from 'react';
import { JobRecommendation, StudentProfile } from '../types';
import {
  Briefcase,
  Building2,
  MapPin,
  DollarSign,
  Search,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface JobRecommendationsViewProps {
  jobs: JobRecommendation[];
  profile: StudentProfile;
  onSelectJob: (job: JobRecommendation) => void;
}

export const JobRecommendationsView: React.FC<JobRecommendationsViewProps> = ({
  jobs,
  profile,
  onSelectJob
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minMatchFilter, setMinMatchFilter] = useState(80);

  const filteredJobs = jobs.filter(
    (job) =>
      (job.roleTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      job.matchPercentage >= minMatchFilter
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#44e2cd]/10 border border-[#44e2cd]/20 text-[#44e2cd] text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Placement Matching</span>
          </div>
          <h2 className="text-2xl font-bold text-[#e0e3e5]">Recommended Opportunities for You</h2>
        </div>

        <span className="text-xs font-mono text-[#44e2cd] bg-[#44e2cd]/10 border border-[#44e2cd]/20 px-3 py-1.5 rounded-full">
          Target Role: {profile.preferredRole}
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1d2022] rounded-2xl p-4 border border-[#45464d]/30 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#909097] absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search role title or company..."
            className="w-full bg-[#101415] border border-[#45464d]/40 rounded-xl py-2 pl-9 pr-3 text-xs text-white focus:border-[#44e2cd] outline-none"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <span className="text-xs font-mono text-[#909097]">Min Match: {minMatchFilter}%</span>
          <input
            type="range"
            min="60"
            max="95"
            value={minMatchFilter}
            onChange={(e) => setMinMatchFilter(Number(e.target.value))}
            className="accent-[#44e2cd] cursor-pointer"
          />
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-[#1d2022] hover:bg-[#272a2c] rounded-2xl p-6 border border-[#45464d]/30 hover:border-[#44e2cd]/40 transition-all flex flex-col justify-between group space-y-4"
          >
            <div>
              <div className="flex justify-between items-start gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-1.5 shrink-0 shadow-sm">
                    {job.companyLogoUrl ? (
                      <img src={job.companyLogoUrl} alt={job.companyName} className="w-full h-full object-contain" />
                    ) : (
                      <Building2 className="w-6 h-6 text-[#101415]" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#44e2cd] transition-colors">
                      {job.roleTitle}
                    </h3>
                    <p className="text-xs font-mono text-[#c6c6cd]">{job.companyName}</p>
                  </div>
                </div>

                <span className="bg-[#44e2cd]/10 text-[#44e2cd] border border-[#44e2cd]/30 px-3 py-1 rounded-full text-xs font-mono font-bold shadow-[0_0_10px_rgba(68,226,205,0.2)]">
                  {job.matchPercentage}% Match
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-xs font-mono text-[#909097] mb-4">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#44e2cd]" /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-[#44e2cd]" /> {job.salaryRange}
                </span>
              </div>

              {/* Required & Missing Skills */}
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-[#909097] uppercase block mb-1">Required Skills:</span>
                  <div className="flex flex-wrap gap-1">
                    {job.requiredSkills.map((sk, idx) => (
                      <span key={idx} className="bg-[#101415] text-[#e0e3e5] px-2 py-0.5 rounded text-[11px] font-mono border border-[#45464d]/30">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {job.missingSkills.length > 0 && (
                  <div>
                    <span className="text-[10px] font-mono text-[#d0bcff] uppercase block mb-1">Skills To Bridge:</span>
                    <div className="flex flex-wrap gap-1">
                      {job.missingSkills.map((ms, idx) => (
                        <span key={idx} className="bg-[#d0bcff]/10 text-[#d0bcff] px-2 py-0.5 rounded text-[11px] font-mono">
                          {ms}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => onSelectJob(job)}
              className="w-full bg-[#44e2cd] text-[#003731] font-bold text-xs py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(68,226,205,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <span>Analyze Match & Prepare Application</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
