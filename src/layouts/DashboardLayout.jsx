import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, Search, Flame, Award } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import ThemeToggle from '../components/ui/ThemeToggle';
import { learningStats } from '../data/user';
import { useAuth } from '../context/AuthContext';
import { getRoadmapDataByCareerId, resolveRoadmapCareerId } from '../data/roadmaps/index.js';

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const resolvedCareerId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const activeRoadmap = getRoadmapDataByCareerId(resolvedCareerId);
  const completedCount = (user?.roadmapProgress?.[resolvedCareerId] || []).length;
  const totalCount = activeRoadmap
    ? activeRoadmap.phases.reduce((s, p) => s + (p.topics?.length || 0) + (p.tasks?.length || 0), 0)
    : 0;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      navigate('/career-recommendations');
      return;
    }
    navigate(`/career-recommendations?q=${encodeURIComponent(q)}`);
  };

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
          transition-all duration-200 flex flex-col min-h-screen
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
            <form onSubmit={handleSearchSubmit} className="relative flex-1 hidden sm:block">
              <Search className="w-4 h-4 text-dark-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search career paths or skills..."
                aria-label="Search career paths or skills"
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-400 focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/60 transition-colors"
              />
            </form>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2.5 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-dark-900 border border-dark-700">
                <Flame className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">{learningStats.currentStreak}d</span>
                <span className="text-dark-400">Streak</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-dark-900 border border-dark-700">
                <Award className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">
                  {completedCount}/{totalCount}
                </span>
                <span className="text-dark-400">Tasks</span>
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
