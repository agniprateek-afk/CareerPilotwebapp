import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FolderGit2,
  Layers,
  Map,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { features, howItWorksSteps } from '../data/features';
import { PREDEFINED_CAREERS, getPredefinedCareerById } from '../data/careerCatalog';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getIcon } from '../components/ui/IconMap';
import Reveal from '../components/ui/Reveal';
import AviationFlightIllustration from '../components/landing/AviationFlightIllustration';
import FlightPathIntro from '../components/landing/FlightPathIntro';
import PhoneWebsitePreview from '../components/landing/PhoneWebsitePreview';

const CONTROL_TOWER_PILLARS = [
  {
    icon: Compass,
    title: '1. Calibrate Baseline',
    description: 'Capture your academic background, technical skills, and career interests in minutes.',
  },
  {
    icon: Map,
    title: '2. Follow Flight Paths',
    description: 'Work through structured phase-by-phase roadmaps with real topics, tasks, and resources.',
  },
  {
    icon: FolderGit2,
    title: '3. Ship & Launch',
    description: 'Complete portfolio projects and transition directly into domain-matched internship platforms.',
  },
];

const FeatureCard = ({ feature }) => {
  const Icon = getIcon(feature.icon);
  return (
    <Card className="card-hover h-full">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-400/12 border border-primary-400/25 text-primary-400">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-dark-50">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-dark-400">{feature.description}</p>
    </Card>
  );
};

