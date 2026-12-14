import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { navLinks, authLinks } from '../../data/navigation';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import ThemeToggle from '../ui/ThemeToggle';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'glass shadow-lg shadow-black/10' : 'bg-transparent'}
      `}
    >
      <nav className="w-full px-4 sm:px-6 lg:px-10" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="CareerPilot Home">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md shadow-primary-500/25">
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg text-dark-50 tracking-tight hidden sm:block">
              CareerPilot
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`
                  px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200
                  ${isActive(link.href)
                    ? 'bg-primary-500/12 text-primary-400'
                    : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/70'
                  }
                `}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <div className="hidden sm:flex sm:items-center sm:gap-2">
              {user ? (
                  <Link
                    to="/dashboard"
                    title="Go to Overview"
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-dark-200 rounded-xl border border-dark-700 bg-dark-900/70 hover:border-primary-500/40 hover:text-dark-50 transition-colors"
                  >
                  <Avatar name={user.name} size="xs" />
                  <span className="hidden lg:block">{user.name}</span>
                </Link>
              ) : (
                <>
                  {authLinks.map((link) => (
                    <Link key={link.href} to={link.href}>
                      <Button variant={link.variant} size="sm">
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </>
              )}
            </div>

            <button
              className="md:hidden p-2 text-dark-400 rounded-xl hover:bg-dark-800 hover:text-dark-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`
            md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${mobileMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}
          `}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="pt-3 space-y-1.5 border-t border-dark-700 bg-dark-900/95 rounded-2xl p-3 mt-2 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  block px-3 py-2 text-sm font-medium rounded-xl transition-colors
                  ${isActive(link.href)
                    ? 'bg-primary-500/12 text-primary-400'
                    : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2 border-t border-dark-700">
              {user ? (
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full justify-center">
                    Go to Dashboard
                  </Button>
                </Link>
              ) : (
                authLinks.map((link) => (
                  <Link key={link.href} to={link.href} onClick={() => setMobileMenuOpen(false)}>
                    <Button variant={link.variant} size="sm" className="w-full justify-center">
                      {link.label}
                    </Button>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
