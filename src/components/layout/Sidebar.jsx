import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  FolderGit2,
  BookOpen,
  Target,
  Map,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react';
import { sidebarNav } from '../../data/navigation';
import { getRoadmapDataByCareerId, resolveRoadmapCareerId } from '../../data/roadmaps/index.js';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';

const iconMap = {
  LayoutDashboard,
  TrendingUp,
  FolderGit2,
  BookOpen,
  Target,
  Map,
  Settings,
  LogOut,
};

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const resolvedCareerId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const activeRoadmap = getRoadmapDataByCareerId(resolvedCareerId);
  const myRoadmapHref = activeRoadmap ? `/career-roadmap/${activeRoadmap.careerId}` : '/roadmap';

  const completedCount = (user?.roadmapProgress?.[resolvedCareerId] || []).length;
  const totalCount = activeRoadmap
    ? activeRoadmap.phases.reduce(
        (sum, p) => sum + (p.topics?.length || 0) + (p.tasks?.length || 0),
        0
      )
    : 0;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const isActive = (href) => {
    if (href === '/dashboard') return location.pathname === '/dashboard';
    if (href === '/roadmap') {
      return (
        location.pathname.startsWith('/roadmap') ||
        location.pathname.startsWith('/career-roadmap')
      );
    }
    if (href === '/career-recommendations') {
      return (
        location.pathname.startsWith('/career-recommendations') ||
        location.pathname.startsWith('/explore-career') ||
        location.pathname.startsWith('/recommendations')
      );
    }
    if (href === '/profile') {
      return (
        location.pathname.startsWith('/profile') ||
        location.pathname.startsWith('/settings') ||
        location.pathname.startsWith('/assessment')
      );
    }
    return location.pathname.startsWith(href);
  };

  const renderNavItem = (item) => {
    const Icon = iconMap[item.icon] || LayoutDashboard;
    const active = isActive(item.href);
    const targetHref = item.href === '/roadmap' ? myRoadmapHref : item.href;

    return (
      <Link
        key={item.href}
        to={targetHref}
        onClick={() => setMobileOpen?.(false)}
        className={`
          flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors duration-200 border
          ${active
            ? 'bg-primary-500/10 text-primary-400 border-primary-500/25'
            : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/70 border-transparent'
          }
          ${collapsed ? 'justify-center' : ''}
        `}
        aria-current={active ? 'page' : undefined}
        title={collapsed ? item.label : undefined}
      >
        <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </Link>
    );
  };

  const mainItems = sidebarNav.slice(0, 6);
  const accountItems = sidebarNav.slice(6);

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
          fixed left-0 top-0 z-50 h-screen border-r cp-sidebar transition-all duration-200
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
          w-64
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Sidebar navigation"
      >
        <div className="flex h-full flex-col">
          {/* Logo Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-dark-700">
            <Link to="/dashboard" className="flex items-center gap-2.5 min-w-0" aria-label="CareerPilot Overview">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500/12 border border-primary-500/30 text-primary-400 flex-shrink-0">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <span className="font-display font-bold text-base text-dark-50 block leading-none truncate">
                    CareerPilot
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-dark-400 mt-1 block">
                    Student Workspace
                  </span>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:inline-flex p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50 transition-colors cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-5 space-y-6 overflow-y-auto" role="navigation" aria-label="Main navigation">
            <div>
              {!collapsed && (
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-dark-500">
                  Workspace
                </p>
              )}
              <div className="space-y-1">{mainItems.map(renderNavItem)}</div>
            </div>

            <div>
              {!collapsed && (
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-dark-500">
                  Account
                </p>
              )}
              <div className="space-y-1">{accountItems.map(renderNavItem)}</div>
            </div>
          </nav>

          {/* Compact Active Track Card */}
          {!collapsed && activeRoadmap && (
            <Link
              to={myRoadmapHref}
              onClick={() => setMobileOpen?.(false)}
              className="mx-3 mb-3 p-3.5 rounded-xl bg-dark-900 border border-dark-700 hover:border-primary-500/35 transition-colors block"
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-dark-400 font-medium truncate pr-2">
                  {activeRoadmap.title.replace(/\s+Roadmap$/i, '')}
                </span>
                <span className="font-mono font-semibold text-primary-400 shrink-0">
                  {progressPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-dark-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-mono text-dark-500">
                {completedCount}/{totalCount} items complete
              </div>
            </Link>
          )}

          {/* User Footer */}
          <div className="p-3 border-t border-dark-700">
            {!collapsed ? (
              <div className="space-y-1.5">
                <div className="flex items-center gap-3 px-2.5 py-2 rounded-xl bg-dark-900/70">
                  <Avatar name={user?.name || 'Alex Chen'} size="sm" status="online" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-50 truncate">{user?.name || 'Alex Chen'}</p>
                    <p className="text-xs text-dark-400 truncate">
                      {user?.onboardingData?.academic?.branch || user?.role || 'CS Student'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-3 px-3 py-2 text-xs font-medium text-dark-400 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Avatar name={user?.name || 'Alex Chen'} size="sm" status="online" />
                <button
                  type="button"
                  onClick={logout}
                  className="p-2 text-dark-400 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                  title="Sign Out"
                  aria-label="Sign Out"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
