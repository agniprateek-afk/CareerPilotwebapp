import { Link } from 'react-router-dom';
import { Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';

const highlights = [
  {
    icon: Compass,
    title: 'AI Skill Baseline',
    description: 'Benchmark your technical strengths and spot skill gaps in minutes.',
  },
  {
    icon: Layers,
    title: 'Structured Roadmaps',
    description: 'Follow phased internship and full-time prep paths built for students.',
  },
  {
    icon: Sparkles,
    title: 'Progress & Milestones',
    description: 'Track completed projects, study hours, and readiness over time.',
  },
];

const AuthLogo = () => (
  <Link
    to="/"
    className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl"
    aria-label="CareerPilot Home"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25 transition-transform duration-200 group-hover:scale-105">
      <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    </div>
    <div className="text-left">
      <span className="font-display font-bold text-xl tracking-tight text-dark-50 block leading-none">
        CareerPilot
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-400">
        Student Career OS
      </span>
    </div>
  </Link>
);

const AuthShell = ({ title, subtitle, children, footer }) => {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle ambient violet glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.16),_transparent_58%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left editorial SaaS panel on desktop */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between space-y-8 pr-4 animate-fade-in">
          <div className="space-y-4">
            <AuthLogo />
            <h2 className="text-3xl font-display font-bold leading-tight text-dark-50 pt-2">
              Navigate from campus to your{' '}
              <span className="gradient-text">target career.</span>
            </h2>
            <p className="text-sm leading-relaxed text-dark-400">
              Built for college students preparing for internships and software, data, and product roles.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-dark-700/80 bg-dark-900/60 p-4 backdrop-blur-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-500/12 border border-primary-500/25 text-primary-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-dark-50">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-dark-400">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-dark-400 pt-1">
            <ShieldCheck className="h-4 w-4 text-primary-400 shrink-0" aria-hidden="true" />
            <span>UI Prototype Preview — local mock sign-in only (no backend connected).</span>
          </div>
        </div>

        {/* Right auth card */}
        <div className="lg:col-span-7 w-full max-w-md mx-auto">
          <Card
            variant="elevated"
            className="gradient-border p-6 sm:p-8 bg-dark-900/95 backdrop-blur-xl animate-scale-in"
          >
            <div className="text-center mb-7">
              <div className="mb-5 flex justify-center lg:hidden">
                <AuthLogo />
              </div>
              <h1 className="text-2xl sm:text-[1.65rem] font-display font-bold text-dark-50 tracking-tight">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-dark-400">{subtitle}</p>
            </div>

            {children}

            {footer && <div className="mt-6">{footer}</div>}
          </Card>

          <p className="mt-4 text-center text-xs text-dark-500 lg:hidden">
            Demo preview mode — uses local mock session without backend authentication.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AuthShell;
