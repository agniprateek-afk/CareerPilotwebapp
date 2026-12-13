import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  ExternalLink,
  Layers,
  Map,
  Rocket,
  Target,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedRoadmapByCareerId } from '../../data/predefinedRoadmaps';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

const TaskRow = ({ task, completed, onToggle }) => {
  const isDone = completed.has(task.id);
  return (
    <button
      type="button"
      onClick={() => onToggle(task.id)}
      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-dark-700 bg-dark-900/50 hover:bg-dark-800 transition-colors group"
      aria-pressed={isDone}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {isDone ? (
          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
        ) : (
          <div className="w-5 h-5 rounded-full border-2 border-dark-600 flex-shrink-0 group-hover:border-primary-500/50 transition-colors" />
        )}
        <div className="flex-1 min-w-0">
          <p className={`text-sm truncate ${isDone ? 'line-through text-dark-500' : 'text-dark-300'}`}>
            {task.title}
          </p>
        </div>
        <Badge variant={isDone ? 'success' : 'outline'} size="sm" className="shrink-0">
          {task.type}
        </Badge>
      </div>
    </button>
  );
};

const PhaseCard = ({ phase, completedTaskIds, onToggleTask, isExpanded, onTogglePhase }) => {
  const phaseTasks = phase.tasks || [];
  const completedInPhase = phaseTasks.filter((t) => completedTaskIds.has(t.id)).length;
  const totalInPhase = phaseTasks.length;
  const phaseProgress = totalInPhase > 0 ? (completedInPhase / totalInPhase) * 100 : 0;
  const isPhaseComplete = totalInPhase > 0 && completedInPhase === totalInPhase;

  return (
    <Card className="overflow-hidden transition-all duration-300">
      <button
        type="button"
        onClick={onTogglePhase}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-dark-800/50 transition-colors"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-4 flex-1">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold text-dark-50 ${
            isPhaseComplete ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
          }`}>
            {phase.order}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold truncate ${isPhaseComplete ? 'text-emerald-400' : 'text-dark-50'}`}>
              {phase.title}
              {isPhaseComplete && <span className="ml-2 text-xs text-emerald-400">Completed</span>}
            </h3>
            <p className="text-xs text-dark-500">{phase.description}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Progress value={phaseProgress} size="sm" className="w-32" showLabel />
            <span className="text-xs font-mono text-dark-500">{phase.estimatedDuration}</span>
          </div>
        </div>
        {isExpanded ? <ChevronUp className="w-5 h-5 text-dark-400" /> : <ChevronDown className="w-5 h-5 text-dark-400" />}
      </button>

      {isExpanded && (
        <div className="px-6 pb-6 animate-slide-down">
          {/* Topics */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" /> Topics to study
            </h4>
            <div className="flex flex-wrap gap-2">
              {phase.topics.map((topic) => (
                <Badge key={topic.id} variant="default" size="sm">
                  {topic.title}
                </Badge>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" /> Technologies &amp; tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {phase.technologies.map((tech) => (
                <Badge key={tech} variant="outline" size="sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 flex items-center gap-2">
                <Rocket className="w-3.5 h-3.5" /> Tasks &amp; assignments
              </h4>
              <span className="text-xs font-mono text-dark-500">
                {completedInPhase} / {totalInPhase}
              </span>
            </div>
            <div className="space-y-2">
              {phaseTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  completed={completedTaskIds}
                  onToggle={onToggleTask}
                />
              ))}
            </div>
          </div>

          {/* Projects */}
          {phase.projects && phase.projects.length > 0 && (
            <div className="mb-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3 flex items-center gap-2">
                <Award className="w-3.5 h-3.5" /> Projects
              </h4>
              <div className="space-y-2.5">
                {phase.projects.map((project) => (
                  <div
                    key={project.id}
                    className={`p-3 rounded-lg border ${isPhaseComplete ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-dark-800/50 border-dark-700'}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-medium text-sm ${isPhaseComplete ? 'text-emerald-400' : 'text-dark-50'}`}>
                            {project.title}
                          </h3>
                          <Badge
                            variant={project.level === 'major' ? 'primary' : 'outline'}
                            size="sm"
                          >
                            {project.level === 'major' ? 'Major' : 'Mini'}
                          </Badge>
                        </div>
                        <p className="text-xs text-dark-400 leading-relaxed">{project.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Milestone */}
          <div className="mb-5 rounded-xl border border-primary-500/25 bg-primary-500/8 p-4">
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-primary-300 mb-1 flex items-center gap-1.5">
                  Phase milestone
                </p>
                <p className="text-xs text-dark-300 leading-relaxed">{phase.milestone}</p>
              </div>
            </div>
          </div>

          {/* Resources */}
          {phase.resources && phase.resources.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3 flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5" /> Learning resources
              </h4>
              <div className="space-y-2">
                {phase.resources.map((resource) => (
                  <div
                    key={resource.title}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-dark-800/50 border border-dark-700"
                  >
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary-400 hover:underline truncate max-w-[200px]"
                    >
                      {resource.title}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

const RoadmapView = () => {
  const { careerId } = useParams();
  const { user, toggleRoadmapTask } = useAuth();

  const roadmap = getPredefinedRoadmapByCareerId(careerId);
  const career = getPredefinedCareerById(careerId);

  // Hooks run unconditionally (before any early return). Derived values are null-safe.
  const completedTaskIds = new Set(user?.roadmapProgress?.[careerId] || []);
  const orderedPhases = roadmap
    ? [...roadmap.phases].sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];
  const totalTasks = orderedPhases.reduce((sum, p) => sum + (p.tasks?.length || 0), 0);
  const completedTasks = orderedPhases.reduce(
    (sum, p) => sum + (p.tasks?.filter((t) => completedTaskIds.has(t.id)).length || 0),
    0
  );
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const completedPhases = orderedPhases.filter(
    (p) => p.tasks?.length > 0 && p.tasks.every((t) => completedTaskIds.has(t.id))
  ).length;

  const [expandedPhaseIds, setExpandedPhaseIds] = useState(() => {
    const set = new Set();
    if (orderedPhases.length > 0) set.add(orderedPhases[0].id);
    return set;
  });

  const isExpanded = (id) => expandedPhaseIds.has(id);

  const togglePhase = (id) => {
    setExpandedPhaseIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleTask = (taskId) => {
    toggleRoadmapTask(careerId, taskId);
  };

  if (!roadmap) {
    return (
      <div className="p-6 lg:p-8 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center">
        <Target className="w-16 h-16 text-dark-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-dark-50">Roadmap not found</h2>
        <p className="mt-2 text-dark-400">No predefined roadmap exists for this career yet.</p>
        <Link to="/career-recommendations">
          <Button className="mt-4" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Recommendations
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.16),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Link
            to={`/explore-career/${careerId}`}
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {career?.title || 'Career'}
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25">
                <Map className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <div>
                <Badge variant="primary" size="sm" className="mb-2" dot>
                  {career?.category || 'Career'}
                </Badge>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                  {roadmap.title}
                </h1>
                <p className="mt-1 text-sm text-dark-400">{roadmap.summary}</p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-4xl font-bold gradient-text">{Math.round(overallProgress)}%</div>
              <div className="text-xs text-dark-400">Roadmap complete</div>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatBox
              label="Phases"
              value={orderedPhases.length}
              subLabel={`${completedPhases} completed`}
              color="primary"
            />
            <StatBox
              label="Tasks"
              value={completedTasks}
              subLabel={`of ${totalTasks}`}
              color="success"
            />
            <StatBox
              label="Projects"
              value={roadmap.phases.reduce((s, p) => s + (p.projects?.length || 0), 0)}
              color="blue"
            />
            <StatBox label="Est. duration" value={roadmap.estimatedDuration} color="amber" />
          </div>

          {/* Overall progress bar */}
          <div className="mt-6 rounded-xl border border-dark-700 bg-dark-900/60 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-dark-300">Overall progress</span>
              <span className="text-sm font-mono font-bold text-dark-50">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} size="lg" showLabel color="primary" />
          </div>
        </div>

        {/* Phases */}
        <div className="space-y-5">
          {orderedPhases.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              completedTaskIds={completedTaskIds}
              onToggleTask={handleToggleTask}
              isExpanded={isExpanded(phase.id)}
              onTogglePhase={() => togglePhase(phase.id)}
            />
          ))}
        </div>

        {/* Completion CTA */}
        {overallProgress === 100 && totalTasks > 0 && (
          <div className="mt-10 animate-fade-in">
            <Card className="gradient-border p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-500/30 mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-400" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-dark-50 mb-2">Roadmap complete 🎉</h2>
              <p className="text-dark-400 mb-6">
                You&apos;ve marked every task complete. Keep building projects and updating your portfolio.
              </p>
              <Link to="/dashboard">
                <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Return to Dashboard
                </Button>
              </Link>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default RoadmapView;

const StatBox = ({ label, value, subLabel, color = 'primary' }) => {
  const colors = {
    primary: 'text-primary-400 border-primary-500/30 bg-primary-500/10',
    success: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    blue: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    amber: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  };
  return (
    <div className={`rounded-xl p-4 border ${colors[color]}`}>
      <p className="text-xs font-semibold text-dark-400 uppercase tracking-wider">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-2xl font-bold font-mono text-dark-50">{value}</span>
        {subLabel && <span className="text-xs text-dark-500">{subLabel}</span>}
      </div>
    </div>
  );
};
