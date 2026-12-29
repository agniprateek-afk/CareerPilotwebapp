import { useState } from 'react';
import { ArrowDown, CheckCircle2, Compass, Map, Search, Wifi } from 'lucide-react';

const CAREER_LIST_ROWS = [
  { name: 'ML Engineer', sub: 'AI / Machine Learning', tag: 'AI & ML', highlight: true },
  { name: 'Full Stack Dev', sub: 'React · Node · SQL', tag: 'Web Dev', highlight: true },
  { name: 'Frontend Dev', sub: 'TypeScript · UI', tag: 'Frontend', highlight: false },
  { name: 'Backend Dev', sub: 'FastAPI · Postgres', tag: 'APIs', highlight: false },
  { name: 'Data Scientist', sub: 'Python · Statistics', tag: 'Analytics', highlight: false },
  { name: 'AI Engineer', sub: 'LLMs · RAG · Agents', tag: 'GenAI', highlight: true },
  { name: 'Cybersecurity', sub: 'OWASP · SOC', tag: 'Security', highlight: false },
  { name: 'Cloud Engineer', sub: 'AWS · Docker · K8s', tag: 'Cloud', highlight: false },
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
    <div className="relative mx-auto w-full max-w-[300px]">
      <div className="relative rounded-[2.25rem] border border-primary-400/35 bg-[#0B1220] p-2 shadow-lg">
        <div className="rounded-[1.75rem] bg-[#162338] text-slate-100 overflow-hidden flex flex-col border border-white/10">
          {/* Phone Status Bar */}
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-300">
            <span>9:41</span>
            <div className="h-3.5 w-18 rounded-full bg-[#0B1220] flex items-center justify-end px-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            </div>
            <div className="flex items-center gap-1 text-slate-300">
              <Wifi className="w-3 h-3" aria-hidden="true" />
              <span className="inline-block h-2.5 w-4 rounded-[3px] border border-slate-400 p-[1px]">
                <span className="block h-full w-3/4 rounded-[1px] bg-lime-400" />
              </span>
            </div>
          </div>

          {/* App Header Inside Phone */}
          <div className="px-3.5 pt-1 pb-2.5 border-b border-white/10">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-sky-400/15 border border-sky-400/40 text-sky-400">
                  <Compass className="w-3 h-3" aria-hidden="true" />
                </span>
                <span className="font-display font-bold text-xs text-white">CareerPilot</span>
              </div>
              <span className="text-[10px] font-mono font-semibold text-lime-400 bg-lime-400/10 border border-lime-400/30 px-2 py-0.5 rounded-full">
                8 Tracks
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-lg bg-[#0B1220] border border-white/10 px-2.5 py-1.5 text-[11px] text-slate-400">
              <Search className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span className="truncate">Search careers or roadmaps</span>
            </div>

            <div className="mt-2.5 flex items-center gap-3 border-b border-white/10 -mb-2.5 text-[11px] font-semibold">
              {[
                { id: 'careers', label: 'Careers' },
                { id: 'roadmap', label: 'Roadmap' },
                { id: 'control', label: 'Tracker' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-sky-400 text-sky-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Screen Body */}
          <div className="px-3 py-2.5 h-[282px] overflow-hidden bg-[#0B1220]/70">
            {activeTab === 'careers' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  <span>Career Path</span>
                  <span>Domain</span>
                </div>
                {CAREER_LIST_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded-xl bg-[#162338] border border-white/10 px-2.5 py-1.5 hover:border-sky-400/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-100 truncate">{row.name}</p>
                      <p className="text-[9px] text-slate-400 truncate">{row.sub}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold ${
                        row.highlight
                          ? 'bg-sky-400/15 text-sky-300 border border-sky-400/30'
                          : 'bg-[#0B1220] text-slate-300 border border-white/10'
                      }`}
                    >
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'roadmap' && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-sky-400 mb-2.5">
                  <Map className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ML Engineer Flight Path</span>
                </div>
                <div className="flex flex-col items-center w-full">
                  {MINI_FLOWCHART.map((stage, idx) => (
                    <div key={stage} className="flex flex-col items-center w-full">
                      <div className="w-full max-w-[215px] rounded-xl bg-[#162338] border border-sky-400/30 px-3 py-2 text-center text-[11px] font-medium text-slate-100">
                        {stage}
                      </div>
                      {idx < MINI_FLOWCHART.length - 1 && (
                        <ArrowDown className="w-3 h-3 text-sky-400 my-1" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'control' && (
              <div className="space-y-2.5 pt-1">
                <div className="rounded-xl bg-[#162338] border border-white/10 p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400">Active Roadmap</p>
                    <p className="text-xs font-bold text-white">AI Engineer</p>
                    <p className="text-[10px] text-lime-400 font-mono mt-0.5">Phase 2 in progress</p>
                  </div>
                  <div className="h-11 w-11 rounded-full border-4 border-lime-400 border-t-slate-700 flex items-center justify-center text-[11px] font-mono font-bold text-white">
                    75%
                  </div>
                </div>

                <div className="rounded-xl bg-[#162338] border border-white/10 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-300">Python &amp; APIs</span>
                    <span className="font-mono text-lime-400">100%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#0B1220] overflow-hidden">
                    <div className="h-full w-full bg-lime-400 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] pt-1">
                    <span className="text-slate-300">RAG &amp; Vector Search</span>
                    <span className="font-mono text-sky-400">50%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#0B1220] overflow-hidden">
                    <div className="h-full w-1/2 bg-sky-400 rounded-full" />
                  </div>
                </div>

                <div className="rounded-xl bg-lime-400/10 border border-lime-400/30 p-2.5 flex items-center gap-2 text-[10px] text-lime-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" aria-hidden="true" />
                  <span>Track tasks &amp; internship readiness</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="px-3.5 py-2 border-t border-white/10 bg-[#162338] flex flex-col items-center gap-1.5">
            <div className="flex items-center justify-between w-full text-[10px] text-slate-400">
              <span>Interactive Roadmaps</span>
              <span className="font-semibold text-sky-400">Control Tower</span>
            </div>
            <div className="h-1 w-24 rounded-full bg-slate-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneWebsitePreview;
