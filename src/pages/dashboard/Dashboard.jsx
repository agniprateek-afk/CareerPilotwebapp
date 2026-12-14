import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Layers,
  Map,
  Target,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { learningStats } from '../../data/user';
import {
  PREDEFINED_CAREERS,
  getPredefinedCareerById,
  getStudentSkillsList,
  rankCareersForStudent,
} from '../../data/careerCatalog';
import {
  getRoadmapDataByCareerId,
  resolveRoadmapCareerId,
} from '../../data/roadmaps/index.js';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { CircularProgress, Progress } from '../../components/ui/Progress';

const BASE_WEEKLY_ACTIVITY = [
  { day: 'Mon', items: 2 },
  { day: 'Tue', items: 4 },
  { day: 'Wed', items: 3 },
  { day: 'Thu', items: 5 },
  { day: 'Fri', items: 2 },
  { day: 'Sat', items: 4 },
  { day: 'Sun', items: 1 },
];

const getActiveRoadmapMetrics = (roadmap, completedIds = []) => {
  if (!roadmap) {
    return {
      totalItems: 0,
      completedItems: 0,
      overallPercent: 0,
      completedPhases: 0,
      phases: [],
      nextItems: [],
      skillDomains: [],
    };
  }

  const completedSet = new Set(completedIds);
  const orderedPhases = [...(roadmap.phases || [])].sort((a, b) => (a.order || 0) - (b.order || 0));

  let totalItems = 0;
  let completedItems = 0;
  const allItems = [];

  const phases = orderedPhases.map((phase, index) => {
    const topics = (phase.topics || []).map((t, i) => ({
      id: typeof t === 'string' ? `${phase.id}-topic-${i}` : t.id,
      title: typeof t === 'string' ? t : t.title,
      kind: 'Topic',
      phaseTitle: phase.title,
      phaseOrder: phase.order || index + 1,
    }));

    const tasks = (phase.tasks || []).map((t, i) => ({
      id: typeof t === 'string' ? `${phase.id}-task-${i}` : t.id,
      title: typeof t === 'string' ? t : t.title,
      kind: t?.type === 'assignment' ? 'Assignment' : 'Checklist',
      phaseTitle: phase.title,
      phaseOrder: phase.order || index + 1,
    }));

    const phaseItems = [...topics, ...tasks];
    allItems.push(...phaseItems);

    const done = phaseItems.filter((item) => completedSet.has(item.id)).length;
    const total = phaseItems.length;
    totalItems += total;
    completedItems += done;

    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    const isDone = total > 0 && done === total;
    const isInProgress = done > 0 && done < total;

    return {
      id: phase.id,
      order: phase.order || index + 1,
      title: phase.title,
      shortTitle: phase.title.replace(/^Phase \d+:\s*/i, ''),
      estimatedDuration: phase.estimatedDuration,
      done,
      total,
      percent,
      isDone,
      isInProgress,
      technologies: phase.technologies || [],
    };
  });

  const overallPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const completedPhases = phases.filter((p) => p.isDone).length;

  // Prioritize incomplete items first for Continue Learning, or show first 5 items if finished
  const pendingItems = allItems.filter((item) => !completedSet.has(item.id));
  const nextItems = (pendingItems.length > 0 ? pendingItems : allItems).slice(0, 5);

  const skillDomains = phases.slice(0, 4).map((p) => ({
    name: p.shortTitle,
    progress: p.percent,
    completed: p.done,
    total: p.total,
  }));

  return {
    totalItems,
    completedItems,
    overallPercent,
    completedPhases,
    phases,
    nextItems,
    skillDomains,
  };
};

