import { useState } from 'react';
import { ArrowDown, CheckCircle2, Map, Search, Sparkles, Wifi } from 'lucide-react';

const CAREER_LIST_ROWS = [
  { name: 'ML Engineer', sub: 'AI / Machine Learning', match: '94%', tag: 'Top Match', positive: true },
  { name: 'Full Stack Dev', sub: 'React · Node · SQL', match: '91%', tag: 'Web Dev', positive: true },
  { name: 'Frontend Dev', sub: 'TypeScript · UI', match: '89%', tag: 'Design', positive: true },
  { name: 'Backend Dev', sub: 'FastAPI · Postgres', match: '87%', tag: 'APIs', positive: false },
  { name: 'Data Scientist', sub: 'Python · Statistics', match: '86%', tag: 'Analytics', positive: false },
  { name: 'AI Engineer', sub: 'LLMs · RAG · Agents', match: '85%', tag: 'GenAI', positive: true },
  { name: 'Cybersecurity', sub: 'OWASP · SOC', match: '82%', tag: 'Security', positive: false },
  { name: 'Cloud Engineer', sub: 'AWS · Docker · K8s', match: '80%', tag: 'Cloud', positive: false },
];

const MINI_FLOWCHART = [
  'Python Fundamentals',
  'Mathematics & Statistics',
  'Machine Learning',
  'Deep Learning',
  'Deployment & Projects',
];

const PhoneWebsitePreview = () => {
  const [activeTab, setActiveTab] = useState('careers');

  return (
    <div className="relative mx-auto w-full max-w-[305px] animate-slide-up">
      {/* Subtle Purple Glow Behind Phone */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-[2.75rem] bg-primary-500/20 blur-2xl"
        aria-hidden="true"
      />

      {/* Sleek Smartphone Frame */}
      <div className="relative rounded-[2.5rem] border-[3px] border-primary-500/75 bg-[#0e0c1d] p-2 shadow-[0_24px_60px_-15px_rgba(124,58,237,0.45)]">
        <div className="rounded-[2rem] bg-white text-slate-900 overflow-hidden flex flex-col">
          {/* Phone Status Bar + Dynamic Island */}
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-800">
            <span>9:41</span>
            <div className="h-4 w-20 rounded-full bg-slate-950 flex items-center justify-end px-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            </div>
            <div className="flex items-center gap-1 text-slate-700">
              <Wifi className="w-3 h-3" aria-hidden="true" />
              <span className="inline-block h-2.5 w-4 rounded-[3px] border border-slate-700 p-[1px]">
                <span className="block h-full w-3/4 rounded-[1px] bg-slate-800" />
              </span>
            </div>
          </div>

          {/* App Header Inside Phone */}
          <div className="px-3.5 pt-1 pb-2.5 border-b border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-600 text-white">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                </span>
                <span className="font-display font-bold text-xs text-slate-900">CareerPilot</span>
              </div>
              <span className="text-[10px] font-semibold text-violet-700 bg-violet-50 border border-violet-200 px-2 py-0.5 rounded-full">
                8 Tracks
              </span>
            </div>

            {/* Search Input Mock */}
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-500">
              <Search className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span className="truncate">Search careers or roadmaps</span>
            </div>

            {/* Interactive Phone Tabs */}
            <div className="mt-2.5 flex items-center gap-3 border-b border-slate-100 -mb-2.5 text-[11px] font-semibold">
              {[
                { id: 'careers', label: 'Careers' },
                { id: 'roadmap', label: 'Roadmap' },
                { id: 'overview', label: 'Overview' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-violet-600 text-violet-700'
                      : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Screen Body */}
          <div className="px-3 py-2.5 h-[288px] overflow-hidden bg-slate-50/70">
            {activeTab === 'careers' && (
              <div className="space-y-1.5 animate-fade-in">
                <div className="flex items-center justify-between px-1 pb-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  <span>Career Path</span>
                  <span>Match</span>
                </div>
                {CAREER_LIST_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 shadow-2xs hover:border-violet-300 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-900 truncate">{row.name}</p>
                      <p className="text-[9px] text-slate-500 truncate">{row.sub}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold ${
                        row.positive
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {row.match}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'roadmap' && (
              <div className="flex flex-col items-center justify-center h-full animate-fade-in">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-violet-700 mb-2.5">
                  <Map className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ML Engineer Flowchart</span>
                </div>
                <div className="flex flex-col items-center w-full">
                  {MINI_FLOWCHART.map((stage, idx) => (
                    <div key={stage} className="flex flex-col items-center w-full">
                      <div className="w-full max-w-[215px] rounded-xl bg-[#111021] border border-violet-500/40 px-3 py-2 text-center text-[11px] font-medium text-white shadow-xs">
                        {stage}
                      </div>
                      {idx < MINI_FLOWCHART.length - 1 && (
                        <ArrowDown className="w-3 h-3 text-violet-500 my-1" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="space-y-2.5 animate-fade-in pt-1">
                <div className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-500">Welcome back</p>
                    <p className="text-xs font-bold text-slate-900">Alex · ML Track</p>
                    <p className="text-[10px] text-violet-700 font-medium mt-0.5">18 / 24 items done</p>
                  </div>
                  <div className="h-11 w-11 rounded-full border-4 border-violet-600 border-t-slate-200 flex items-center justify-center text-[11px] font-mono font-bold text-slate-900">
                    78%
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-3">
                  <p className="text-[10px] font-semibold text-slate-600 mb-2">Weekly Activity</p>
                  <div className="flex items-end justify-between gap-1.5 h-16">
                    {[40, 75, 55, 95, 45, 80, 65].map((h, i) => (
                      <div key={i} className="flex-1 bg-slate-100 rounded-md h-full flex items-end p-0.5">
                        <div
                          className="w-full rounded-sm bg-violet-600"
                          style={{ height: `${h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-violet-50 border border-violet-200 p-2.5 flex items-center gap-2 text-[10px] text-violet-900">
                  <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" aria-hidden="true" />
                  <span>Phase 3 milestone unlocked</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom App Pill + Home Indicator */}
          <div className="px-3.5 py-2 border-t border-slate-200 bg-white flex flex-col items-center gap-1.5">
            <div className="flex items-center justify-between w-full text-[10px] text-slate-500">
              <span>Interactive Roadmaps</span>
              <span className="font-semibold text-violet-700">Live Preview</span>
            </div>
            <div className="h-1 w-24 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneWebsitePreview;
