import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FolderGit2,
  ListChecks,
  Map,
  Wrench,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import { getPredefinedRoadmapByCareerId } from '../../data/predefinedRoadmaps';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

const CareerRoadmap = () => {
  const { careerId } = useParams();
  const { user, toggleRoadmapTask, setRoadmapTasks } = useAuth();

  const roadmap = getPredefinedRoadmapByCareerId(careerId);
  const career = getPredefinedCareerById(careerId);

  // Guest fallback state if previewed before signing in; signed-in users persist in AuthContext (careerpilot_user)
  const [guestCompleted, setGuestCompleted] = useState([]);
  const [expandedPhaseIds, setExpandedPhaseIds] = useState(() =>
    roadmap?.phases?.[0]?.id ? [roadmap.phases[0].id] : []
  );

  const completedTaskIds = useMemo(() => {
    if (user) {
      return user.roadmapProgress?.[careerId] || [];
    }
    return guestCompleted;
  }, [user, careerId, guestCompleted]);

  if (!roadmap || !career) {
    return (
      <section className="py-16 px-4 text-center min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Card className="max-w-md w-full p-8">
          <Map className="w-12 h-12 text-primary-400 mx-auto mb-4" aria-hidden="true" />
          <h1 className="text-xl font-display font-bold text-dark-50">Roadmap not found</h1>
          <p className="mt-2 text-sm text-dark-400">
            Select a career from recommendations to view its predefined roadmap.
          </p>
          <Link to="/career-recommendations" className="inline-block mt-5">
            <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Career Recommendations
            </Button>
          </Link>
        </Card>
      </section>
    );
  }

  const allTaskIds = roadmap.phases.flatMap((phase) => phase.tasks.map((task) => task.id));
  const completedCount = allTaskIds.filter((id) => completedTaskIds.includes(id)).length;
  const totalTasks = allTaskIds.length;
  const overallProgress = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  const allCompleted = totalTasks > 0 && completedCount === totalTasks;

  const handleToggleTask = (taskId) => {
    if (user) {
      toggleRoadmapTask(careerId, taskId);
      return;
    }
    setGuestCompleted((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const handleSetMultipleTasks = (taskIds, shouldComplete) => {
    if (user) {
      setRoadmapTasks(careerId, taskIds, shouldComplete);
      return;
    }
    setGuestCompleted((prev) => {
      const next = new Set(prev);
      taskIds.forEach((id) => {
        if (shouldComplete) next.add(id);
        else next.delete(id);
      });
      return Array.from(next);
    });
  };

  const togglePhaseExpanded = (phaseId) => {
    setExpandedPhaseIds((prev) =>
      prev.includes(phaseId) ? prev.filter((id) => id !== phaseId) : [...prev, phaseId]
    );
  };

  const allExpanded = expandedPhaseIds.length === roadmap.phases.length;

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedPhaseIds([]);
    } else {
      setExpandedPhaseIds(roadmap.phases.map((p) => p.id));
    }
  };

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.16),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/explore-career/${career.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {career.title} Overview
          </Link>

          <Link to="/dashboard">
            <Button variant="ghost" size="sm">
              Go to Dashboard
            </Button>
          </Link>
        </div>

        {/* Overall Roadmap Header & Progress */}
        <Card variant="elevated" className="gradient-border p-6 sm:p-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25">
                <Map className="w-7 h-7 text-white" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="primary" size="sm">{career.category}</Badge>
                  <Badge variant="outline" size="sm">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {roadmap.estimatedDuration}
                  </Badge>
                  <Badge variant="outline" size="sm">{roadmap.phases.length} Phases</Badge>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                  {roadmap.title}
                </h1>
                <p className="mt-2 text-sm text-dark-300 max-w-2xl leading-relaxed">
                  {roadmap.summary}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
              <div className="text-3xl font-mono font-bold gradient-text">
                {overallProgress}%
              </div>
              <span className="text-xs text-dark-400">
                {completedCount} of {totalTasks} tasks completed
              </span>
              <Button
                type="button"
                variant={allCompleted ? 'secondary' : 'primary'}
                size="sm"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={() => handleSetMultipleTasks(allTaskIds, !allCompleted)}
              >
                {allCompleted ? 'Reset Roadmap Progress' : 'Mark Roadmap Completed'}
              </Button>
            </div>
          </div>

          <div className="mt-6">
            <Progress
              value={overallProgress}
              size="lg"
              color={allCompleted ? 'success' : 'primary'}
              showLabel
              label="Overall Roadmap Progress"
            />
          </div>
        </Card>

        {/* Controls Bar */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-display font-semibold text-dark-50">
            Learning Phases &amp; Checklist
          </h2>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={toggleExpandAll}
          >
            {allExpanded ? 'Collapse All Phases' : 'Expand All Phases'}
          </Button>
        </div>

        {/* Expandable Phases */}
        <div className="space-y-4">
          {roadmap.phases.map((phase) => {
            const isExpanded = expandedPhaseIds.includes(phase.id);
            const phaseTaskIds = phase.tasks.map((t) => t.id);
            const phaseDoneCount = phaseTaskIds.filter((id) => completedTaskIds.includes(id)).length;
            const phaseTotal = phaseTaskIds.length;
            const phasePercent = phaseTotal > 0 ? Math.round((phaseDoneCount / phaseTotal) * 100) : 0;
            const phaseComplete = phaseTotal > 0 && phaseDoneCount === phaseTotal;

            const statusBadge = phaseComplete
              ? { variant: 'success', label: 'Completed' }
              : phaseDoneCount > 0
                ? { variant: 'primary', label: 'In Progress' }
                : { variant: 'outline', label: 'Not Started' };

            return (
              <Card key={phase.id} className="overflow-hidden p-0">
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => togglePhaseExpanded(phase.id)}
                  aria-expanded={isExpanded}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-left hover:bg-dark-800/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold border ${
                        phaseComplete
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                          : 'bg-primary-500/15 border-primary-500/30 text-primary-300'
                      }`}
                    >
                      {phaseComplete ? <Check className="w-5 h-5" /> : `0${phase.order}`}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-dark-50">
                          {phase.title}
                        </h3>
                        <Badge variant={statusBadge.variant} size="sm">
                          {statusBadge.label}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-dark-400">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-13 sm:pl-0">
                    <div className="text-left sm:text-right">
                      <span className="text-xs font-mono font-semibold text-dark-200 block">
                        {phaseDoneCount}/{phaseTotal} tasks · {phasePercent}%
                      </span>
                      <span className="text-[11px] text-dark-400">{phase.estimatedDuration}</span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-dark-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-dark-400" aria-hidden="true" />
                    )}
                  </div>
                </button>

                {/* Expanded Phase Details */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-dark-700/80 space-y-6 animate-slide-down">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                      <Progress
                        value={phasePercent}
                        size="sm"
                        color={phaseComplete ? 'success' : 'primary'}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant={phaseComplete ? 'secondary' : 'outline'}
                        size="sm"
                        leftIcon={<CheckCircle2 className="w-4 h-4" />}
                        onClick={() => handleSetMultipleTasks(phaseTaskIds, !phaseComplete)}
                      >
                        {phaseComplete ? 'Mark Phase Incomplete' : 'Mark Phase as Completed'}
                      </Button>
                    </div>

                    {/* Topics & Technologies */}
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-primary-400" aria-hidden="true" />
                          Topics to study
                        </h4>
                        <ul className="space-y-2">
                          {phase.topics.map((topic) => (
                            <li
                              key={topic.id}
                              className="flex items-center gap-2.5 rounded-xl bg-dark-950/60 border border-dark-700/80 px-3.5 py-2 text-sm text-dark-200"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-primary-400 shrink-0" />
                              <span>{topic.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                          <Wrench className="w-4 h-4 text-primary-400" aria-hidden="true" />
                          Recommended technologies &amp; tools
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {phase.technologies.map((tech) => (
                            <Badge key={tech} variant="default" size="md">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2 flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-primary-400" aria-hidden="true" />
                          Phase milestone
                        </h4>
                        <div className="rounded-xl border border-primary-500/25 bg-primary-500/8 p-3.5 text-xs sm:text-sm text-dark-200 leading-relaxed">
                          {phase.milestone}
                        </div>
                      </div>
                    </div>

                    {/* Interactive Assignments & Completion Checklist */}
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                        <ListChecks className="w-4 h-4 text-primary-400" aria-hidden="true" />
                        Practical assignments &amp; completion checklist
                      </h4>
                      <div className="space-y-2">
                        {phase.tasks.map((task) => {
                          const checked = completedTaskIds.includes(task.id);
                          return (
                            <label
                              key={task.id}
                              className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                                checked
                                  ? 'border-emerald-500/35 bg-emerald-500/8'
                                  : 'border-dark-700 bg-dark-950/60 hover:border-primary-500/40'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => handleToggleTask(task.id)}
                                  className="mt-0.5 h-4 w-4 rounded border-dark-600 bg-dark-900 accent-primary-600 cursor-pointer shrink-0"
                                />
                                <span
                                  className={`text-sm ${
                                    checked ? 'line-through text-dark-400' : 'text-dark-100'
                                  }`}
                                >
                                  {task.title}
                                </span>
                              </div>
                              <Badge
                                variant={task.type === 'assignment' ? 'primary' : 'outline'}
                                size="sm"
                                className="shrink-0 capitalize"
                              >
                                {task.type}
                              </Badge>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Projects & Resources */}
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                          <FolderGit2 className="w-4 h-4 text-primary-400" aria-hidden="true" />
                          Mini-projects &amp; major projects
                        </h4>
                        <div className="space-y-2.5">
                          {phase.projects.map((project) => (
                            <div
                              key={project.id}
                              className="rounded-xl border border-dark-700 bg-dark-950/60 p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <h5 className="text-sm font-semibold text-dark-50">{project.title}</h5>
                                <Badge
                                  variant={project.level === 'major' ? 'warning' : 'info'}
                                  size="sm"
                                  className="shrink-0 capitalize"
                                >
                                  {project.level} project
                                </Badge>
                              </div>
                              <p className="text-xs text-dark-400 leading-relaxed">
                                {project.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                          <ExternalLink className="w-4 h-4 text-primary-400" aria-hidden="true" />
                          Learning resources
                        </h4>
                        <div className="space-y-2">
                          {phase.resources.map((resource) => (
                            <a
                              key={resource.url}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-3 rounded-xl border border-dark-700 bg-dark-950/60 px-4 py-3 text-sm text-primary-400 hover:text-primary-300 hover:border-primary-500/40 transition-colors"
                            >
                              <span className="truncate font-medium">{resource.title}</span>
                              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CareerRoadmap;
