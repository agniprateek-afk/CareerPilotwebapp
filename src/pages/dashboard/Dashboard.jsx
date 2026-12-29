import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Layers,
  Map,
  Search,
  Target,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import {
  computeStudentActivityMetrics,
  formatActivityTimestamp,
  getStudentActiveRoadmaps,
  searchCareersAndTopics,
} from '../../utils/studentWorkspace';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [topicQuery, setTopicQuery] = useState('');

  const studentName =
    user?.onboardingData?.academic?.fullName?.trim() ||
    user?.name?.trim() ||
    'Student';

  const selectedCareer = user?.selectedCareerId
    ? getPredefinedCareerById(user.selectedCareerId)
    : null;

  const activeRoadmaps = useMemo(() => getStudentActiveRoadmaps(user), [user]);
  const primaryRoadmap = activeRoadmaps[0] || null;
  const activity = useMemo(() => computeStudentActivityMetrics(user), [user]);

  const searchResults = useMemo(
    () => (topicQuery.trim().length >= 2 ? searchCareersAndTopics(topicQuery) : []),
    [topicQuery]
  );

  const handleTopicSubmit = (e) => {
    e.preventDefault();
    const q = topicQuery.trim();
    if (!q) return;
    if (searchResults.length > 0) {
      navigate(searchResults[0].href);
      return;
    }
    navigate(`/smart-tutor?topic=${encodeURIComponent(q)}`);
  };

  const quickTopicSuggestions = useMemo(() => {
    if (primaryRoadmap?.currentPhase?.technologies?.length) {
      return primaryRoadmap.currentPhase.technologies.slice(0, 4);
    }
    return ['Python', 'React', 'PostgreSQL', 'Docker'];
  }, [primaryRoadmap]);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* 1. Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
            Welcome back, {studentName}
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Continue building your career, one skill at a time.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-dark-400">
              <Target className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
              Selected Career Path:
            </span>
            {selectedCareer ? (
              <Badge variant="primary" size="sm">
                {selectedCareer.title}
              </Badge>
            ) : (
              <span className="text-xs text-dark-400">
                Not selected yet —{' '}
                <Link to="/career-recommendations" className="text-primary-400 hover:underline font-medium">
                  choose a career path
                </Link>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/progress">
            <Button variant="ghost" size="sm">
              My Progress
            </Button>
          </Link>
          <Link to="/resources">
            <Button variant="ghost" size="sm">
              Resources
            </Button>
          </Link>
          <Link to="/career-recommendations">
            <Button variant="secondary" size="sm" leftIcon={<Compass className="w-4 h-4" />}>
              Explore Careers
            </Button>
          </Link>
          {primaryRoadmap ? (
            <Link to={`/career-roadmap/${primaryRoadmap.careerId}`}>
              <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Open Roadmap
              </Button>
            </Link>
          ) : (
            <Link to="/roadmap">
              <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Browse Roadmaps
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* 2. Compact Roadmap Progress Window + Continue Learning */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Compact Roadmap Progress Window */}
        <Card className="lg:col-span-5 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-dark-300 flex items-center gap-2">
                <Map className="w-4 h-4 text-primary-400" aria-hidden="true" />
                In-Progress Roadmaps
              </h2>
              {activeRoadmaps.length > 1 && (
                <Link to="/roadmap" className="text-xs text-primary-400 hover:underline">
                  View all
                </Link>
              )}
            </div>

            {activeRoadmaps.length === 0 ? (
              <div className="rounded-xl border border-dashed border-dark-700 bg-dark-950/60 p-5 text-center space-y-3">
                <p className="text-sm text-dark-300">
                  Start your roadmap to see your progress here.
                </p>
                <Link to="/career-recommendations" className="inline-block">
                  <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Select Career Roadmap
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {activeRoadmaps.slice(0, 3).map((rm) => (
                  <div
                    key={rm.careerId}
                    className="rounded-xl border border-dark-700 bg-dark-950/70 p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-dark-50 truncate">
                          {rm.careerTitle}
                        </h3>
                        <p className="text-xs text-dark-400 truncate mt-0.5">
                          {rm.currentPhase ? rm.currentPhase.title : 'Ready to start'}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-bold text-primary-400 shrink-0">
                        {rm.overallPercent}%
                      </span>
                    </div>

                    <Progress
                      value={rm.overallPercent}
                      size="sm"
                      color={rm.overallPercent === 100 ? 'success' : 'primary'}
                    />

                    <div className="flex items-center justify-between gap-2 text-[11px] text-dark-400 pt-0.5">
                      <span className="font-mono">
                        {rm.completedTasks} / {rm.totalTasks} tasks
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        {formatActivityTimestamp(rm.lastActivityTimestamp)}
                      </span>
                    </div>

                    <div className="pt-1">
                      <Link to={`/career-roadmap/${rm.careerId}`}>
                        <Button variant="secondary" size="sm" fullWidth rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                          Open Roadmap
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Continue Learning Section (Next Incomplete Task) */}
        <Card className="lg:col-span-7 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-dark-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary-400" aria-hidden="true" />
                Continue Learning
              </h2>
              {primaryRoadmap?.nextIncompleteItem && (
                <Badge variant="outline" size="sm">
                  {primaryRoadmap.nextIncompleteItem.kind}
                </Badge>
              )}
            </div>

            {!primaryRoadmap ? (
              <div className="rounded-xl border border-dashed border-dark-700 bg-dark-950/60 p-6 text-center space-y-3">
                <p className="text-sm text-dark-300">
                  Start your roadmap to see your next topic and task here.
                </p>
                <Link to="/roadmap" className="inline-block">
                  <Button variant="secondary" size="sm">
                    Explore Predefined Roadmaps
                  </Button>
                </Link>
              </div>
            ) : primaryRoadmap.nextIncompleteItem ? (
              <div className="rounded-xl border border-dark-700 bg-dark-950/70 p-5 space-y-4">
                <div>
                  <span className="text-xs font-mono font-medium text-primary-400">
                    {primaryRoadmap.nextIncompleteItem.phaseTitle}
                  </span>
                  <h3 className="mt-1.5 text-lg sm:text-xl font-display font-bold text-dark-50">
                    {primaryRoadmap.nextIncompleteItem.title}
                  </h3>
                  <p className="mt-2 text-sm text-dark-400 leading-relaxed">
                    {primaryRoadmap.nextIncompleteItem.phaseDescription ||
                      `Next step in your ${primaryRoadmap.careerTitle} roadmap.`}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-dark-700/80">
                  <span className="text-xs text-dark-400 font-mono">
                    {primaryRoadmap.completedTasks} of {primaryRoadmap.totalTasks} completed
                  </span>
                  <Link
                    to={`/career-roadmap/${primaryRoadmap.careerId}?phase=${encodeURIComponent(
                      primaryRoadmap.nextIncompleteItem.phaseId
                    )}&item=${encodeURIComponent(primaryRoadmap.nextIncompleteItem.id)}`}
                  >
                    <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Continue Learning
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-primary-400/30 bg-primary-400/8 p-5 space-y-3">
                <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  All tasks completed in {primaryRoadmap.careerTitle}
                </div>
                <p className="text-sm text-dark-300">
                  You have completed every topic and assignment in this roadmap. Review your projects or explore another track.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <Link to={`/internships/${primaryRoadmap.careerId}`}>
                    <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Find {primaryRoadmap.careerTitle} Internships
                    </Button>
                  </Link>
                  <Link to="/projects">
                    <Button variant="secondary" size="sm">View Career Projects</Button>
                  </Link>
                  <Link to={`/career-roadmap/${primaryRoadmap.careerId}`}>
                    <Button variant="ghost" size="sm">Review Roadmap</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* 3. Real Learning Activity Section */}
      <Card className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-dark-300 flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-primary-400" aria-hidden="true" />
            Learning Activity
          </h2>
          {activity.totalTasksCompleted === 0 && (
            <span className="text-xs text-dark-400">
              Start your roadmap to see your progress here.
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-dark-700 bg-dark-950/70 p-4">
            <p className="text-xs text-dark-400">Tasks completed today</p>
            <p className="mt-1.5 text-2xl font-mono font-bold text-dark-50">
              {activity.tasksCompletedToday}
            </p>
          </div>

          <div className="rounded-xl border border-dark-700 bg-dark-950/70 p-4">
            <p className="text-xs text-dark-400">Tasks completed this week</p>
            <p className="mt-1.5 text-2xl font-mono font-bold text-dark-50">
              {activity.tasksCompletedThisWeek}
            </p>
          </div>

          <div className="rounded-xl border border-dark-700 bg-dark-950/70 p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-dark-400">Current learning streak</p>
              <p className="mt-1.5 text-2xl font-mono font-bold text-primary-400">
                {activity.currentStreak} {activity.currentStreak === 1 ? 'day' : 'days'}
              </p>
            </div>
            <Flame className="w-5 h-5 text-primary-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="rounded-xl border border-dark-700 bg-dark-950/70 p-4">
            <p className="text-xs text-dark-400">Last completed topic</p>
            {activity.lastCompletedItem ? (
              <div className="mt-1.5">
                <p className="text-sm font-semibold text-dark-50 truncate" title={activity.lastCompletedItem.title}>
                  {activity.lastCompletedItem.title}
                </p>
                <p className="text-[11px] text-dark-400 mt-0.5 truncate">
                  {formatActivityTimestamp(activity.lastCompletedItem.completedAt)}
                </p>
              </div>
            ) : (
              <p className="mt-1.5 text-sm text-dark-500">No activity recorded yet</p>
            )}
          </div>
        </div>
      </Card>

      {/* 4. "What do you want to learn?" Topic Lookup (roadmap.sh style) */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-base font-display font-semibold text-dark-50 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary-400" aria-hidden="true" />
              What do you want to learn?
            </h2>
            <p className="mt-1 text-xs text-dark-400">
              Jump directly to matching roadmap phases, career tracks, or open the Smart Tutor workspace.
            </p>
          </div>

          <form onSubmit={handleTopicSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-dark-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder="Enter a skill or topic (e.g., PyTorch, React, SQL)..."
                aria-label="Enter a skill or topic to learn"
                className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-dark-950 border border-dark-700 text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-400/60"
              />
            </div>
            <Button type="submit" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Explore Topic
            </Button>
          </form>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-dark-500">Quick topics:</span>
          {quickTopicSuggestions.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicQuery(topic)}
              className="px-2.5 py-1 rounded-lg bg-dark-950 border border-dark-700 text-xs text-dark-300 hover:border-primary-400/50 hover:text-primary-400 transition-colors cursor-pointer"
            >
              {topic}
            </button>
          ))}
          <Link
            to={
              topicQuery.trim()
                ? `/smart-tutor?topic=${encodeURIComponent(topicQuery.trim())}`
                : '/smart-tutor'
            }
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-primary-400 hover:underline"
          >
            <Bot className="w-3.5 h-3.5" aria-hidden="true" />
            Ask in Smart Tutor
          </Link>
        </div>

        {searchResults.length > 0 && (
          <div className="mt-4 pt-4 border-t border-dark-700 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {searchResults.map((res, idx) => (
              <Link
                key={`${res.href}-${idx}`}
                to={res.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-dark-700 bg-dark-950/70 px-3.5 py-2.5 hover:border-primary-400/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-dark-100 truncate">{res.title}</p>
                  <p className="text-[11px] text-dark-400 truncate">{res.subtitle}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-primary-400 shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
