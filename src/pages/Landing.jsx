import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Shield,
  Users,
  BookOpen,
  Star,
  ClipboardCheck,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { features, howItWorksSteps, stats } from '../data/features';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getIcon } from '../components/ui/IconMap';

const heroPillars = [
  {
    icon: ClipboardCheck,
    title: 'Assess',
    description: 'Discover how prepared you are with a quick AI-powered career assessment.',
  },
  {
    icon: Sparkles,
    title: 'Build skills',
    description: 'Get tailored growth roadmaps and stay consistent with daily streaks.',
  },
  {
    icon: Award,
    title: 'Show the world',
    description: 'Track milestones, build portfolio projects, and land roles that fit your growth.',
  },
];

const FeatureCard = ({ feature, index }) => {
  const Icon = getIcon(feature.icon);
  return (
    <Card className="card-hover animate-slide-up" style={{ animationDelay: `${index * 80}ms` }}>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-md`}>
        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-dark-50">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-dark-400">{feature.description}</p>
    </Card>
  );
};

const StepCard = ({ step, index }) => {
  const Icon = getIcon(step.icon);
  return (
    <Card className="relative flex flex-col card-hover animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-mono font-bold text-sm shadow-md shadow-primary-500/20">
          {step.number}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/12 text-primary-400">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-dark-50">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-dark-400">{step.description}</p>
    </Card>
  );
};

const StatCard = ({ stat }) => (
  <Card className="text-center py-6 card-hover animate-fade-in">
    <div className="text-3xl sm:text-4xl font-display font-extrabold gradient-text">{stat.value}</div>
    <div className="mt-1.5 text-sm text-dark-400">{stat.label}</div>
  </Card>
);

const CareerPathCard = ({ path }) => {
  const Icon = getIcon(path.icon);
  return (
    <Link to="/recommendations" className="block group">
      <Card className="card-hover h-full">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${path.gradient} mb-4 group-hover:scale-105 transition-transform shadow-md`}>
          <Icon className="h-6 w-6 text-white" aria-hidden="true" />
        </div>
        <h3 className="font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">{path.title}</h3>
        <p className="mt-1 text-sm text-dark-400">{path.category}</p>
        <div className="mt-4 flex items-center justify-between text-sm font-medium text-primary-400">
          <span>Explore path</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </Card>
    </Link>
  );
};

