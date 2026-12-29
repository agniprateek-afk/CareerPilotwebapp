import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderGit2,
  Layers,
  Map,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { features } from '../data/features';
import { PREDEFINED_CAREERS } from '../data/careerCatalog';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { getIcon } from '../components/ui/IconMap';
import Reveal from '../components/ui/Reveal';

const WORKSPACE_MODULES = [
  {
    badge: 'Onboarding & Matching',
    icon: Target,
    title: 'Structured Student Calibration',
    description:
      'Capture your degree, branch, semester, existing technical skills, and focus areas once — then prioritize the career tracks that align best with them.',
    highlights: [
      '3-step guided student onboarding with draft saving',
      'Direct skill and interest matching across 8 tech careers',
      'Editable profile settings with persistent student isolation',
    ],
  },
  {
    badge: 'Interactive Flight Plans',
    icon: Map,
    title: 'Expandable Career Roadmaps',
    description:
      'Every career path opens an interactive flowchart and expandable phase checklist packed with curated study topics, technologies, and assignments.',
    highlights: [
      'Visual phase-by-phase flowchart with live status colors',
      'Task and topic completion checkboxes persisted per account',
      'Local-timezone streak counter driven only by real task completions',
    ],
  },
  {
    badge: 'Portfolio Execution',
    icon: FolderGit2,
    title: 'Course-Filtered Projects & Internships',
    description:
      'Choose the domain you want to build in first, update project status as you ship code, attach your GitHub links, and launch domain internship platforms.',
    highlights: [
      'Course selector before displaying domain-matched project cards',
      'Not Started, In Progress, and Completed status tracking',
      'Direct domain internship platform hubs unlocked at 100% roadmap completion',
    ],
  },
  {
    badge: 'Study Workspace',
    icon: Bot,
    title: 'Context-Ready Smart Tutor UI',
    description:
      'Access a dedicated study workspace pre-loaded with your active career track, current roadmap phase, and quick suggested questions.',
    highlights: [
      'Topic jump directly from dashboard search into study prompts',
      'Transparent UI state prepared for future Gemini API integration',
      'No fabricated metrics, fake badges, or placeholder progress numbers',
    ],
  },
];

const Features = () => {
  const { user } = useAuth();
  const primaryHref = user
    ? user.onboardingComplete === false
      ? '/onboarding'
      : '/dashboard'
    : '/signup';

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] cp-hero-aura" aria-hidden="true" />

      {/* Hero Header */}
      <section className="relative pt-24 pb-12 lg:pt-28 lg:pb-16 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl text-center animate-slide-up">
          <Badge variant="primary" className="mb-4" dot>
            Platform Capabilities
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight hero-headline-gradient text-balance">
            Everything Inside Your Career Control Tower
          </h1>
          <p className="mt-4 text-base sm:text-lg text-dark-400 max-w-2xl mx-auto leading-relaxed">
            Built to guide college students from initial skill discovery to structured learning roadmaps, domain projects, and internship portals.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to={primaryHref}>
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                {user ? 'Explore My Dashboard' : 'Start Free Onboarding'}
              </Button>
            </Link>
            <Link to="/career-recommendations">
              <Button variant="secondary" size="lg" leftIcon={<Compass className="w-4 h-4 text-primary-400" />}>
                Explore Career Paths
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Core 6 Feature Cards */}
      <section className="relative py-10 lg:py-14 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = getIcon(feature.icon);
            return (
              <Reveal key={feature.title} delayMs={index * 45}>
                <Card className="card-hover h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-400/12 border border-primary-400/25 text-primary-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-dark-50">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-dark-400">{feature.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Deep-Dive Workspace Modules */}
      <section className="relative py-14 lg:py-18 px-4 sm:px-6 lg:px-10 bg-dark-900/35 border-y border-dark-700/60">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl mb-10">
            <Badge variant="outline" className="mb-3">
              <Layers className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
              Workspace Architecture
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Focused modules built for real student progress
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-dark-400">
              Every screen connects directly to your saved onboarding profile and task completion records.
            </p>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {WORKSPACE_MODULES.map((mod, idx) => {
              const ModIcon = mod.icon;
              return (
                <Reveal key={mod.title} delayMs={idx * 60}>
                  <Card className="h-full p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dark-800 border border-primary-400/35 text-primary-400">
                          <ModIcon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-primary-400">
                            {mod.badge}
                          </span>
                          <h3 className="text-lg font-semibold text-dark-50">{mod.title}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-dark-400 leading-relaxed mb-5">{mod.description}</p>

                    <ul className="space-y-2.5">
                      {mod.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-dark-200">
                          <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Career Tracks Strip */}
      <section className="relative py-14 lg:py-18 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <Badge variant="primary" size="sm" className="mb-2">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                {PREDEFINED_CAREERS.length} Structured Tracks
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                Supported Career Paths
              </h2>
            </div>
            <Link to="/career-recommendations" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:underline">
              Compare all career tracks
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PREDEFINED_CAREERS.map((career, idx) => (
              <Reveal key={career.id} delayMs={idx * 35}>
                <Link to={`/explore-career/${career.id}`} className="block group h-full">
                  <Card className="card-hover h-full p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-primary-400">
                        {career.category}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">
                        {career.title}
                      </h3>
                      <p className="mt-2 text-xs text-dark-400 line-clamp-2">{career.shortDescription}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-dark-700 flex items-center justify-between text-xs font-medium text-primary-400">
                      <span>View Roadmap Overview</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative pb-20 px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-4xl">
          <Card className="gradient-border p-8 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/15 border border-lime-400/35 text-lime-400">
              <TrendingUp className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Ready to plan your next career milestone?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-dark-400 max-w-xl mx-auto">
              See how the 4-stage workflow moves you from onboarding to portfolio projects and internships.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link to={primaryHref}>
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  {user ? 'Open My Dashboard' : 'Get Started Free'}
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button variant="secondary" size="lg" leftIcon={<Briefcase className="w-4 h-4 text-primary-400" />}>
                  See How It Works
                </Button>
              </Link>
            </div>
            <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-dark-500">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400" aria-hidden="true" />
              Free student learning workspace — no subscriptions or paywalls.
            </p>
          </Card>
        </Reveal>
      </section>
    </div>
  );
};

export default Features;
