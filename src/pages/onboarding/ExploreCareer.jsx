import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Layers,
  Loader2,
  Map,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById, rankCareersForStudent } from '../../data/careerCatalog';
import { extractUserInterestList } from '../../services/recommendationEngine';
import { getRoadmapDataByCareerId } from '../../data/roadmaps/index.js';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const ExploreCareer = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const { user, selectCareer } = useAuth();

  const career = getPredefinedCareerById(careerId);
  const roadmap = getRoadmapDataByCareerId(careerId);

  const personalized = rankCareersForStudent(
    user?.onboardingData,
    extractUserInterestList(user)
  ).find((item) => item.id === careerId);

  const [showFlowchartPreview, setShowFlowchartPreview] = useState(false);
  const [visibleNodeCount, setVisibleNodeCount] = useState(0);
  const timersRef = useRef([]);

  const flowchartNodes = useMemo(() => {
    if (Array.isArray(roadmap?.flowchart) && roadmap.flowchart.length > 0) {
      return roadmap.flowchart;
    }
    return (roadmap?.phases || []).map((phase, idx) => ({
      id: `preview-node-${idx + 1}`,
      title: phase.title.replace(/^Phase \d+:\s*/i, ''),
      phaseId: phase.id,
      subtitle: phase.description,
    }));
  }, [roadmap]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  if (!career) {
    return (
      <section className="py-16 px-4 text-center min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Card className="max-w-md w-full p-8">
          <Compass className="w-12 h-12 text-primary-400 mx-auto mb-4" aria-hidden="true" />
          <h1 className="text-xl font-display font-bold text-dark-50">Career not found</h1>
          <p className="mt-2 text-sm text-dark-400">
            The career path you requested could not be found.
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

  const totalNodes = flowchartNodes.length;
  const isFlowchartReady = totalNodes > 0 && visibleNodeCount >= totalNodes;

  const handleGenerateRoadmap = () => {
    selectCareer(career.id);
    clearTimers();
    setShowFlowchartPreview(true);
    setVisibleNodeCount(1);

    const scheduled = [];
    for (let i = 2; i <= totalNodes; i += 1) {
      scheduled.push(
        setTimeout(() => {
          setVisibleNodeCount(i);
        }, (i - 1) * 210)
      );
    }
    timersRef.current = scheduled;
  };

  const handleClosePreview = () => {
    clearTimers();
    setShowFlowchartPreview(false);
  };

  const handleContinueToRoadmap = () => {
    clearTimers();
    navigate(`/career-roadmap/${career.id}`);
  };

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_var(--cp-glow-primary),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        <Link
          to="/career-recommendations"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Career Recommendations
        </Link>

        {/* Hero Overview Card */}
        <Card variant="elevated" className="gradient-border p-6 sm:p-8 mb-8 animate-fade-in">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm">{career.category}</Badge>
                {personalized && (
                  <Badge variant={personalized.isRecommended ? 'success' : 'outline'} size="sm">
                    {personalized.matchScore}% Match
                  </Badge>
                )}
                {personalized?.isRecommended && (
                  <Badge variant="success" size="sm">Recommended Path</Badge>
                )}
                {user?.selectedCareerId === career.id && (
                  <Badge variant="info" size="sm">Selected Target Career</Badge>
                )}
                {roadmap && (
                  <Badge variant="outline" size="sm">
                    {roadmap.phases.length} Learning Phases · {roadmap.estimatedDuration}
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-display font-bold text-dark-50">
                {career.title}
              </h1>

              <p className="text-sm sm:text-base text-dark-300 leading-relaxed">
                {career.overview}
              </p>

              {personalized?.matchReason && (
                <p className="text-xs sm:text-sm text-primary-300 bg-primary-500/10 border border-primary-500/25 rounded-xl px-3.5 py-2.5">
                  {personalized.matchReason}
                </p>
              )}
            </div>

            <div className="shrink-0 flex flex-col gap-3 lg:items-end">
              <Button
                type="button"
                size="xl"
                leftIcon={<Map className="w-5 h-5" />}
                rightIcon={<ArrowRight className="w-5 h-5" />}
                onClick={handleGenerateRoadmap}
                className="w-full lg:w-auto"
              >
                Generate Roadmap
              </Button>
              <span className="text-xs text-dark-400">
                Opens the structured {roadmap?.phases.length || 5}-phase learning plan
              </span>
            </div>
          </div>
        </Card>

        {/* Detailed Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* What professionals do */}
            <Card className="p-6">
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-primary-400" aria-hidden="true" />
                What professionals do in this role
              </h2>
              <ul className="space-y-3">
                {career.whatProfessionalsDo.map((responsibility) => (
                  <li key={responsibility} className="flex items-start gap-3 text-sm text-dark-300">
                    <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Essential technical skills */}
            <Card className="p-6">
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Code2 className="w-5 h-5 text-primary-400" aria-hidden="true" />
                Essential technical skills
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {career.requiredSkills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 rounded-xl border border-dark-700 bg-dark-950/60 px-3.5 py-2.5 text-sm text-dark-200"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary-400 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              {personalized?.matchedSkills?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-dark-700/80">
                  <p className="text-xs font-medium text-emerald-400 mb-2">
                    Your existing skills that align with this path:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {personalized.matchedSkills.map((skill) => (
                      <Badge key={skill} variant="success" size="sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Beginner-friendly project examples */}
            <Card className="p-6">
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <FolderGit2 className="w-5 h-5 text-primary-400" aria-hidden="true" />
                Beginner-friendly project examples
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {career.beginnerProjects.map((project) => (
                  <div
                    key={project.title}
                    className="rounded-xl border border-dark-700 bg-dark-950/60 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-dark-50">{project.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-dark-400">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="primary" size="sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Common tools and technologies */}
            <Card className="p-6">
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Wrench className="w-5 h-5 text-primary-400" aria-hidden="true" />
                Common tools &amp; technologies
              </h2>
              <div className="flex flex-wrap gap-2">
                {career.technologies.map((tech) => (
                  <Badge key={tech} variant="default" size="md">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Potential job roles */}
            <Card className="p-6">
              <h2 className="text-lg font-display font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-primary-400" aria-hidden="true" />
                Potential job roles
              </h2>
              <ul className="space-y-2">
                {career.potentialJobRoles.map((role) => (
                  <li
                    key={role}
                    className="rounded-xl border border-dark-700 bg-dark-950/60 px-3.5 py-2.5 text-sm font-medium text-dark-200"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Bottom Generate Roadmap CTA */}
            <Card className="gradient-border p-6">
              <h3 className="text-base font-semibold text-dark-50">
                Ready to start learning?
              </h3>
              <p className="mt-1.5 text-xs text-dark-400 leading-relaxed">
                Follow the step-by-step phases, assignments, projects, and resources curated for {career.title}.
              </p>
              <Button
                type="button"
                fullWidth
                size="lg"
                className="mt-4"
                leftIcon={<Map className="w-4 h-4" />}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={handleGenerateRoadmap}
              >
                Generate Roadmap
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Animated Flowchart Generation Modal */}
      {showFlowchartPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="roadmap-flowchart-modal-title"
        >
          <Card variant="elevated" className="gradient-border w-full max-w-md max-h-[90vh] flex flex-col p-0 overflow-hidden bg-dark-950 animate-scale-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-dark-700 bg-dark-900/90">
              <div className="flex items-center gap-2.5 min-w-0">
                {isFlowchartReady ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Loader2 className="w-4 h-4 text-primary-400 animate-spin shrink-0" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <h2 id="roadmap-flowchart-modal-title" className="text-sm font-display font-bold text-dark-50 truncate">
                    {career.title} Roadmap
                  </h2>
                  <p className="text-[11px] text-dark-400">
                    {isFlowchartReady
                      ? `${totalNodes} stages generated`
                      : `Generating stage ${visibleNodeCount} of ${totalNodes}...`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClosePreview}
                className="p-1.5 rounded-lg text-dark-400 hover:bg-dark-800 hover:text-dark-50 transition-colors cursor-pointer"
                aria-label="Close roadmap preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Pure Centered Vertical Flowchart Reveal */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="flex flex-col items-center">
                {flowchartNodes.slice(0, visibleNodeCount).map((node, idx) => {
                  const isLastVisible = idx === visibleNodeCount - 1;
                  const hasNext = idx < totalNodes - 1;
                  return (
                    <div key={node.id} className="flex flex-col items-center w-full animate-slide-up">
                      <div className="cp-flowchart-node w-full max-w-xs rounded-xl px-5 py-3 text-center border border-primary-500/35 bg-dark-900 text-dark-50 shadow-sm">
                        <span className="text-sm font-semibold tracking-tight leading-snug">
                          {node.title}
                        </span>
                      </div>

                      {hasNext && !isLastVisible && (
                        <div className="my-1.5 flex flex-col items-center text-primary-400/70 animate-fade-in" aria-hidden="true">
                          <div className="w-px h-3.5 bg-primary-500/40" />
                          <ArrowDown className="w-3.5 h-3.5 -mt-1" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Continue Button (visible once all flowchart nodes are generated) */}
            {isFlowchartReady && (
              <div className="px-5 py-4 border-t border-dark-700 bg-dark-900/90 animate-slide-up">
                <Button
                  type="button"
                  fullWidth
                  size="lg"
                  onClick={handleContinueToRoadmap}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Continue
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}
    </section>
  );
};

export default ExploreCareer;