const HeroDashboardPreview = () => (
  <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
    <div className="cp-preview-tilt rounded-2xl border border-white/20 bg-white text-slate-900 shadow-2xl shadow-primary-950/60 overflow-hidden">
      <div className="grid grid-cols-12 min-h-[340px]">
        {/* Mini dark sidebar inside tilted preview (matches Image 1) */}
        <div className="col-span-4 bg-[#0d0c1a] text-slate-200 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-display font-bold text-xs text-white">CareerPilot</span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="px-2.5 py-1.5 rounded-lg bg-violet-600/25 text-violet-300 font-medium">
                Dashboard
              </div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-400">Assessment</div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-400">Roadmaps</div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-400">Skill Gaps</div>
              <div className="px-2.5 py-1.5 rounded-lg text-slate-400">Mentors</div>
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 p-3 text-white mt-4">
            <p className="text-[10px] font-semibold opacity-90">Weekly Target</p>
            <p className="text-xs font-bold mt-0.5">3 / 4 Milestones</p>
            <div className="mt-2 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-white" />
            </div>
          </div>
        </div>

        {/* Crisp white dashboard body inside tilted preview */}
        <div className="col-span-8 p-4 bg-slate-50 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div>
              <p className="text-xs font-bold text-slate-900">Welcome, Alex 👋</p>
              <p className="text-[10px] text-slate-500">Career Readiness Overview</p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-semibold">
              94% Match
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xs">
              <p className="text-[10px] font-semibold text-slate-500">AI Readiness Score</p>
              <div className="mt-2 flex items-center gap-3">
                <div className="relative h-12 w-12 flex items-center justify-center rounded-full border-4 border-violet-600 border-t-slate-200">
                  <span className="text-xs font-bold font-mono text-slate-900">78%</span>
                </div>
                <div className="space-y-1 text-[10px] text-slate-600">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>Python &amp; ML</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-violet-500" />
                    <span>System Design</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xs">
              <p className="text-[10px] font-semibold text-slate-500">Industry Benchmark</p>
              <svg viewBox="0 0 140 56" className="w-full h-12 mt-2" aria-hidden="true">
                <defs>
                  <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M 5 50 C 35 50, 45 10, 70 10 C 95 10, 105 50, 135 50 Z"
                  fill="url(#curveFill)"
                />
                <path
                  d="M 5 50 C 35 50, 45 10, 70 10 C 95 10, 105 50, 135 50"
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                />
                <circle cx="88" cy="24" r="3.5" fill="#2563eb" />
              </svg>
              <p className="text-[10px] text-slate-500 text-right">Top 15% cohort</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xs flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-slate-700">Growth Recommendations</span>
              <span className="text-[10px] font-medium text-blue-600">3 active</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-blue-50 border border-blue-100">
                <span className="text-[11px] font-medium text-slate-800">ML Engineer Path</span>
                <span className="text-[10px] font-mono font-semibold text-blue-700">94%</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-medium text-slate-700">Full Stack Engineer</span>
                <span className="text-[10px] font-mono font-semibold text-emerald-600">89%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Landing = () => {
  const careerPaths = [
    { title: 'Machine Learning Engineer', category: 'AI / ML', icon: 'Sparkles', gradient: 'from-violet-500 to-purple-600' },
    { title: 'Full Stack Engineer', category: 'Software', icon: 'Zap', gradient: 'from-blue-500 to-cyan-500' },
    { title: 'Data Scientist', category: 'Data', icon: 'BarChart3', gradient: 'from-emerald-500 to-teal-500' },
    { title: 'DevOps Engineer', category: 'Infrastructure', icon: 'Shield', gradient: 'from-amber-500 to-orange-500' },
    { title: 'Product Manager', category: 'Product', icon: 'Target', gradient: 'from-rose-500 to-pink-500' },
    { title: 'UX Engineer', category: 'Design', icon: 'MapPin', gradient: 'from-indigo-500 to-violet-500' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Luminous Hero Aura (Image 1 inspired) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] cp-hero-aura" aria-hidden="true" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-14 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 text-left animate-slide-up">
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 rounded-full border border-dark-700 bg-dark-900/80 px-4 py-1.5 text-xs font-medium text-dark-300 hover:border-primary-500/50 hover:text-dark-50 transition-colors mb-6"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                <span>Career feeling uncertain? Start with your baseline</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary-400" />
              </Link>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-display font-extrabold tracking-tight leading-[1.08] hero-headline-gradient text-balance">
                The smarter way to grow your career with AI
              </h1>

              <p className="mt-5 text-base sm:text-lg text-dark-300 max-w-xl leading-relaxed">
                First, let&apos;s find your baseline. Complete your free career readiness assessment in 5 minutes to see your strengths, close skill gaps, and unlock your personalized growth roadmap.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/signup">
                  <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Get Your Free Career Score
                  </Button>
                </Link>
                <Link
                  to="/recommendations"
                  className="text-sm font-medium text-dark-200 underline decoration-dark-500 underline-offset-4 hover:text-primary-400 hover:decoration-primary-400 transition-colors"
                >
                  Explore career paths
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-dark-400">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  SOC 2 Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  50K+ Students
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  4.9/5 Rating
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  200+ Resources
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-in" style={{ animationDelay: '150ms' }}>
              <HeroDashboardPreview />
            </div>
          </div>

          {/* 3-Step Hero Strip with Chevron Connectors (Image 1) */}
          <div className="mt-16 rounded-2xl border border-dark-700 bg-dark-900/75 backdrop-blur-md overflow-hidden">
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-700">
              {heroPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="relative p-6 sm:p-7">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500/12 border border-primary-500/25 text-primary-400 mb-4">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-dark-50">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm text-dark-400 leading-relaxed">{pillar.description}</p>
                    {idx < heroPillars.length - 1 && (
                      <div
                        className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center rounded-full border border-dark-700 bg-dark-900 text-dark-300 shadow-sm"
                        aria-hidden="true"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="primary" className="mb-4">Key Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Everything you need to{' '}
              <span className="gradient-text">launch your career</span>
            </h2>
            <p className="mt-3 text-dark-400">
              Powerful tools designed to guide you from confusion to clarity.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="how-it-works" className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-dark-900/40 border-y border-dark-700/60">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-4">Process</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Get career-ready in <span className="gradient-text">4 steps</span>
            </h2>
            <p className="mt-3 text-dark-400">
              Our streamlined process takes you from assessment to job offers.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Career Paths */}
      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-4">Career Paths</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Explore <span className="gradient-text">500+ career paths</span>
            </h2>
            <p className="mt-3 text-dark-400">
              From ML Engineering to Product Management, find your perfect match.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {careerPaths.map((path) => (
              <CareerPathCard key={path.title} path={path} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/recommendations">
              <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                View All Career Paths
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Card className="gradient-border p-8 sm:p-12 text-center">
            <Badge variant="primary" className="mb-5" dot>
              Ready to start your journey?
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Join 50,000+ students finding their path
            </h2>
            <p className="mt-3 text-base sm:text-lg text-dark-400 max-w-2xl mx-auto">
              Your dream career is closer than you think. Take the free assessment today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Get Started Free
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg">
                  Preview Dashboard
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Landing;
