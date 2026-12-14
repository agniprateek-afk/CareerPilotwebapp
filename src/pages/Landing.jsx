import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Shield,
  Users,
  BookOpen,
  Star,
  ClipboardCheck,
  Award,
} from 'lucide-react';
import { features, howItWorksSteps, stats } from '../data/features';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getIcon } from '../components/ui/IconMap';
import PhoneWebsitePreview from '../components/landing/PhoneWebsitePreview';
import PilotMascot from '../components/landing/PilotMascot';
import FlightPathGraphic from '../components/landing/FlightPathGraphic';
import FlightPathIntro from '../components/landing/FlightPathIntro';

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

const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [flightRunId, setFlightRunId] = useState(1);
  const [launchingToSignup, setLaunchingToSignup] = useState(false);
  const primaryEntryPath = user
    ? user.onboardingComplete === false
      ? '/onboarding'
      : '/dashboard'
    : '/signup';

  const handlePrimaryCtaClick = () => {
    if (user) {
      navigate(primaryEntryPath);
      return;
    }
    setLaunchingToSignup(true);
  };

  const handleFlightComplete = useCallback(() => {
    setLaunchingToSignup(false);
    navigate('/signup');
  }, [navigate]);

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
      <FlightPathIntro open={launchingToSignup} onComplete={handleFlightComplete} />
      {/* Luminous Hero Aura (Image 1 inspired) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] cp-hero-aura" aria-hidden="true" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-14 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Side: Phone Preview Card Showing Insides of CareerPilot */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              <PhoneWebsitePreview />
            </div>

            {/* Center: Hero Headline & CTAs */}
            <div className="lg:col-span-5 order-1 lg:order-2 text-left animate-slide-up">
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 rounded-full border border-dark-700 bg-dark-900/80 px-4 py-1.5 text-xs font-medium text-dark-300 hover:border-primary-500/50 hover:text-dark-50 transition-colors mb-6"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                <span>Career feeling uncertain? Start with your baseline</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary-400" />
              </Link>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-display font-extrabold tracking-tight leading-[1.08] hero-headline-gradient text-balance">
                The smarter way to grow your career with AI
              </h1>

              <p className="mt-5 text-base sm:text-lg text-dark-300 max-w-xl leading-relaxed">
                First, let&apos;s find your baseline. Complete your free career readiness assessment in 5 minutes to see your strengths, close skill gaps, and unlock your personalized growth roadmap.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button
                  type="button"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={handlePrimaryCtaClick}
                >
                  {user ? 'Go to Overview' : 'Get Your Free Career Score'}
                </Button>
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

            {/* Right Side: Pilot Man Doll Tipping His Cap */}
            <div className="lg:col-span-3 order-3 flex justify-center animate-fade-in" style={{ animationDelay: '150ms' }}>
              <PilotMascot />
            </div>
          </div>

          {/* Flight Path Hero Card (Departure to Arrival fast plane animation) */}
          <div className="mt-12 rounded-2xl border border-dark-700 bg-[#071529] p-5 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-primary-400">
                Your Career Flight Plan
              </span>
              <button
                type="button"
                onClick={() => setFlightRunId((prev) => prev + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-zinc-200 hover:border-primary-400/50 hover:text-primary-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Replay Flight
              </button>
            </div>
            <FlightPathGraphic
              runId={flightRunId}
              title="FLIGHT PATH"
              subtitle="FROM A TO B"
              departureLabel="DEPARTURE"
              arrivalLabel="ARRIVAL"
              compact
            />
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
      <section className="relative py-14 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full">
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
      <section id="how-it-works" className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 bg-dark-900/40 border-y border-dark-700/60">
        <div className="w-full">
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
      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full">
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
      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full">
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
              <Link to={primaryEntryPath}>
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  {user ? 'Go to Overview' : 'Get Started Free'}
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
