import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, Search, Flame, Zap, Award } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import ThemeToggle from '../components/ui/ThemeToggle';
import { learningStats } from '../data/user';

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950 transition-colors duration-200">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div
        className={`
          transition-all duration-300 flex flex-col min-h-screen
          ${collapsed ? 'lg:ml-20' : 'lg:ml-64'}
        `}
      >
        <header className="sticky top-0 z-30 h-16 glass px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-dark-400 hover:bg-dark-800 hover:text-dark-50"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1 hidden sm:block">
              <Search className="w-4 h-4 text-dark-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                placeholder="Search careers, skills, roadmaps..."
                aria-label="Search careers, skills, roadmaps"
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden md:flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-900/80 border border-dark-700">
                <Flame className="w-4 h-4 text-orange-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">{learningStats.currentStreak}</span>
                <span className="text-dark-400 uppercase tracking-wider text-[10px]">Streak</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-900/80 border border-dark-700">
                <Zap className="w-4 h-4 text-primary-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">{learningStats.totalHours}h</span>
                <span className="text-dark-400 uppercase tracking-wider text-[10px]">Hours</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-900/80 border border-dark-700">
                <Award className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">{learningStats.completedSkills}</span>
                <span className="text-dark-400 uppercase tracking-wider text-[10px]">Skills</span>
              </div>
            </div>

            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
