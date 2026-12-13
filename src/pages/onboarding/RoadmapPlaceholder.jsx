import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Layers,
  Map,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { buildMockRecommendations, MOCK_CAREER_CATALOG } from '../../data/onboarding';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const RoadmapPlaceholder = () => {
  const { careerId } = useParams();
  const { user } = useAuth();

  const personalizedList = buildMockRecommendations(user?.onboardingData);
  const career =
    personalizedList.find((c) => c.id === careerId) ||
    MOCK_CAREER_CATALOG.find((c) => c.id === careerId) ||
    personalizedList[0];

  const academic = user?.onboardingData?.academic;
  const studentName = academic?.fullName || user?.name || 'Student';

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.18),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl space-y-6">
        <Link
          to="/career-recommendations"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Career Recommendations
        </Link>

        <Card variant="elevated" className="gradient-border p-6 sm:p-8 animate-scale-in">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-dark-700">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25">
                <Map className="w-7 h-7 text-white" aria-hidden="true" />
              </div>
              <div>
                <Badge variant="primary" size="sm" className="mb-2" dot>
                  Roadmap Generation Placeholder
                </Badge>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                  {career.title} Roadmap
                </h1>
                <p className="mt-1 text-sm text-dark-400">
                  Selected target track for {studentName}
                </p>
              </div>
            </div>

            {career.matchScore && (
              <div className="text-left sm:text-right">
                <div className="text-2xl font-mono font-bold gradient-text">{career.matchScore}%</div>
                <div className="text-xs text-dark-400">Mock Fit Score</div>
              </div>
            )}
          </div>

          {/* Placeholder Explanation */}
          <div className="my-6 rounded-xl border border-primary-500/30 bg-primary-500/10 p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-dark-200 space-y-1">
              <p className="font-semibold text-dark-50">
                Roadmap Generator Coming Soon (UI Preview Stage)
              </p>
              <p className="text-xs sm:text-sm text-dark-300 leading-relaxed">
                Your career selection has been saved locally. In the next development stage, CareerPilot&apos;s backend &amp; AI roadmap engine will turn your skills and interests into weekly tasks, curated resources, and milestone projects.
              </p>
            </div>
          </div>

          {academic?.degree && (
            <div className="mb-6 rounded-xl bg-dark-950/60 border border-dark-700 p-4 flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-primary-400 shrink-0" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-dark-200">
                <span className="text-dark-400">Academic track:</span>{' '}
                <span className="font-semibold">
                  {academic.degree} in {academic.branch}
                </span>
                {academic.college ? ` · ${academic.college}` : ''}
              </div>
            </div>
          )}

          {/* Sample Phase Outline */}
          <div className="space-y-3 mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-dark-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary-400" />
              Planned Roadmap Structure (Sample Preview)
            </h2>
            {career.roadmapPreviewPhases.map((phase, idx) => (
              <div
                key={phase}
                className="flex items-center justify-between gap-4 rounded-xl border border-dark-700 bg-dark-950/60 px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-500/20 text-primary-300 font-mono text-xs font-bold">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-dark-100">{phase}</span>
                </div>
                <Badge variant="outline" size="sm">Queued</Badge>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-5 border-t border-dark-700">
            <Link to="/roadmap">
              <Button variant="secondary" className="w-full sm:w-auto">
                Browse Sample Roadmaps
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />} leftIcon={<CheckCircle2 className="w-4 h-4" />}>
                Continue to Student Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default RoadmapPlaceholder;
