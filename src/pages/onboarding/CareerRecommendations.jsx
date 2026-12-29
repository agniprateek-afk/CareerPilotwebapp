import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Edit3,
  Layers,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  getRecommendedCareersForStudent,
  rankCareersForStudent,
} from '../../data/careerCatalog';
import { extractUserInterestList } from '../../services/recommendationEngine';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const CareerRecommendations = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();
  const [filterMode, setFilterMode] = useState('recommended');

  const interestList = useMemo(() => extractUserInterestList(user), [user]);

  const rankedCareers = useMemo(
    () => rankCareersForStudent(user?.onboardingData, interestList),
    [user?.onboardingData, interestList]
  );

  const recommendedCareers = useMemo(
    () => getRecommendedCareersForStudent(user?.onboardingData, interestList),
    [user?.onboardingData, interestList]
  );

  const studentName = user?.onboardingData?.academic?.fullName || user?.name || 'Student';
  const onboardingDone = Boolean(user?.onboardingComplete);

  const displayedCareers = useMemo(() => {
    let list = filterMode === 'recommended' ? recommendedCareers : rankedCareers;
    if (searchQuery) {
      list = list.filter((career) =>
        [
          career.title,
          career.category,
          career.shortDescription,
          ...(career.domainRequiredSkills || []),
          ...(career.requiredSkills || []),
          ...(career.technologies || []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(searchQuery)
      );
    }
    return list;
  }, [filterMode, rankedCareers, recommendedCareers, searchQuery]);

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_var(--cp-glow-primary),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 animate-fade-in">
          <div>
            <Badge variant="primary" className="mb-3" dot>
              Career Recommendations
            </Badge>
            <h1 className="text-2xl sm:text-4xl font-display font-bold text-dark-50">
              Recommended paths for <span className="gradient-text">{studentName}</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-dark-400 max-w-2xl">
              Prioritized based on your selected onboarding interests and current skills. Explore any career to inspect responsibilities, skills, projects, and its full roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to={onboardingDone ? '/onboarding?edit=1' : '/onboarding'}>
              <Button variant="secondary" size="sm" leftIcon={<Edit3 className="w-4 h-4" />}>
                {onboardingDone ? 'Edit Profile' : 'Complete Onboarding'}
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Selected Interests Summary & Filter */}
        <div className="mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-dark-700 bg-dark-900/75 px-4 py-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-dark-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-primary-400" aria-hidden="true" />
              Your interest list:
            </span>
            {interestList.length > 0 ? (
              interestList.map((interest) => (
                <Badge key={interest} variant="primary" size="sm">
                  {interest}
                </Badge>
              ))
            ) : (
              <span className="text-dark-400">
                No interests selected yet — complete onboarding to generate &gt;50% domain matches.
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFilterMode('recommended')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                filterMode === 'recommended'
                  ? 'cp-btn-primary border-primary-500 font-semibold'
                  : 'bg-dark-950/60 text-dark-300 border-dark-700 hover:text-dark-50'
              }`}
            >
              Recommended (&gt;50%) ({recommendedCareers.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                filterMode === 'all'
                  ? 'cp-btn-primary border-primary-500 font-semibold'
                  : 'bg-dark-950/60 text-dark-300 border-dark-700 hover:text-dark-50'
              }`}
            >
              All 8 Careers
            </button>
          </div>
        </div>

        {/* Career Cards Grid */}
        {displayedCareers.length === 0 ? (
          <Card className="p-8 text-center max-w-xl mx-auto">
            <Compass className="w-10 h-10 text-primary-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-lg font-display font-bold text-dark-50">
              {searchQuery
                ? 'No matching careers found'
                : 'No career domains scored strictly above 50% yet'}
            </h2>
            <p className="mt-2 text-sm text-dark-400">
              {searchQuery
                ? `No domains matched "${searchQuery}". Try clearing your search or viewing all 8 careers.`
                : 'Select additional interests or skills in onboarding to reach above 50% match, or browse all 8 career paths below.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link to={onboardingDone ? '/onboarding?edit=1' : '/onboarding'}>
                <Button size="sm" leftIcon={<Edit3 className="w-4 h-4" />}>
                  {onboardingDone ? 'Update Interests & Skills' : 'Complete Onboarding'}
                </Button>
              </Link>
              {filterMode === 'recommended' && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setFilterMode('all')}
                >
                  Browse All 8 Careers
                </Button>
              )}
            </div>
          </Card>
        ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {displayedCareers.map((career) => (
            <Card
              key={career.id}
              variant="elevated"
              className={`flex flex-col h-full card-hover ${
                career.isRecommended ? 'border-primary-500/40' : ''
              }`}
            >
              {/* Title & Match Badge */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-400">
                    {career.category}
                  </span>
                  <h2 className="mt-1 text-xl font-display font-bold text-dark-50">
                    {career.title}
                  </h2>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <Badge variant={career.isRecommended ? 'success' : 'outline'} size="sm">
                    {career.matchScore}% Match
                  </Badge>
                  {user?.selectedCareerId === career.id && (
                    <Badge variant="primary" size="sm">
                      Target Career
                    </Badge>
                  )}
                </div>
              </div>

              {/* Short Description */}
              <p className="text-sm text-dark-300 leading-relaxed mb-4">
                {career.shortDescription}
              </p>

              {/* Why it matches the student's interests */}
              <div className="rounded-xl border border-primary-500/25 bg-primary-500/8 p-3.5 mb-4">
                <p className="text-xs font-semibold text-primary-300 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                  Why this matches your profile
                </p>
                <p className="text-xs text-dark-300 leading-relaxed">{career.matchReason}</p>
              </div>

              {/* Required Skills */}
              <div className="mb-3.5">
                <p className="text-xs font-semibold text-dark-200 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-dark-400" aria-hidden="true" />
                  Required skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {career.requiredSkills.slice(0, 4).map((skill) => (
                    <Badge key={skill} variant="default" size="sm">
                      {skill}
                    </Badge>
                  ))}
                  {career.requiredSkills.length > 4 && (
                    <Badge variant="outline" size="sm">
                      +{career.requiredSkills.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Technologies Used */}
              <div className="mb-5 flex-1">
                <p className="text-xs font-semibold text-dark-200 mb-2 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-dark-400" aria-hidden="true" />
                  Technologies used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {career.technologies.slice(0, 6).map((tech) => (
                    <Badge key={tech} variant="outline" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Explore Career Button */}
              <div className="pt-4 border-t border-dark-700">
                <Link to={`/explore-career/${career.id}`} className="block">
                  <Button
                    type="button"
                    fullWidth
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Explore Career
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
        )}
      </div>
    </section>
  );
};

export default CareerRecommendations;
