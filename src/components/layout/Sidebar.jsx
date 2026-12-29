import { Link, useLocation } from 'react-router-dom';
import {
  Bot,
  Compass,
  FolderGit2,
  Home,
  LayoutDashboard,
  LogOut,
  Map,
  User,
  X,
} from 'lucide-react';
import { sidebarNav } from '../../data/navigation';
import { useAuth } from '../../context/AuthContext';
import { getRoadmapSnapshot } from '../../utils/studentWorkspace';
import Avatar from '../ui/Avatar';

const iconMap = {
  Home,
  LayoutDashboard,
  Map,
  FolderGit2,
  Bot,
  User,
};

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const activeSnapshot = user?.selectedCareerId
    ? getRoadmapSnapshot(user.selectedCareerId, user.roadmapProgress, user.roadmapTaskTimestamps)
    : null;

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    if (href === '/dashboard') return location.pathname === '/dashboard';
    if (href === '/roadmap') {
      return (
        location.pathname.startsWith('/roadmap') ||
        location.pathname.startsWith('/career-roadmap') ||
        location.pathname.startsWith('/internships')
      );
    }
    if (href === '/profile') {
      return (
        location.pathname.startsWith('/profile') ||
        location.pathname.startsWith('/settings') ||
        location.pathname.startsWith('/progress') ||
        location.pathname.startsWith('/assessment')
      );
    }
    return location.pathname.startsWith(href);
  };

  const studentName =
    user?.onboardingData?.academic?.fullName?.trim() ||
    user?.name?.trim() ||
    'Student';
  const studentSubtitle =
    user?.onboardingData?.academic?.branch?.trim() ||
    user?.email ||
    'Control Tower';

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen w-60 border-r cp-sidebar transition-transform duration-200
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Sidebar navigation"
      >
        <div className="flex h-full flex-col">
          {/* Brand Logo Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-dark-700 shrink-0">
            <Link
              to="/"
              onClick={() => setMobileOpen?.(false)}
              className="flex items-center gap-2.5 min-w-0"
              aria-label="CareerPilot Home"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-dark-900 border border-primary-400/40 text-primary-400 shrink-0">
                <Compass className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="font-display font-bold text-base text-dark-50 block leading-none truncate">
                  CareerPilot
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary-400 mt-1 block">
                  Control Tower
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto" role="navigation" aria-label="Main navigation">
            {sidebarNav.map((item) => {
              const Icon = iconMap[item.icon] || Home;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen?.(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 border
                    ${active
                      ? 'bg-primary-400/12 text-primary-400 border-primary-400/35'
                      : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/75 border-transparent'
                    }
                  `}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Compact Selected Roadmap Indicator */}
          {activeSnapshot && (
            <Link
              to={`/career-roadmap/${activeSnapshot.careerId}`}
              onClick={() => setMobileOpen?.(false)}
              className="mx-3 mb-3 p-3.5 rounded-xl bg-dark-900 border border-dark-700 hover:border-primary-400/45 transition-colors block"
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-dark-200 font-medium truncate pr-2">
                  {activeSnapshot.careerTitle}
                </span>
                <span className="font-mono font-semibold text-lime-400 shrink-0">
                  {activeSnapshot.overallPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-dark-950 overflow-hidden">
                <div
                  className="h-full rounded-full cp-progress-lime transition-[width] duration-500 ease-out"
                  style={{ width: `${activeSnapshot.overallPercent}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-mono text-dark-400">
                {activeSnapshot.completedTasks}/{activeSnapshot.totalTasks} tasks
              </div>
            </Link>
          )}

          {/* Student Profile Footer */}
          <div className="p-3 border-t border-dark-700 shrink-0 space-y-1.5">
            <Link
              to="/profile"
              onClick={() => setMobileOpen?.(false)}
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-dark-900/70 hover:bg-dark-800/80 transition-colors"
            >
              <Avatar name={studentName} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-dark-50 truncate">{studentName}</p>
                <p className="text-[11px] text-dark-400 truncate">{studentSubtitle}</p>
              </div>
            </Link>
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-dark-400 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex w-full items-center justify-center px-2.5 py-2 text-xs font-medium text-primary-400 rounded-xl border border-dark-700 hover:border-primary-400/40 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
