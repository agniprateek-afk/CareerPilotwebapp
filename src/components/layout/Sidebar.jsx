import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  Target,
  Map,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react';
import { sidebarNav } from '../../data/navigation';
import { learningStats } from '../../data/user';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';

const iconMap = {
  LayoutDashboard,
  ClipboardList,
  Target,
  Map,
  User,
  Settings,
  LogOut,
};

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const mainItems = sidebarNav.slice(0, 4);
  const toolItems = sidebarNav.slice(4);

  const isActive = (href) => {
    if (href === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(href);
  };

  const xpPoints = learningStats.completedSkills * 35 + learningStats.completedProjects * 50;
  const xpMax = 750;
  const xpPercent = Math.min(Math.round((xpPoints / xpMax) * 100), 100);

  const renderNavItem = (item) => {
    const Icon = iconMap[item.icon] || LayoutDashboard;
    const active = isActive(item.href);
    return (
      <Link
        key={item.href}
        to={item.href}
        onClick={() => setMobileOpen?.(false)}
        className={`
          flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200
          ${active
            ? 'bg-primary-500/12 text-primary-400 border border-primary-500/25 shadow-sm'
            : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/80 border border-transparent'
          }
          ${collapsed ? 'justify-center' : ''}
        `}
        aria-current={active ? 'page' : undefined}
        title={collapsed ? item.label : undefined}
      >
        <Icon className="h-4.5 w-4.5 flex-shrink-0" aria-hidden="true" />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </Link>
    );
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen border-r cp-sidebar transition-all duration-300
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
          w-64
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Sidebar navigation"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between px-4 border-b border-dark-700">
            <Link to="/" className="flex items-center gap-2.5 min-w-0" aria-label="CareerPilot Home">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md shadow-primary-500/25 flex-shrink-0">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <span className="font-display font-bold text-lg text-dark-50 block leading-none truncate">
                    CareerPilot
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-400">
                    AI Career OS
                  </span>
                </div>
              )}
            </Link>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:inline-flex p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50 transition-colors cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto" role="navigation" aria-label="Main navigation">
            <div>
              {!collapsed && (
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-dark-500">
                  Main Menu
                </p>
              )}
              <div className="space-y-1">{mainItems.map(renderNavItem)}</div>
            </div>

            <div>
              {!collapsed && (
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-dark-500">
                  Tools
                </p>
              )}
              <div className="space-y-1">{toolItems.map(renderNavItem)}</div>
            </div>
          </nav>

          {!collapsed && (
            <div className="mx-3 mb-3 p-3.5 rounded-xl bg-dark-800/60 border border-dark-700">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-dark-400 font-medium">XP Level</span>
                <span className="font-semibold text-primary-400">Explorer</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-dark-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-500 to-sky-400 transition-all duration-500"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-dark-500">
                <span>{xpPoints} XP</span>
                <span>{xpMax} XP</span>
              </div>
            </div>
          )}

          <div className="p-3 border-t border-dark-700">
            {!collapsed ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-2.5 py-2 rounded-xl bg-dark-800/40">
                  <Avatar name={user?.name || 'Alex Chen'} size="sm" status="online" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-50 truncate">{user?.name || 'Alex Chen'}</p>
                    <p className="text-xs text-dark-400 truncate">{user?.role || 'CS Student'}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 px-3 py-2 text-sm font-medium text-red-400 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Avatar name={user?.name || 'Alex Chen'} size="sm" status="online" />
                <button
                  onClick={logout}
                  className="p-2 text-red-400 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer"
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