const StepCard = ({ step }) => {
  const Icon = getIcon(step.icon);
  return (
    <Card className="relative flex flex-col card-hover h-full">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/15 border border-lime-400/35 text-lime-400 font-mono font-bold text-sm">
          {step.number}
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-400/12 text-primary-400">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
      </div>
      <h3 className="text-base font-semibold text-dark-50">{step.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-dark-400">{step.description}</p>
    </Card>
  );
};

const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [flightIntroOpen, setFlightIntroOpen] = useState(false);

  const studentName =
    user?.onboardingData?.academic?.fullName?.trim() ||
    user?.name?.trim() ||
    null;

  const activeCareer = user?.selectedCareerId
    ? getPredefinedCareerById(user.selectedCareerId)
    : null;

  const dashboardHref =
    user && user.onboardingComplete === false ? '/onboarding' : '/dashboard';

  const destinationPath = user ? dashboardHref : '/login';

  const handleLaunchDashboardFlight = () => {
    setFlightIntroOpen(true);
  };

  const handleFlightComplete = useCallback(() => {
    setFlightIntroOpen(false);
    navigate(destinationPath);
  }, [destinationPath, navigate]);

  return (
    <div className="relative overflow-hidden">
      {flightIntroOpen && (
        <FlightPathIntro
          open={flightIntroOpen}
          onComplete={handleFlightComplete}
          subtitle={user ? 'DEPARTURE TO CONTROL TOWER' : 'DEPARTURE TO SIGN IN'}
          arrivalLabel={
            !user
              ? 'ARRIVAL · SIGN IN'
              : user.onboardingComplete === false
                ? 'ARRIVAL · ONBOARDING'
                : 'ARRIVAL · DASHBOARD'
          }
        />
      )}
      {/* Subtle Aviation Ambient Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] cp-hero-aura" aria-hidden="true" />

      {/* Welcome / Hero Section */}
      <section className="relative pt-24 pb-14 lg:pt-28 lg:pb-20 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 text-left animate-slide-up relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-dark-700 bg-dark-900/90 px-3.5 py-1.5 text-xs font-medium text-dark-300 mb-6">
                <span className="h-2 w-2 rounded-full bg-lime-400" />
                {studentName ? (
                  <span>
                    Welcome aboard, <strong className="text-dark-50">{studentName}</strong>
                    {activeCareer ? ` · ${activeCareer.title} Track` : ''}
                  </span>
                ) : (
                  <span>CareerPilot · Personal Career Control Tower</span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-display font-extrabold tracking-tight leading-[1.08] hero-headline-gradient text-balance">
                Your Career Journey Starts Here.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-dark-400 max-w-xl leading-relaxed">
                Discover your potential, build your skills, and navigate your future with AI-powered career guidance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  size="lg"
                  onClick={handleLaunchDashboardFlight}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Explore My Dashboard
                </Button>
                <Link to="/career-recommendations">
                  <Button variant="secondary" size="lg" leftIcon={<Compass className="w-4 h-4 text-primary-400" />}>
                    Explore Career Paths
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-dark-400">
                <span className="flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  8 Structured Career Tracks
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  Phase-by-Phase Roadmaps
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-lime-400" aria-hidden="true" />
                  Internship-Ready Projects
                </span>
              </div>
            </div>

            {/* Right Minimal Aviation Illustration + Full-Screen Beyond-Card Square Waves */}
            <div className="lg:col-span-6 relative">
              {/* Background square waves expanding beyond the card across the entire screen after arrow passes Launch */}
              <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                <div
                  className="cp-screen-square-wave absolute inset-0 rounded-2xl border-2"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--cp-lime) 68%, transparent)',
                    boxShadow: '0 0 36px color-mix(in srgb, var(--cp-lime) 24%, transparent)',
                    animationDelay: '0s',
                  }}
                />
                <div
                  className="cp-screen-square-wave absolute inset-0 rounded-2xl border-2"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--cp-blue) 64%, transparent)',
                    boxShadow: '0 0 42px color-mix(in srgb, var(--cp-blue) 22%, transparent)',
                    animationDelay: '0.26s',
                  }}
                />
                <div
                  className="cp-screen-square-wave absolute inset-0 rounded-2xl border border-dashed"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--cp-lime) 52%, transparent)',
                    animationDelay: '0.52s',
                  }}
                />
                <div
                  className="cp-screen-square-wave absolute inset-0 rounded-2xl border"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--cp-blue) 45%, transparent)',
                    background:
                      'radial-gradient(circle at center, transparent 58%, color-mix(in srgb, var(--cp-blue) 8%, transparent) 100%)',
                    animationDelay: '0.78s',
                  }}
                />
              </div>

              <div className="relative z-10 animate-fade-in" style={{ animationDelay: '120ms' }}>
                <AviationFlightIllustration activeTrackTitle={activeCareer?.title} />
              </div>
            </div>
          </div>

          {/* 3-Step Flight Deck Strip */}
          <Reveal className="mt-14 relative z-10">
            <div className="rounded-2xl border border-dark-700 bg-dark-900/90 overflow-hidden">
              <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-700">
                {CONTROL_TOWER_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="p-6">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-400/12 border border-primary-400/25 text-primary-400 mb-3.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h2 className="text-base font-semibold text-dark-50">{pillar.title}</h2>
                      <p className="mt-1.5 text-sm text-dark-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Workspace Preview */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-10 border-t border-dark-700/60 bg-dark-900/35">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <PhoneWebsitePreview />
          </Reveal>
          <Reveal delayMs={80} className="lg:col-span-7 space-y-5">
            <Badge variant="primary" size="sm">Control Tower Workspace</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              One workspace for <span className="gradient-text">skills, roadmaps &amp; projects</span>
            </h2>
            <p className="text-sm sm:text-base text-dark-400 leading-relaxed max-w-2xl">
              Track every completed topic with real local-timezone learning streaks, organize portfolio projects by domain, and transition seamlessly into curated internship portals once your flight plan reaches 100%.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-4">
                <p className="text-sm font-semibold text-dark-50">Real Progress Tracking</p>
                <p className="mt-1 text-xs text-dark-400">
                  Every topic and assignment updates your phase and overall completion immediately.
                </p>
              </div>
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-4">
                <p className="text-sm font-semibold text-dark-50">Domain Internship Launch</p>
                <p className="mt-1 text-xs text-dark-400">
                  Completing a roadmap unlocks targeted internship platforms for that exact domain.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platform Features */}
      <section id="features" className="relative py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="primary" className="mb-3">Capabilities</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Built for deliberate <span className="gradient-text">career navigation</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-400">
              Everything you need to move from uncertainty to an internship-ready portfolio.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delayMs={index * 50}>
                <FeatureCard feature={feature} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Flight Sequence */}
      <section id="how-it-works" className="relative py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-dark-900/40 border-y border-dark-700/60">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="outline" className="mb-3">Flight Sequence</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Four stages from onboarding to <span className="gradient-text">launch</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-400">
              A clear, structured progression tailored to college students.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, index) => (
              <Reveal key={step.title} delayMs={index * 60}>
                <StepCard step={step} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Predefined Career Paths */}
      <section className="relative py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="outline" className="mb-3">Predefined Routes</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
              Explore <span className="gradient-text">8 structured career roadmaps</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-400">
              Inspect skills, technologies, beginner projects, and complete learning phases for each track.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PREDEFINED_CAREERS.map((career, index) => (
              <Reveal key={career.id} delayMs={index * 40}>
                <Link to={`/explore-career/${career.id}`} className="block group h-full">
                  <Card className="card-hover h-full flex flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-primary-400">
                        {career.category}
                      </span>
                      <h3 className="mt-1.5 text-base font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">
                        {career.title}
                      </h3>
                      <p className="mt-2 text-xs text-dark-400 line-clamp-2 leading-relaxed">
                        {career.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-dark-700 flex items-center justify-between text-xs font-medium text-primary-400">
                      <span>Explore Career</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-4xl">
          <Card className="gradient-border p-8 sm:p-10 text-center">
            <Badge variant="primary" className="mb-4" dot>
              Ready for Takeoff
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Open your CareerPilot Control Tower
            </h2>
            <p className="mt-3 text-sm sm:text-base text-dark-400 max-w-xl mx-auto">
              Start with onboarding or jump straight into your dashboard to explore roadmaps and projects.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              {user ? (
                <Button
                  type="button"
                  size="lg"
                  onClick={handleLaunchDashboardFlight}
                  leftIcon={<Sparkles className="w-4 h-4" />}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Explore My Dashboard
                </Button>
              ) : (
                <Link to="/signup">
                  <Button size="lg" leftIcon={<Sparkles className="w-4 h-4" />} rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Start Free Onboarding
                  </Button>
                </Link>
              )}
              <Link to="/career-recommendations">
                <Button variant="secondary" size="lg">
                  Explore Career Paths
                </Button>
              </Link>
            </div>
          </Card>
        </Reveal>
      </section>
    </div>
  );
};

export default Landing;
