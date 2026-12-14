import { useMemo, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, Search, Flame, CheckCircle2 } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import ThemeToggle from '../components/ui/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import {
  computeStudentActivityMetrics,
  getRoadmapSnapshot,
} from '../utils/studentWorkspace';

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const activity = useMemo(() => computeStudentActivityMetrics(user), [user]);
  const activeSnapshot = useMemo(
    () =>
      user?.selectedCareerId
        ? getRoadmapSnapshot(user.selectedCareerId, user.roadmapProgress, user.roadmapTaskTimestamps)
        : null,
    [user]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/roadmap');
      return;
    }
    navigate(`/career-recommendations?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-screen bg-dark-950 transition-colors duration-200">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="lg:ml-60 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 h-14 glass px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <form onSubmit={handleSearchSubmit} className="relative flex-1 hidden sm:block">
              <Search className="w-4 h-4 text-dark-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search career paths or skills..."
                aria-label="Search career paths or skills"
                className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-400/60 transition-colors"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 text-xs">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-700"
                title="Calculated from actual completed task dates"
              >
                <Flame className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                <span className="font-mono font-semibold text-dark-50">
                  {activity.currentStreak}d
                </span>
                <span className="text-dark-400">Streak</span>
              </div>
              {activeSnapshot && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  <span className="font-mono font-semibold text-dark-50">
                    {activeSnapshot.completedTasks}/{activeSnapshot.totalTasks}
                  </span>
                  <span className="text-dark-400">Tasks</span>
                </div>
              )}
            </div>

            <ThemeToggle compact />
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
