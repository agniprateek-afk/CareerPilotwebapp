import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  FolderGit2,
  GitBranch,
  Layers,
  Map,
  Play,
  Settings,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  PREDEFINED_CAREERS,
  getPredefinedCareerById,
  getStudentSkillsList,
} from '../../data/careerCatalog';
import {
  ROADMAPS_BY_CAREER_ID,
  getRoadmapDataByCareerId,
  resolveRoadmapCareerId,
} from '../../data/roadmaps/index.js';
import {
  computeStudentActivityMetrics,
  formatActivityTimestamp,
  getProjectsForCareer,
  getRoadmapSnapshot,
  getStudentActiveRoadmaps,
} from '../../utils/studentWorkspace';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { CircularProgress, Progress } from '../../components/ui/Progress';
import ThemeToggle from '../../components/ui/ThemeToggle';

const PROJECT_STATUS_META = {
  not_started: { label: 'Not Started', variant: 'outline' },
  in_progress: { label: 'In Progress', variant: 'primary' },
  completed: { label: 'Completed', variant: 'success' },
};

export const MyProgressView = () => {
  const { user } = useAuth();
  const activeRoadmaps = useMemo(() => getStudentActiveRoadmaps(user), [user]);
  const primarySnapshot = activeRoadmaps[0] || null;
  const activity = useMemo(() => computeStudentActivityMetrics(user), [user]);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">My Progress</h1>
          <p className="mt-1 text-sm text-dark-400">
            Real completion metrics, learning streak, and task history calculated from your roadmap activity.
          </p>
        </div>
        {primarySnapshot ? (
          <Link to={`/career-roadmap/${primarySnapshot.careerId}`}>
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Open Active Roadmap
            </Button>
          </Link>
        ) : (
          <Link to="/career-recommendations">
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Choose Career Path
            </Button>
          </Link>
        )}
      </div>

      {/* Real Activity Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <p className="text-xs text-dark-400">Tasks Completed</p>
          <p className="mt-1 text-2xl font-mono font-bold text-dark-50">
            {activity.totalTasksCompleted}
          </p>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-dark-400">Current Streak</p>
            <p className="mt-1 text-2xl font-mono font-bold text-primary-400">
              {activity.currentStreak} {activity.currentStreak === 1 ? 'day' : 'days'}
            </p>
          </div>
          <Flame className="w-5 h-5 text-primary-400" aria-hidden="true" />
        </Card>
        <Card className="p-4">
          <p className="text-xs text-dark-400">Longest Streak</p>
          <p className="mt-1 text-2xl font-mono font-bold text-dark-50">
            {activity.longestStreak} {activity.longestStreak === 1 ? 'day' : 'days'}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-dark-400">Projects Completed</p>
          <p className="mt-1 text-2xl font-mono font-bold text-dark-50">
            {activity.completedProjectsCount}
          </p>
        </Card>
      </div>

      {/* Active Roadmap Phase Breakdown or Empty State */}
      {primarySnapshot ? (
        <>
          <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <Badge variant="primary" size="sm">Active Track</Badge>
              <h2 className="text-xl font-display font-bold text-dark-50">
                {primarySnapshot.careerTitle}
              </h2>
              <p className="text-sm text-dark-400">
                {primarySnapshot.completedTasks} of {primarySnapshot.totalTasks} tasks completed ·{' '}
                {primarySnapshot.completedPhases} of {primarySnapshot.totalPhases} phases finished
              </p>
            </div>
            <CircularProgress
              value={primarySnapshot.overallPercent}
              size={84}
              strokeWidth={7}
              color={primarySnapshot.overallPercent === 100 ? 'success' : 'primary'}
            />
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            {primarySnapshot.phases.map((phase) => (
              <Card key={phase.id} className="p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-dark-50 truncate">{phase.title}</h3>
                  <span className="text-xs font-mono font-semibold text-primary-400 shrink-0">
                    {phase.percent}%
                  </span>
                </div>
                <Progress value={phase.percent} size="sm" color={phase.percent === 100 ? 'success' : 'primary'} />
                <div className="mt-2.5 flex items-center justify-between text-xs text-dark-400">
                  <span>{phase.done} / {phase.total} completed</span>
                  <span>{phase.estimatedDuration}</span>
                </div>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-dark-300">Start your roadmap to see your progress here.</p>
          <Link to="/career-recommendations" className="inline-block">
            <Button size="sm">Explore Career Roadmaps</Button>
          </Link>
        </Card>
      )}

      {/* Real Learning History */}
      <Card className="p-5">
        <h2 className="text-base font-display font-semibold text-dark-50 mb-4">
          Recent Learning History
        </h2>
        {activity.recentHistory.length === 0 ? (
          <p className="text-sm text-dark-400">
            Start your roadmap to see your completed topics and timestamps here.
          </p>
        ) : (
          <div className="divide-y divide-dark-700">
            {activity.recentHistory.map((item) => (
              <div key={`${item.careerId}-${item.itemId}`} className="py-3 flex items-center justify-between gap-4 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-dark-100 truncate">{item.title}</p>
                  <p className="text-xs text-dark-400 truncate">
                    {item.careerTitle}{item.phaseTitle ? ` · ${item.phaseTitle}` : ''}
                  </p>
                </div>
                <span className="text-xs font-mono text-dark-400 shrink-0">
                  {formatActivityTimestamp(item.completedAt)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* All 8 Career Tracks Overview */}
      <div>
        <h2 className="text-lg font-display font-semibold text-dark-50 mb-4">All Career Tracks</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PREDEFINED_CAREERS.map((career) => {
            const snap = getRoadmapSnapshot(
              career.id,
              user?.roadmapProgress,
              user?.roadmapTaskTimestamps
            );
            const pct = snap?.overallPercent || 0;
            return (
              <Link key={career.id} to={`/career-roadmap/${career.id}`} className="block">
                <Card className="p-4 card-hover h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs text-dark-400">{career.category}</span>
                      <span className="text-xs font-mono font-semibold text-primary-400">{pct}%</span>
                    </div>
                    <h3 className="text-sm font-semibold text-dark-50 mb-3">{career.title}</h3>
                  </div>
                  <Progress value={pct} size="sm" />
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ProjectsView = () => {
  const { user, updateProjectProgress } = useAuth();
  const activeUserCareerId = resolveRoadmapCareerId(user?.selectedCareerId) || '';
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [guestProjects, setGuestProjects] = useState({});

  const selectedCareer = selectedCourseId ? getPredefinedCareerById(selectedCourseId) : null;
  const projectProgressSource = user ? user.projectProgress : guestProjects;

  const projects = useMemo(
    () => (selectedCourseId ? getProjectsForCareer(selectedCourseId, projectProgressSource) : []),
    [selectedCourseId, projectProgressSource]
  );

  const handleUpdateProject = (projectId, updates) => {
    if (!selectedCourseId) return;
    if (user) {
      updateProjectProgress(selectedCourseId, projectId, updates);
      return;
    }
    setGuestProjects((prev) => ({
      ...prev,
      [selectedCourseId]: {
        ...(prev[selectedCourseId] || {}),
        [projectId]: {
          ...((prev[selectedCourseId] || {})[projectId] || {}),
          ...updates,
        },
      },
    }));
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          {selectedCourseId && (
            <button
              type="button"
              onClick={() => setSelectedCourseId('')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-400 hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              All Courses &amp; Domains
            </button>
          )}
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
            {selectedCareer ? `${selectedCareer.title} Projects` : 'Projects'}
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            {selectedCareer
              ? `Hands-on mini-projects and capstones in ${selectedCareer.category} (${selectedCareer.title}).`
              : 'First choose a course or domain below to explore and track projects in that field.'}
          </p>
        </div>

        {selectedCourseId && (
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setSelectedCourseId('')}
            >
              Change Course
            </Button>
            <Link to={`/career-roadmap/${selectedCourseId}`}>
              <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Open Roadmap
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Step 1: Choose Course / Domain */}
      {!selectedCourseId ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-dark-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary-400" aria-hidden="true" />
              Select a Course / Domain
            </h2>
            <span className="text-xs text-dark-400">{PREDEFINED_CAREERS.length} domains available</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PREDEFINED_CAREERS.map((course) => {
              const courseProjects = getProjectsForCareer(course.id, projectProgressSource);
              const completedInCourse = courseProjects.filter((p) => p.status === 'completed').length;
              const inProgressInCourse = courseProjects.filter((p) => p.status === 'in_progress').length;
              const isActivePath = activeUserCareerId === course.id;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`text-left rounded-2xl border p-5 transition-all card-hover flex flex-col justify-between cursor-pointer ${
                    isActivePath
                      ? 'bg-dark-900 border-primary-400/50'
                      : 'bg-dark-900 border-dark-700 hover:border-primary-400/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-dark-400">
                        {course.category}
                      </span>
                      {isActivePath && (
                        <Badge variant="primary" size="sm">Active Path</Badge>
                      )}
                    </div>

                    <h3 className="text-base font-display font-semibold text-dark-50">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-dark-400 line-clamp-2 leading-relaxed">
                      {course.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dark-700/80 flex items-center justify-between text-xs">
                    <span className="font-mono text-dark-300">
                      {courseProjects.length} {courseProjects.length === 1 ? 'project' : 'projects'}
                      {completedInCourse > 0
                        ? ` · ${completedInCourse} done`
                        : inProgressInCourse > 0
                          ? ` · ${inProgressInCourse} active`
                          : ''}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-primary-400">
                      Select <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Step 2: Projects inside the selected course/domain */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-dark-400">
              Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'} in{' '}
              <strong className="text-dark-100">{selectedCareer?.title}</strong>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PREDEFINED_CAREERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCourseId(c.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                    selectedCourseId === c.id
                      ? 'cp-btn-primary border-primary-400'
                      : 'bg-dark-900 border-dark-700 text-dark-400 hover:text-dark-100'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => {
              const statusMeta = PROJECT_STATUS_META[project.status] || PROJECT_STATUS_META.not_started;
              const nextActionLabel =
                project.status === 'not_started'
                  ? 'Start Project'
                  : project.status === 'in_progress'
                    ? 'Mark Completed'
                    : 'Reopen Project';
              const nextActionStatus =
                project.status === 'not_started'
                  ? 'in_progress'
                  : project.status === 'in_progress'
                    ? 'completed'
                    : 'in_progress';

              return (
                <Card key={project.id} className="p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-dark-400">
                        Phase {project.phaseOrder} · {project.difficulty}
                      </span>
                      <Badge variant={statusMeta.variant} size="sm">
                        {statusMeta.label}
                      </Badge>
                    </div>

                    <div>
                      <h2 className="text-base font-semibold text-dark-50 flex items-center gap-2">
                        <FolderGit2 className="w-4 h-4 text-primary-400 shrink-0" aria-hidden="true" />
                        {project.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-dark-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-dark-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                        {project.estimatedDuration}
                      </span>
                      <span>·</span>
                      <span className="capitalize">{project.level} project</span>
                    </div>

                    {project.requiredSkills.length > 0 && (
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-dark-500 mb-1.5">
                          Required skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.requiredSkills.map((skill) => (
                            <Badge key={skill} variant="default" size="sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Status Control + GitHub Repository Link */}
                  <div className="pt-4 border-t border-dark-700 space-y-3">
                    <div>
                      <label className="block text-[11px] font-medium text-dark-400 mb-1">
                        GitHub repository URL
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <GitBranch className="w-3.5 h-3.5 text-dark-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="url"
                            value={project.repoUrl}
                            onChange={(e) => handleUpdateProject(project.id, { repoUrl: e.target.value })}
                            placeholder="https://github.com/username/project-repo"
                            aria-label={`GitHub repository URL for ${project.title}`}
                            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-dark-950 border border-dark-700 text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-400/60"
                          />
                        </div>
                        {project.repoUrl && /^https?:\/\//i.test(project.repoUrl) && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg border border-dark-700 bg-dark-950 text-primary-400 hover:border-primary-400/50"
                            title="Open repository"
                            aria-label={`Open ${project.title} GitHub repository`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <select
                        aria-label={`Status for ${project.title}`}
                        value={project.status}
                        onChange={(e) => handleUpdateProject(project.id, { status: e.target.value })}
                        className="px-2.5 py-1.5 text-xs rounded-lg bg-dark-950 border border-dark-700 text-dark-200 focus:outline-none focus:border-primary-400/60 cursor-pointer"
                      >
                        <option value="not_started">Not Started</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>

                      <Button
                        type="button"
                        size="sm"
                        variant={project.status === 'completed' ? 'secondary' : 'primary'}
                        leftIcon={
                          project.status === 'not_started' ? (
                            <Play className="w-3.5 h-3.5" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )
                        }
                        onClick={() => handleUpdateProject(project.id, { status: nextActionStatus })}
                      >
                        {nextActionLabel}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const ResourcesView = () => {
  const { user } = useAuth();
  const defaultId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const [selectedCareerId, setSelectedCareerId] = useState(defaultId);

  const roadmap = getRoadmapDataByCareerId(selectedCareerId);

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
            Learning Resources
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Curated official documentation, tutorials, and guides organized by roadmap phase.
          </p>
        </div>
        <Link to={`/career-roadmap/${selectedCareerId}`}>
          <Button variant="secondary" size="sm" leftIcon={<Map className="w-4 h-4" />}>
            View Roadmap
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {PREDEFINED_CAREERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCareerId(c.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              selectedCareerId === c.id
                ? 'cp-btn-primary border-primary-400'
                : 'bg-dark-900 border-dark-700 text-dark-300 hover:border-primary-400/40 hover:text-dark-50'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {(roadmap?.phases || []).map((phase) => (
          <Card key={phase.id} className="p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-dark-50">{phase.title}</h2>
              <Badge variant="outline" size="sm">{phase.estimatedDuration}</Badge>
            </div>
            <div className="space-y-2">
              {(phase.resources || []).map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg border border-dark-700 bg-dark-950/70 px-3.5 py-2.5 text-sm text-dark-100 hover:border-primary-400/40 hover:text-primary-400 transition-colors"
                >
                  <span className="flex items-center gap-2 truncate">
                    <BookOpen className="w-4 h-4 text-primary-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">{resource.title}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-dark-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const ProfileSettingsView = () => {
  const { user } = useAuth();
  const academic = user?.onboardingData?.academic || {};
  const interests = user?.onboardingData?.interests?.selectedInterests || [];
  const skills = getStudentSkillsList(user?.onboardingData);

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
            Profile &amp; Settings
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Manage your student profile, onboarding details, and appearance.
          </p>
        </div>
        <Link to="/onboarding?edit=1">
          <Button size="sm" leftIcon={<Settings className="w-4 h-4" />}>
            Edit Onboarding Profile
          </Button>
        </Link>
      </div>

      <Card className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-dark-700">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-400/12 border border-primary-400/25 text-primary-400">
              <User className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-dark-50">
                {academic.fullName || user?.name || 'Student'}
              </h2>
              <p className="text-xs text-dark-400">{user?.email || 'Not signed in'}</p>
            </div>
          </div>
          <Badge variant={user ? 'success' : 'outline'} size="sm">
            {user ? 'Active Session' : 'Guest Preview'}
          </Badge>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-xs text-dark-400">Degree &amp; Branch</dt>
            <dd className="mt-1 font-medium text-dark-100">
              {academic.degree || 'Not specified'}{academic.branch ? ` · ${academic.branch}` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-dark-400">College / University</dt>
            <dd className="mt-1 font-medium text-dark-100">
              {academic.college || user?.university || 'Not specified'}
            </dd>
          </div>
        </dl>

        {skills.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2">
              Selected Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <Badge key={skill} variant="default" size="sm">{skill}</Badge>
              ))}
            </div>
          </div>
        )}

        {interests.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2">
              Career Interests
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {interests.map((item) => (
                <Badge key={item} variant="primary" size="sm">{item}</Badge>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card className="p-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-dark-50 flex items-center gap-2">
            <Award className="w-4 h-4 text-primary-400" aria-hidden="true" />
            Interface Appearance
          </h2>
          <p className="text-xs text-dark-400 mt-1">
            Switch between Obsidian Dark mode and Light mode.
          </p>
        </div>
        <ThemeToggle />
      </Card>
    </div>
  );
};