const Dashboard = () => {
  const { user, selectCareer, toggleRoadmapTask } = useAuth();

  const rankedCareers = useMemo(
    () => rankCareersForStudent(user?.onboardingData),
    [user?.onboardingData]
  );

  const initialCareerId = useMemo(() => {
    const resolved = resolveRoadmapCareerId(user?.selectedCareerId);
    if (resolved && getRoadmapDataByCareerId(resolved)) return resolved;
    return rankedCareers[0]?.id || 'machine-learning-engineer';
  }, [user?.selectedCareerId, rankedCareers]);

  const [activeCareerId, setActiveCareerId] = useState(initialCareerId);
  const [chartsVisible, setChartsVisible] = useState(false);

  useEffect(() => {
    const resetTimer = setTimeout(() => setChartsVisible(false), 0);
    const showTimer = setTimeout(() => setChartsVisible(true), 60);
    return () => {
      clearTimeout(resetTimer);
      clearTimeout(showTimer);
    };
  }, [activeCareerId]);

  const activeCareer = getPredefinedCareerById(activeCareerId) || PREDEFINED_CAREERS[0];
  const activeRoadmap = getRoadmapDataByCareerId(activeCareer.id);
  const completedIds = useMemo(
    () => user?.roadmapProgress?.[activeCareer.id] || [],
    [user?.roadmapProgress, activeCareer.id]
  );
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const metrics = useMemo(
    () => getActiveRoadmapMetrics(activeRoadmap, completedIds),
    [activeRoadmap, completedIds]
  );

  const studentSkills = useMemo(
    () => getStudentSkillsList(user?.onboardingData),
    [user?.onboardingData]
  );

  const handleCareerSwitch = (careerId) => {
    setActiveCareerId(careerId);
    if (user) {
      selectCareer(careerId);
    }
  };

  const handleToggleLearningItem = (itemId) => {
    toggleRoadmapTask(activeCareer.id, itemId);
  };

  const weeklyActivity = useMemo(() => {
    const todayBoost = Math.min(metrics.completedItems, 6);
    return BASE_WEEKLY_ACTIVITY.map((entry, idx) =>
      idx === BASE_WEEKLY_ACTIVITY.length - 1
        ? { ...entry, items: entry.items + todayBoost }
        : entry
    );
  }, [metrics.completedItems]);

  const maxWeeklyItems = Math.max(...weeklyActivity.map((d) => d.items), 1);

  const achievements = [
    {
      id: 'first-step',
      label: 'First Step',
      detail: 'Complete 1st roadmap item',
      unlocked: metrics.completedItems >= 1,
    },
    {
      id: 'phase-finisher',
      label: 'Phase Finisher',
      detail: 'Finish an entire phase',
      unlocked: metrics.completedPhases >= 1,
    },
    {
      id: 'halfway',
      label: 'Momentum Builder',
      detail: 'Reach 50% roadmap progress',
      unlocked: metrics.overallPercent >= 50,
    },
    {
      id: 'track-master',
      label: 'Path Complete',
      detail: '100% roadmap completion',
      unlocked: metrics.overallPercent === 100 && metrics.totalItems > 0,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const firstName = user?.onboardingData?.academic?.fullName?.split(' ')[0] || user?.name?.split(' ')[0] || 'Student';

  return (
    <div className="p-6 lg:p-8 xl:px-10 w-full space-y-6 animate-slide-up">
      {/* Welcome & Selected Career Path Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-primary-400">
            Student Overview
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-dark-50">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Focused progress across your target career roadmap and weekly milestones.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/career-recommendations">
            <Button variant="secondary" size="sm" leftIcon={<Compass className="w-4 h-4" />}>
              Explore Careers
            </Button>
          </Link>
          <Link to={`/career-roadmap/${activeCareer.id}`}>
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Open Full Roadmap
            </Button>
          </Link>
        </div>
      </div>

      {/* Selected Career Path Bar */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/12 border border-primary-500/25 text-primary-400">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs uppercase tracking-wider text-dark-400 font-medium">
                  Selected Career Path
                </span>
                <Badge variant="outline" size="sm">{activeCareer.category}</Badge>
              </div>
              <p className="text-base sm:text-lg font-display font-semibold text-dark-50 mt-0.5">
                {activeCareer.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {PREDEFINED_CAREERS.slice(0, 4).map((career) => {
              const isCurrent = career.id === activeCareer.id;
              return (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => handleCareerSwitch(career.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer ${
                    isCurrent
                      ? 'cp-btn-primary border-primary-500 font-semibold'
                      : 'bg-dark-950 border-dark-700 text-dark-300 hover:border-primary-500/35 hover:text-dark-50'
                  }`}
                >
                  {career.title}
                </button>
              );
            })}
            <select
              aria-label="Switch career path"
              value={activeCareer.id}
              onChange={(e) => handleCareerSwitch(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-dark-950 border border-dark-700 text-dark-200 focus:outline-none focus:border-primary-500/50 cursor-pointer"
            >
              {PREDEFINED_CAREERS.map((career) => (
                <option key={career.id} value={career.id}>
                  {career.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Top Metrics Row: Roadmap Completion + Weekly Activity + Streak & Achievements */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Roadmap Completion Card */}
        <Card className="lg:col-span-5 p-6 card-hover flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-dark-400">
                Roadmap Completion
              </span>
              <h2 className="mt-1 text-lg font-display font-semibold text-dark-50">
                {activeCareer.title}
              </h2>
              <p className="mt-1 text-xs text-dark-400">
                {metrics.completedItems} of {metrics.totalItems} topics &amp; assignments completed
              </p>
            </div>
            <CircularProgress
              value={chartsVisible ? metrics.overallPercent : 0}
              size={84}
              strokeWidth={7}
              color={metrics.overallPercent === 100 ? 'success' : 'primary'}
            />
          </div>

          <div className="mt-6 pt-4 border-t border-dark-700 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-dark-950/70 border border-dark-700/80 p-2.5">
              <div className="text-sm font-mono font-semibold text-dark-50">
                {metrics.completedPhases}/{metrics.phases.length}
              </div>
              <div className="text-[11px] text-dark-400 mt-0.5">Phases</div>
            </div>
            <div className="rounded-xl bg-dark-950/70 border border-dark-700/80 p-2.5">
              <div className="text-sm font-mono font-semibold text-primary-400">
                {metrics.overallPercent}%
              </div>
              <div className="text-[11px] text-dark-400 mt-0.5">Completed</div>
            </div>
            <div className="rounded-xl bg-dark-950/70 border border-dark-700/80 p-2.5">
              <div className="text-sm font-mono font-semibold text-dark-50">
                {activeRoadmap?.estimatedDuration || '—'}
              </div>
              <div className="text-[11px] text-dark-400 mt-0.5">Duration</div>
            </div>
          </div>
        </Card>

        {/* Weekly Learning Activity Chart */}
        <Card className="lg:col-span-4 p-6 card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-dark-400">
                Weekly Learning Activity
              </span>
              <h2 className="mt-1 text-base font-display font-semibold text-dark-50">
                Tasks &amp; Study Sessions
              </h2>
            </div>
            <BarChart3 className="w-4 h-4 text-primary-400" aria-hidden="true" />
          </div>

          <div className="flex items-end justify-between gap-2.5 h-32 pt-4">
            {weeklyActivity.map((entry, idx) => {
              const heightPercent = Math.max(Math.round((entry.items / maxWeeklyItems) * 100), 12);
              const isToday = idx === weeklyActivity.length - 1;
              return (
                <div key={entry.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-mono text-dark-400">{entry.items}</span>
                  <div className="w-full max-w-[28px] flex-1 rounded-lg bg-dark-800/80 border border-dark-700/70 flex items-end overflow-hidden p-0.5">
                    <div
                      className={`w-full rounded-md transition-[height] duration-700 ease-out ${
                        isToday ? 'bg-primary-400' : 'bg-primary-500/65'
                      }`}
                      style={{
                        height: chartsVisible ? `${heightPercent}%` : '0%',
                        transitionDelay: `${idx * 45}ms`,
                      }}
                    />
                  </div>
                  <span className={`text-[11px] ${isToday ? 'text-primary-400 font-semibold' : 'text-dark-400'}`}>
                    {entry.day}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Achievement & Learning Streak Cards */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <Card className="p-5 card-hover flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-dark-400">Learning Streak</span>
              <div className="mt-1 text-2xl font-display font-bold text-dark-50">
                {learningStats.currentStreak} days
              </div>
              <p className="text-xs text-dark-400 mt-0.5">
                Best: {learningStats.longestStreak} days
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/12 border border-primary-500/25 text-primary-400">
              <Flame className="w-5 h-5" aria-hidden="true" />
            </div>
          </Card>

          <Card className="p-5 card-hover flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-medium text-dark-400">Achievements</span>
                <div className="text-base font-display font-semibold text-dark-50">
                  {unlockedCount} of {achievements.length} Unlocked
                </div>
              </div>
              <Award className="w-5 h-5 text-primary-400" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  title={item.detail}
                  className={`rounded-xl px-2.5 py-2 border text-xs transition-colors ${
                    item.unlocked
                      ? 'bg-primary-500/10 border-primary-500/30 text-primary-300'
                      : 'bg-dark-950/60 border-dark-700/80 text-dark-500'
                  }`}
                >
                  <div className="font-medium truncate">{item.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Middle Row: Continue Learning (Functional Checkboxes) + Skill Progress Card */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Continue Learning Section */}
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary-400" aria-hidden="true" />
                Continue Learning
              </h2>
              <p className="text-xs text-dark-400 mt-0.5">
                Check off your next topics and assignments — progress updates immediately.
              </p>
            </div>
            <Link
              to={`/career-roadmap/${activeCareer.id}`}
              className="text-xs font-medium text-primary-400 hover:underline flex items-center gap-1 shrink-0"
            >
              All tasks <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {metrics.nextItems.map((item) => {
              const checked = completedSet.has(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                    checked
                      ? 'border-primary-500/35 bg-primary-500/8'
                      : 'border-dark-700 bg-dark-950/60 hover:border-primary-500/30'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleLearningItem(item.id)}
                      className="mt-0.5 h-4 w-4 rounded border-dark-600 bg-dark-900 accent-primary-500 cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <p className={`text-sm font-medium ${checked ? 'line-through text-dark-400' : 'text-dark-100'}`}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-dark-400 mt-0.5 truncate">
                        Phase {item.phaseOrder} · {item.phaseTitle.replace(/^Phase \d+:\s*/i, '')}
                      </p>
                    </div>
                  </div>
                  <Badge variant={item.kind === 'Assignment' ? 'primary' : 'outline'} size="sm" className="shrink-0">
                    {item.kind}
                  </Badge>
                </label>
              );
            })}
          </div>
        </Card>

        {/* Skill Progress Card */}
        <Card className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary-400" aria-hidden="true" />
                  Skill Progress
                </h2>
                <p className="text-xs text-dark-400 mt-0.5">
                  Core capabilities tracked across your active roadmap
                </p>
              </div>
              <Link to="/progress" className="text-xs font-medium text-primary-400 hover:underline">
                Details →
              </Link>
            </div>

            <div className="space-y-4">
              {metrics.skillDomains.map((domain) => (
                <div key={domain.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-dark-100 truncate pr-2">{domain.name}</span>
                    <span className="font-mono text-dark-400 shrink-0">
                      {domain.completed}/{domain.total} ({domain.progress}%)
                    </span>
                  </div>
                  <Progress
                    value={domain.progress}
                    size="sm"
                    color={domain.progress === 100 ? 'success' : 'primary'}
                  />
                </div>
              ))}
            </div>
          </div>

          {studentSkills.length > 0 && (
            <div className="mt-5 pt-4 border-t border-dark-700">
              <p className="text-[11px] font-medium uppercase tracking-wider text-dark-400 mb-2">
                Your Profile Skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {studentSkills.slice(0, 6).map((skill) => (
                  <Badge key={skill} variant="default" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Bottom Row: Calm Roadmap Preview */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2">
              <Map className="w-4 h-4 text-primary-400" aria-hidden="true" />
              Roadmap Preview
            </h2>
            <p className="text-xs text-dark-400 mt-0.5">
              Phase-by-phase breakdown for {activeCareer.title}
            </p>
          </div>
          <Link to={`/career-roadmap/${activeCareer.id}`}>
            <Button variant="secondary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              View Visual Flowchart &amp; Phases
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.phases.map((phase) => (
            <Link
              key={phase.id}
              to={`/career-roadmap/${activeCareer.id}`}
              className="block rounded-xl border border-dark-700 bg-dark-950/60 p-4 card-hover"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-semibold text-primary-400">
                  Phase {String(phase.order).padStart(2, '0')}
                </span>
                <Badge
                  variant={phase.isDone ? 'success' : phase.isInProgress ? 'primary' : 'outline'}
                  size="sm"
                >
                  {phase.isDone ? (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      Completed
                    </span>
                  ) : phase.isInProgress ? (
                    'In Progress'
                  ) : (
                    'Upcoming'
                  )}
                </Badge>
              </div>
              <h3 className="text-sm font-semibold text-dark-50 line-clamp-1">
                {phase.shortTitle}
              </h3>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-dark-400 mb-1">
                  <span>{phase.done}/{phase.total} items</span>
                  <span className="font-mono">{phase.percent}%</span>
                </div>
                <Progress
                  value={phase.percent}
                  size="sm"
                  color={phase.isDone ? 'success' : 'primary'}
                />
              </div>
              {phase.estimatedDuration && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-dark-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{phase.estimatedDuration}</span>
                </div>
              )}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
