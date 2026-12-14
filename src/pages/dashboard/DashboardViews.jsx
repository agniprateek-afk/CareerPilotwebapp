import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Map,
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
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { CircularProgress, Progress } from '../../components/ui/Progress';
import ThemeToggle from '../../components/ui/ThemeToggle';

const computeRoadmapMetrics = (roadmap, completedIds = []) => {
  const completedSet = new Set(completedIds);
  const phases = [...(roadmap?.phases || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  let totalItems = 0;
  let completedItems = 0;

  const phaseBreakdown = phases.map((phase) => {
    const ids = [
      ...(phase.topics || []).map((t) => (typeof t === 'string' ? t : t.id)),
      ...(phase.tasks || []).map((t) => (typeof t === 'string' ? t : t.id)),
    ];
    const done = ids.filter((id) => completedSet.has(id)).length;
    totalItems += ids.length;
    completedItems += done;
    return {
      ...phase,
      done,
      total: ids.length,
      percent: ids.length > 0 ? Math.round((done / ids.length) * 100) : 0,
    };
  });

  const overallPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const completedPhases = phaseBreakdown.filter((p) => p.total > 0 && p.done === p.total).length;
  return { totalItems, completedItems, overallPercent, completedPhases, phaseBreakdown };
};

export const MyProgressView = () => {
  const { user } = useAuth();
  const activeId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const activeRoadmap = getRoadmapDataByCareerId(activeId);
  const activeCareer = getPredefinedCareerById(activeId);
  const metrics = computeRoadmapMetrics(activeRoadmap, user?.roadmapProgress?.[activeId]);

  return (
    <div className="p-6 lg:p-8 xl:px-10 w-full space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">My Progress</h1>
          <p className="mt-1 text-sm text-dark-400">
            Live completion metrics across your selected roadmap and all 8 career tracks.
          </p>
        </div>
        <Link to={`/career-roadmap/${activeId}`}>
          <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Open Active Roadmap
          </Button>
        </Link>
      </div>

      {/* Active Career Progress Summary */}
      {activeRoadmap && (
        <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="primary" size="sm">Active Track</Badge>
            <h2 className="text-xl font-display font-bold text-dark-50">
              {activeCareer?.title || activeRoadmap.title}
            </h2>
            <p className="text-sm text-dark-400">
              {metrics.completedItems} of {metrics.totalItems} topics &amp; assignments completed ·{' '}
              {metrics.completedPhases} of {metrics.phaseBreakdown.length} phases finished
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <CircularProgress
              value={metrics.overallPercent}
              size={84}
              strokeWidth={7}
              color={metrics.overallPercent === 100 ? 'success' : 'primary'}
            />
          </div>
        </Card>
      )}

      {/* Phase Breakdown */}
      <div className="grid gap-4 md:grid-cols-2">
        {metrics.phaseBreakdown.map((phase) => (
          <Card key={phase.id} className="p-5 card-hover">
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

      {/* All 8 Tracks Overview */}
      <div>
        <h2 className="text-lg font-display font-semibold text-dark-50 mb-4">All Career Tracks</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PREDEFINED_CAREERS.map((career) => {
            const rm = ROADMAPS_BY_CAREER_ID[career.id];
            const m = computeRoadmapMetrics(rm, user?.roadmapProgress?.[career.id]);
            return (
              <Link key={career.id} to={`/career-roadmap/${career.id}`} className="block">
                <Card className="p-4 card-hover h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs text-dark-400">{career.category}</span>
                      <span className="text-xs font-mono font-semibold text-primary-400">{m.overallPercent}%</span>
                    </div>
                    <h3 className="text-sm font-semibold text-dark-50 mb-3">{career.title}</h3>
                  </div>
                  <Progress value={m.overallPercent} size="sm" />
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
  const { user } = useAuth();
  const defaultId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const [selectedCareerId, setSelectedCareerId] = useState(defaultId);

  const roadmap = getRoadmapDataByCareerId(selectedCareerId);
  const career = getPredefinedCareerById(selectedCareerId);
  const projects = (roadmap?.phases || []).flatMap((phase) =>
    (phase.projects || []).map((project) => ({
      ...project,
      phaseTitle: phase.title,
      phaseOrder: phase.order,
    }))
  );

  return (
    <div className="p-6 lg:p-8 xl:px-10 w-full space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">Projects</h1>
          <p className="mt-1 text-sm text-dark-400">
            Hands-on mini-projects and major portfolio capstones from each roadmap phase.
          </p>
        </div>
        <Link to={`/career-roadmap/${selectedCareerId}`}>
          <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Open {career?.title} Roadmap
          </Button>
        </Link>
      </div>

      {/* Career Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {PREDEFINED_CAREERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCareerId(c.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              selectedCareerId === c.id
                ? 'cp-btn-primary border-primary-500 font-semibold'
                : 'bg-dark-900 border-dark-700 text-dark-300 hover:border-primary-500/40 hover:text-dark-50'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id} className="p-5 card-hover flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono text-dark-400">Phase {project.phaseOrder}</span>
                <Badge variant={project.level === 'major' ? 'primary' : 'outline'} size="sm" className="capitalize">
                  {project.level} project
                </Badge>
              </div>
              <h2 className="text-base font-semibold text-dark-50 flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-primary-400 shrink-0" aria-hidden="true" />
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-dark-400 leading-relaxed">{project.description}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-dark-700 flex items-center justify-between text-xs">
              <span className="text-dark-500 truncate pr-2">{project.phaseTitle}</span>
              <Link to={`/career-roadmap/${selectedCareerId}`} className="text-primary-400 hover:underline shrink-0">
                Track in roadmap →
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const ResourcesView = () => {
  const { user } = useAuth();
  const defaultId = resolveRoadmapCareerId(user?.selectedCareerId) || 'machine-learning-engineer';
  const [selectedCareerId, setSelectedCareerId] = useState(defaultId);

  const roadmap = getRoadmapDataByCareerId(selectedCareerId);

  return (
    <div className="p-6 lg:p-8 xl:px-10 w-full space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              selectedCareerId === c.id
                ? 'cp-btn-primary border-primary-500 font-semibold'
                : 'bg-dark-900 border-dark-700 text-dark-300 hover:border-primary-500/40 hover:text-dark-50'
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
                  className="flex items-center justify-between gap-3 rounded-xl border border-dark-700 bg-dark-950/70 px-3.5 py-2.5 text-sm text-dark-100 hover:border-primary-500/40 hover:text-primary-400 transition-colors"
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
    <div className="p-6 lg:p-8 xl:px-10 w-full space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
            Profile &amp; Settings
          </h1>
          <p className="mt-1 text-sm text-dark-400">
            Manage your student profile, onboarding preferences, and appearance.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link to="/onboarding?edit=1">
            <Button size="sm" leftIcon={<Settings className="w-4 h-4" />}>
              Edit Onboarding Profile
            </Button>
          </Link>
        </div>
      </div>

      <Card className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-dark-700">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/12 border border-primary-500/25 text-primary-400">
              <User className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-dark-50">
                {academic.fullName || user?.name || 'Student'}
              </h2>
              <p className="text-xs text-dark-400">{user?.email || 'student@university.edu'}</p>
            </div>
          </div>
          <Badge variant="success" size="sm">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Active Session
          </Badge>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-xs text-dark-400">Degree &amp; Branch</dt>
            <dd className="mt-1 font-medium text-dark-100">
              {academic.degree || 'B.Tech / B.E.'} · {academic.branch || 'Computer Science'}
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
