import { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle,
  Code,
  Layers,
  Rocket,
  Target,
  Map,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const ExploreCareer = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const { user, selectCareer } = useAuth();

  const career = getPredefinedCareerById(careerId);

  const selectedInterests = user?.onboardingData?.interests?.selectedInterests || [];
  const skillsBlock = user?.onboardingData?.skills || {};
  const studentSkills = Array.from(
    new Set([
      ...(skillsBlock.programmingLanguages || []),
      ...(skillsBlock.technicalSkills || []),
      ...(skillsBlock.frameworksAndTools || []),
    ])
  );

  const matchedInterests = career ? career.matchingInterests.filter((interest) =>
    selectedInterests.includes(interest)
  ) : [];
  const matchedSkills = career ? career.relatedSkills.filter((skill) => studentSkills.includes(skill)) : [];
  const matchScore = useMemo(() => {
    const interestPoints = matchedInterests.length * 40;
    const skillPoints = Math.min(matchedSkills.length, 6) * 10;
    return Math.min(interestPoints + skillPoints + 30, 100);
  }, [matchedInterests.length, matchedSkills.length]);

  if (!career) {
    return (
      <div className="p-6 lg:p-8 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center">
        <Target className="w-16 h-16 text-dark-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-dark-50">Career not found</h2>
        <p className="mt-2 text-dark-400">The career you're looking for doesn't exist.</p>
        <Link to="/career-recommendations">
          <Button className="mt-4" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Recommendations
          </Button>
        </Link>
      </div>
    );
  }

  // Persist the student's selected career so downstream pages (roadmap, dashboard) know the target.
  const selectedCareerId = user?.selectedCareerId;
  const isSelected = selectedCareerId === careerId;

  const handleGenerateRoadmap = () => {
    if (user && !isSelected) {
      selectCareer(careerId);
    }
    navigate(`/career-roadmap/${careerId}`);
  };

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.16),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 animate-fade-in">
          <Link
            to="/career-recommendations"
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Career Recommendations
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 w-full sm:w-auto">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25">
                <Map className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <div>
                <Badge variant="primary" size="sm" className="mb-2" dot>
                  {career.category}
                </Badge>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
                  {career.title}
                </h1>
                <p className="mt-1 text-sm text-dark-400">
                  Explore the role, skills, and projects to decide if this is your path.
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-4xl font-bold gradient-text">{matchScore}%</div>
              <div className="text-xs text-dark-400">Profile match</div>
              {isSelected ? (
                <Badge variant="success" size="sm" className="mt-2 inline-block">
                  Selected as target career
                </Badge>
              ) : null}
            </div>
          </div>
        </div>

        {/* Short description */}
        <Card className="mb-6 p-6 sm:p-8">
          <p className="text-dark-300 text-lg leading-relaxed">{career.overview}</p>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column: role details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Briefcase className="w-6 h-6 text-primary-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-dark-50">What professionals do in this role</h2>
              </div>
              <ol className="space-y-3.5 text-dark-300 leading-relaxed">
                {career.whatProfessionalsDo.map((duty, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-400 text-sm font-medium border border-primary-500/20">
                      {i + 1}
                    </span>
                    <span>{duty}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Rocket className="w-6 h-6 text-primary-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-dark-50">Beginner-friendly project examples</h2>
              </div>
              <div className="space-y-4">
                {career.beginnerProjects.map((project) => (
                  <div key={project.title} className="rounded-xl border border-dark-700 bg-dark-900/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-dark-50">{project.title}</h3>
                        <p className="text-sm text-dark-400 mt-1 leading-relaxed">{project.description}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.skills.map((skill) => (
                            <Badge key={skill} variant="outline" size="sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right column: skills, tools, roles + roadmap CTA */}
          <div className="space-y-6">
            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Code className="w-6 h-6 text-primary-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-dark-50">Essential technical skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {career.requiredSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant={matchedSkills.includes(skill) ? 'success' : 'outline'}
                    size="sm"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
              {matchedSkills.length > 0 && (
                <p className="mt-3 text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {matchedSkills.length} of your existing skills align with this role.
                </p>
              )}
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Layers className="w-6 h-6 text-primary-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-dark-50">Common tools &amp; technologies</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {career.technologies.map((tech) => (
                  <Badge key={tech} variant="default" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Users className="w-6 h-6 text-primary-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-dark-50">Potential job roles</h2>
              </div>
              <div className="space-y-2">
                {career.potentialJobRoles.map((role) => (
                  <div key={role} className="flex items-center justify-between p-2.5 rounded-lg bg-dark-800/50 border border-dark-700">
                    <span className="text-sm text-dark-300">{role}</span>
                    <Badge variant="outline" size="sm">Entry level</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3">
                Matched interests
              </p>
              <div className="flex flex-wrap gap-1.5">
                {matchedInterests.length > 0 ? (
                  matchedInterests.map((interest) => (
                    <Badge key={interest} variant="primary" size="sm">
                      {interest}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-dark-500 italic">None selected yet</span>
                )}
                {selectedInterests.length > 0 &&
                  selectedInterests
                    .filter((i) => !career.matchingInterests.includes(i))
                    .map((interest) => (
                      <Badge key={interest} variant="outline" size="sm" className="opacity-60">
                        {interest}
                      </Badge>
                    ))}
              </div>
            </div>

            <Card className="gradient-border p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-dark-50 mb-1">Ready to build your plan?</h2>
              <p className="text-sm text-dark-400 mb-6">
                Generate a structured, phase-by-phase learning roadmap tailored to {career.title}.
              </p>
              <Button
                size="lg"
                fullWidth
                onClick={handleGenerateRoadmap}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="shadow-lg shadow-primary-500/30"
              >
                Generate Roadmap
              </Button>
              <p className="mt-3 text-xs text-dark-500 text-center">
                Roadmaps are predefined (no AI API). Your progress saves automatically.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreCareer;
