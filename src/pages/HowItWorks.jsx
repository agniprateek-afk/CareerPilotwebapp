import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Compass,
  FolderGit2,
  Map,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Reveal from '../components/ui/Reveal';

const FLIGHT_STAGES = [
  {
    step: '01',
    waypoint: 'WP-01 · Departure',
    title: 'Sign Up & Complete Student Onboarding',
    description:
      'Enter your academic details (degree, branch, year, semester, college), list your current technical skills, and pick the career domains that interest you.',
    icon: ClipboardList,
    actionLabel: 'Open Onboarding',
    actionHref: '/onboarding',
    deliverables: [
      'Prefilled student profile persisted per account',
      'Draft save support so you can resume anytime',
      'Clean 3-step progress bar with inline validation',
    ],
  },
  {
    step: '02',
    waypoint: 'WP-02 · Route Selection',
    title: 'Explore Matched Career Paths',
    description:
      'Review curated recommendations across 8 tech domains ranked by your interests and skills. Compare role summaries, required skills, technologies, and beginner projects.',
    icon: Compass,
    actionLabel: 'Browse Career Paths',
    actionHref: '/career-recommendations',
    deliverables: [
      'Direct interest and skill match reasoning on every card',
      'Detailed career exploration breakdown before committing',
      'One-click Generate Roadmap launch for your chosen track',
    ],
  },
  {
    step: '03',
    waypoint: 'WP-03 · In Flight',
    title: 'Follow Your Phase-by-Phase Roadmap',
    description:
      'Study structured phases in order, jump directly from the flowchart or dashboard Continue Learning widget, and mark real topics and assignments complete.',
    icon: Map,
    actionLabel: 'View Roadmaps',
    actionHref: '/roadmap',
    deliverables: [
      'Live progress bars updated instantly from checked items',
      'Curated documentation, guides, and practical assignments',
      'Accurate daily streak computed from your local-timezone completions',
    ],
  },
  {
    step: '04',
    waypoint: 'WP-04 · Career Launch',
    title: 'Ship Domain Projects & Unlock Internships',
    description:
      'Head into the Projects workspace, pick the course domain you want to build in, track project status with GitHub links, and launch into internship platforms at 100% completion.',
    icon: Rocket,
    actionLabel: 'Explore Projects',
    actionHref: '/projects',
    deliverables: [
      'Course selector first, followed by domain-matched portfolio projects',
      'Not Started, In Progress, and Completed milestone controls',
      'Direct links to domain-relevant internship portals upon completion',
    ],
  },
];

const WORKSPACE_PRINCIPLES = [
  {
    title: 'Zero Fake Progress or Stats',
    description: 'Every completion percentage, task counter, and streak is calculated strictly from the tasks you complete.',
  },
  {
    title: 'Per-Student Data Isolation',
    description: 'Each signed-in student keeps isolated roadmaps, timestamps, and project statuses without cross-account leakage.',
  },
  {
    title: 'Dark & Light Mode Ready',
    description: 'Midnight Navy control-tower dark mode by default, with a high-contrast light theme toggleable in one click.',
  },
];

const HowItWorks = () => {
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
            Flight Sequence · 4 Stages
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight hero-headline-gradient text-balance">
            How CareerPilot Guides Your Journey
          </h1>
          <p className="mt-4 text-base sm:text-lg text-dark-400 max-w-2xl mx-auto leading-relaxed">
            A clear four-step progression designed to take you from initial skill assessment to structured learning, shipped projects, and domain internship applications.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to={primaryHref}>
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                {user ? 'Open My Dashboard' : 'Start Free Onboarding'}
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

      {/* Compact Horizontal Flight Strip */}
      <section className="relative pb-10 px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {FLIGHT_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-dark-700 bg-dark-900/90 p-4 flex items-center gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-400/15 border border-lime-400/35 text-lime-400 font-mono font-bold text-xs">
                  {stage.step}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-primary-400 truncate">{stage.waypoint}</p>
                  <p className="text-xs sm:text-sm font-semibold text-dark-100 truncate">
                    {stage.title.split(' ').slice(0, 3).join(' ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Detailed 4-Stage Walkthrough */}
      <section className="relative py-8 lg:py-12 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-6xl space-y-6">
          {FLIGHT_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const stageTarget =
              !user && stage.actionHref === '/projects' ? '/signup' : stage.actionHref;

            return (
              <Reveal key={stage.step} delayMs={idx * 60}>
                <Card className="p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-lime-400/15 border border-lime-400/35 text-lime-400 font-mono font-bold text-xs">
                          STEP {stage.step}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-primary-400">
                          {stage.waypoint}
                        </span>
                      </div>

                      <div className="flex items-start gap-3.5 pt-1">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dark-800 border border-primary-400/35 text-primary-400">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="text-xl font-display font-bold text-dark-50">{stage.title}</h2>
                          <p className="mt-2 text-sm text-dark-400 leading-relaxed">{stage.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-dark-700 bg-dark-950/60 p-5 space-y-3">
                      <p className="text-xs font-mono uppercase tracking-wider text-dark-400">
                        What happens in this stage
                      </p>
                      <ul className="space-y-2">
                        {stage.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-dark-200">
                            <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <Link
                          to={stageTarget}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-400 hover:underline"
                        >
                          {stage.actionLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Workspace Standards */}
      <section className="relative py-14 px-4 sm:px-6 lg:px-10 bg-dark-900/35 border-y border-dark-700/60 mt-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400" aria-hidden="true" />
              Design Principles
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Built for honest, trackable student execution
            </h2>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {WORKSPACE_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 50}>
                <Card className="h-full p-6">
                  <h3 className="text-base font-semibold text-dark-50">{item.title}</h3>
                  <p className="mt-2 text-sm text-dark-400 leading-relaxed">{item.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-4xl">
          <Card className="gradient-border p-8 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-400/12 border border-primary-400/30 text-primary-400">
              <FolderGit2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Ready for your departure check?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-dark-400 max-w-xl mx-auto">
              Start student onboarding or preview all 8 career roadmaps right away.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link to={primaryHref}>
                <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  {user ? 'Explore My Dashboard' : 'Start Free Onboarding'}
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="secondary" size="lg" leftIcon={<Briefcase className="w-4 h-4 text-primary-400" />}>
                  Explore Platform Features
                </Button>
              </Link>
            </div>
          </Card>
        </Reveal>
      </section>
    </div>
  );
};

export default HowItWorks;
