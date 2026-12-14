import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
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
import { getInternshipPlatformsForCareer } from '../../data/internshipPlatforms';
import Button from '../ui/Button';
import { Card } from '../ui/Card';
import Badge from '../ui/Badge';
import { Progress } from '../ui/Progress';
import RoadmapFlowchart from './RoadmapFlowchart';

const normalizeCheckableItem = (item, fallbackId) => {
  if (typeof item === 'string') {
    return { id: fallbackId, title: item };
  }
  return {
    id: item?.id || fallbackId,
    title: item?.title || 'Untitled item',
    type: item?.type,
  };
};

const getPhaseCheckableIds = (phase) => {
  const topics = (phase.topics || []).map((topic, idx) =>
    normalizeCheckableItem(topic, `${phase.id}-topic-${idx}`).id
  );
  const tasks = (phase.tasks || []).map((task, idx) =>
    normalizeCheckableItem(task, `${phase.id}-task-${idx}`).id
  );
  return [...topics, ...tasks];
};

const RoadmapInner = ({
  roadmap,
  career,
  completedSet,
  onToggleItem,
  onSetMultipleItems,
  backLink,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const focusPhaseId = searchParams.get('phase');
  const focusItemId = searchParams.get('item');

  const orderedPhases = useMemo(
    () => [...roadmap.phases].sort((a, b) => (a.order || 0) - (b.order || 0)),
    [roadmap.phases]
  );

  const [expandedPhaseIds, setExpandedPhaseIds] = useState(() => {
    if (focusPhaseId && orderedPhases.some((p) => p.id === focusPhaseId)) {
      return [focusPhaseId];
    }
    return orderedPhases[0]?.id ? [orderedPhases[0].id] : [];
  });
  const [viewMode, setViewMode] = useState('all');

  useEffect(() => {
    if (!focusPhaseId && !focusItemId) return;
    const targetId = focusItemId ? `item-${focusItemId}` : `phase-${focusPhaseId}`;
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId) || document.getElementById(`phase-${focusPhaseId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [focusPhaseId, focusItemId]);

  const phaseStatusById = useMemo(() => {
    const map = {};
    orderedPhases.forEach((phase) => {
      const ids = getPhaseCheckableIds(phase);
      const done = ids.filter((id) => completedSet.has(id)).length;
      const total = ids.length;
      const percent = total > 0 ? Math.round((done / total) * 100) : 0;
      map[phase.id] = {
        done,
        total,
        percent,
        completed: total > 0 && done === total,
        inProgress: done > 0 && done < total,
      };
    });
    return map;
  }, [orderedPhases, completedSet]);

  const flowchartNodes = useMemo(() => {
    if (Array.isArray(roadmap.flowchart) && roadmap.flowchart.length > 0) {
      return roadmap.flowchart;
    }
    return orderedPhases.map((phase) => ({
      id: `flow-${phase.id}`,
      title: phase.title,
      phaseId: phase.id,
      subtitle: phase.description,
    }));
  }, [roadmap.flowchart, orderedPhases]);

  const handleSelectPhaseFromFlowchart = (phaseId) => {
    if (viewMode === 'flowchart') {
      setViewMode('all');
    }
    setExpandedPhaseIds((prev) => (prev.includes(phaseId) ? prev : [...prev, phaseId]));
    setTimeout(() => {
      const el = document.getElementById(`phase-${phaseId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const allCheckableIds = useMemo(
    () => orderedPhases.flatMap((phase) => getPhaseCheckableIds(phase)),
    [orderedPhases]
  );

  const completedCount = allCheckableIds.filter((id) => completedSet.has(id)).length;
  const totalItems = allCheckableIds.length;
  const overallProgress = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;
  const allCompleted = totalItems > 0 && completedCount === totalItems;

  const togglePhaseExpanded = (phaseId) => {
    setExpandedPhaseIds((prev) =>
      prev.includes(phaseId) ? prev.filter((id) => id !== phaseId) : [...prev, phaseId]
    );
  };

  const allExpanded = expandedPhaseIds.length === orderedPhases.length;

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedPhaseIds([]);
    } else {
      setExpandedPhaseIds(orderedPhases.map((p) => p.id));
    }
  };

  const resolvedBackTo = backLink?.to || (career?.id ? `/explore-career/${career.id}` : '/career-recommendations');
  const resolvedBackLabel =
    backLink?.label || (career?.title ? `Back to ${career.title} Overview` : 'Back to Career Recommendations');
  const internshipInfo = getInternshipPlatformsForCareer(career?.id || roadmap?.careerId);

  const handleMarkRoadmapAction = () => {
    if (!onSetMultipleItems) return;
    const willComplete = !allCompleted;
    onSetMultipleItems(allCheckableIds, willComplete);
    if (willComplete && (career?.id || roadmap?.careerId)) {
      const targetCareerId = career?.id || roadmap?.careerId;
      setTimeout(() => {
        navigate(`/internships/${targetCareerId}`);
      }, 250);
    }
  };

  return (
    <div className="relative z-10 w-full px-2 sm:px-4 lg:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={resolvedBackTo}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {resolvedBackLabel}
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
                {career?.category && (
                  <Badge variant="primary" size="sm">{career.category}</Badge>
                )}
                {roadmap.estimatedDuration && (
                  <Badge variant="outline" size="sm">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {roadmap.estimatedDuration}
                  </Badge>
                )}
                <Badge variant="outline" size="sm">{orderedPhases.length} Phases</Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                {roadmap.title}
              </h1>
              {roadmap.summary && (
                <p className="mt-2 text-sm text-dark-300 max-w-2xl leading-relaxed">
                  {roadmap.summary}
                </p>
              )}
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
            <div className="text-3xl font-mono font-bold gradient-text">
              {overallProgress}%
            </div>
            <span className="text-xs text-dark-400">
              {completedCount} of {totalItems} topics &amp; tasks completed
            </span>
            {onSetMultipleItems && totalItems > 0 && (
              <Button
                type="button"
                variant={allCompleted ? 'secondary' : 'primary'}
                size="sm"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={handleMarkRoadmapAction}
              >
                {allCompleted ? 'Reset Roadmap Progress' : 'Mark Roadmap Completed'}
              </Button>
            )}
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

      {/* View Mode Switcher & Flowchart */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-dark-700 bg-dark-900/80 p-1">
          {[
            { id: 'all', label: 'Flowchart + Checklist' },
            { id: 'flowchart', label: 'Visual Flowchart' },
            { id: 'checklist', label: 'Phases & Checklist' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                viewMode === tab.id
                  ? 'cp-btn-primary font-semibold'
                  : 'text-dark-300 hover:text-dark-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {viewMode !== 'flowchart' && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={toggleExpandAll}
          >
            {allExpanded ? 'Collapse All Phases' : 'Expand All Phases'}
          </Button>
        )}
      </div>

      <div className={viewMode === 'all' ? 'grid gap-6 lg:grid-cols-12 items-start' : ''}>
        {/* Left Side: Visual Roadmap Flowchart */}
        {viewMode !== 'checklist' && (
          <div className={viewMode === 'all' ? 'lg:col-span-5 lg:sticky lg:top-24' : 'mx-auto max-w-3xl'}>
            <RoadmapFlowchart
              nodes={flowchartNodes}
              phaseStatusById={phaseStatusById}
              onSelectPhase={handleSelectPhaseFromFlowchart}
            />
          </div>
        )}

        {/* Right Side: Learning Phases & Checklist */}
        {viewMode !== 'flowchart' && (
          <div className={viewMode === 'all' ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-display font-semibold text-dark-50">
                Learning Phases &amp; Checklist
              </h2>
            </div>

            <div className="space-y-4">
              {orderedPhases.map((phase, phaseIdx) => {
          const isExpanded = expandedPhaseIds.includes(phase.id);
          const topics = (phase.topics || []).map((topic, idx) =>
            normalizeCheckableItem(topic, `${phase.id}-topic-${idx}`)
          );
          const tasks = (phase.tasks || []).map((task, idx) =>
            normalizeCheckableItem(task, `${phase.id}-task-${idx}`)
          );
          const phaseCheckableIds = [...topics.map((t) => t.id), ...tasks.map((t) => t.id)];
          const phaseDoneCount = phaseCheckableIds.filter((id) => completedSet.has(id)).length;
          const phaseTotal = phaseCheckableIds.length;
          const phasePercent = phaseTotal > 0 ? Math.round((phaseDoneCount / phaseTotal) * 100) : 0;
          const phaseComplete = phaseTotal > 0 && phaseDoneCount === phaseTotal;
          const phaseOrder = phase.order || phaseIdx + 1;

          const statusBadge = phaseComplete
            ? { variant: 'success', label: 'Completed' }
            : phaseDoneCount > 0
              ? { variant: 'primary', label: 'In Progress' }
              : { variant: 'outline', label: 'Not Started' };

          return (
            <Card key={phase.id} id={`phase-${phase.id}`} className="overflow-hidden p-0 scroll-mt-24">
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
                    {phaseComplete ? <Check className="w-5 h-5" /> : String(phaseOrder).padStart(2, '0')}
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
                    {phase.description && (
                      <p className="mt-1 text-xs sm:text-sm text-dark-400">
                        {phase.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-13 sm:pl-0">
                  <div className="text-left sm:text-right">
                    <span className="text-xs font-mono font-semibold text-dark-200 block">
                      {phaseDoneCount}/{phaseTotal} items · {phasePercent}%
                    </span>
                    {phase.estimatedDuration && (
                      <span className="text-[11px] text-dark-400">{phase.estimatedDuration}</span>
                    )}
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
                    {onSetMultipleItems && phaseTotal > 0 && (
                      <Button
                        type="button"
                        variant={phaseComplete ? 'secondary' : 'outline'}
                        size="sm"
                        leftIcon={<CheckCircle2 className="w-4 h-4" />}
                        onClick={() => onSetMultipleItems(phaseCheckableIds, !phaseComplete)}
                      >
                        {phaseComplete ? 'Mark Phase Incomplete' : 'Mark Phase as Completed'}
                      </Button>
                    )}
                  </div>

                  {/* Topics (Interactive Checkboxes) & Technologies / Milestone */}
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-primary-400" aria-hidden="true" />
                        Topics to study
                      </h4>
                      <div className="space-y-2">
                        {topics.map((topic) => {
                          const checked = completedSet.has(topic.id);
                          const isFocused = focusItemId === topic.id;
                          return (
                            <label
                              key={topic.id}
                              id={`item-${topic.id}`}
                              className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                                isFocused
                                  ? 'border-primary-400 ring-1 ring-primary-400/50 bg-primary-400/10'
                                  : checked
                                    ? 'border-emerald-500/35 bg-emerald-500/8'
                                    : 'border-dark-700/80 bg-dark-950/60 hover:border-primary-500/40'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleItem?.(topic.id)}
                                className="mt-0.5 h-4 w-4 rounded border-dark-600 bg-dark-900 accent-primary-600 cursor-pointer shrink-0"
                              />
                              <span
                                className={
                                  checked ? 'line-through text-dark-400' : 'text-dark-100'
                                }
                              >
                                {topic.title}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      {phase.technologies?.length > 0 && (
                        <>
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
                        </>
                      )}

                      {phase.milestone && (
                        <>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-primary-400" aria-hidden="true" />
                            Project &amp; phase milestone
                          </h4>
                          <div className="rounded-xl border border-primary-500/25 bg-primary-500/8 p-3.5 text-xs sm:text-sm text-dark-200 leading-relaxed">
                            {phase.milestone}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Interactive Practical Assignments & Completion Checklist */}
                  {tasks.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                        <ListChecks className="w-4 h-4 text-primary-400" aria-hidden="true" />
                        Practical assignments &amp; completion checklist
                      </h4>
                      <div className="space-y-2">
                        {tasks.map((task) => {
                          const checked = completedSet.has(task.id);
                          const isFocused = focusItemId === task.id;
                          return (
                            <label
                              key={task.id}
                              id={`item-${task.id}`}
                              className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                                isFocused
                                  ? 'border-primary-400 ring-1 ring-primary-400/50 bg-primary-400/10'
                                  : checked
                                    ? 'border-emerald-500/35 bg-emerald-500/8'
                                    : 'border-dark-700 bg-dark-950/60 hover:border-primary-500/40'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => onToggleItem?.(task.id)}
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
                              {task.type && (
                                <Badge
                                  variant={task.type === 'assignment' ? 'primary' : 'outline'}
                                  size="sm"
                                  className="shrink-0 capitalize"
                                >
                                  {task.type}
                                </Badge>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Projects & Resources */}
                  {(phase.projects?.length > 0 || phase.resources?.length > 0) && (
                    <div className="grid gap-5 md:grid-cols-2">
                      {phase.projects?.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-2.5 flex items-center gap-1.5">
                            <FolderGit2 className="w-4 h-4 text-primary-400" aria-hidden="true" />
                            Mini-projects &amp; major projects
                          </h4>
                          <div className="space-y-2.5">
                            {phase.projects.map((project, projIdx) => (
                              <div
                                key={project.id || projIdx}
                                className="rounded-xl border border-dark-700 bg-dark-950/60 p-3.5"
                              >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <h5 className="text-sm font-semibold text-dark-50">{project.title}</h5>
                                  {project.level && (
                                    <Badge
                                      variant={project.level === 'major' ? 'warning' : 'info'}
                                      size="sm"
                                      className="shrink-0 capitalize"
                                    >
                                      {project.level} project
                                    </Badge>
                                  )}
                                </div>
                                {project.description && (
                                  <p className="text-xs text-dark-400 leading-relaxed">
                                    {project.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {phase.resources?.length > 0 && (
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
                      )}
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
            </div>
          </div>
        )}
      </div>

      {/* Completion Milestone Banner */}
      {allCompleted && (
        <Card variant="elevated" className="gradient-border p-6 sm:p-8 text-center animate-fade-in">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-500/35 mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-display font-bold text-dark-50">
            {career?.title || roadmap.title} Completed
          </h2>
          <p className="mt-2 text-sm text-dark-400 max-w-lg mx-auto">
            You&apos;ve completed every learning topic and task in this roadmap. You&apos;re ready to apply for{' '}
            {internshipInfo?.domainTitle || career?.title || 'this domain'} internships.
          </p>

          {internshipInfo?.platforms?.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 text-left max-w-2xl mx-auto">
              {internshipInfo.platforms.map((platform) => (
                <a
                  key={platform.url}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-dark-700 bg-dark-950/70 px-4 py-3 hover:border-primary-400/50 transition-colors group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-dark-50 group-hover:text-primary-400 truncate">
                      {platform.name}
                    </p>
                    <p className="text-[11px] text-dark-400 truncate">{platform.tag}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-dark-400 group-hover:text-primary-400 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to={`/internships/${career?.id || roadmap?.careerId}`}>
              <Button size="sm" leftIcon={<Briefcase className="w-4 h-4" />} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Open {career?.title || 'Domain'} Internship Hub
              </Button>
            </Link>
            <Link to="/career-recommendations">
              <Button variant="secondary" size="sm">
                Explore Other Careers
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
};

const Roadmap = ({
  roadmap,
  career,
  completedItemIds = [],
  onToggleItem,
  onSetMultipleItems,
  backLink,
}) => {
  const completedSet = useMemo(() => new Set(completedItemIds), [completedItemIds]);

  const hasValidPhases = Array.isArray(roadmap?.phases) && roadmap.phases.length > 0;

  if (!roadmap || !hasValidPhases) {
    return (
      <section className="py-16 px-4 text-center min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Card className="max-w-md w-full p-8">
          <Map className="w-12 h-12 text-primary-400 mx-auto mb-4" aria-hidden="true" />
          <h1 className="text-xl font-display font-bold text-dark-50">Roadmap unavailable</h1>
          <p className="mt-2 text-sm text-dark-400">
            {career?.title
              ? `No predefined roadmap data was found for ${career.title} yet.`
              : 'Select a career from recommendations to view its predefined roadmap.'}
          </p>
          <Link to={backLink?.to || '/career-recommendations'} className="inline-block mt-5">
            <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
              {backLink?.label || 'Back to Career Recommendations'}
            </Button>
          </Link>
        </Card>
      </section>
    );
  }

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_var(--cp-glow-primary),_transparent_65%)]"
        aria-hidden="true"
      />
      <RoadmapInner
        key={roadmap.careerId || career?.id || roadmap.title}
        roadmap={roadmap}
        career={career}
        completedSet={completedSet}
        onToggleItem={onToggleItem}
        onSetMultipleItems={onSetMultipleItems}
        backLink={backLink}
      />
    </section>
  );
};

export default Roadmap;
