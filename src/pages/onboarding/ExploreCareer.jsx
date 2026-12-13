import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Layers,
  Map,
  Wrench,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById, rankCareersForStudent } from '../../data/careerCatalog';
import { getPredefinedRoadmapByCareerId } from '../../data/predefinedRoadmaps';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const ExploreCareer = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const { user, selectCareer } = useAuth();

  const career = getPredefinedCareerById(careerId);
  const roadmap = getPredefinedRoadmapByCareerId(careerId);

  const personalized = rankCareersForStudent(user?.onboardingData).find(
    (item) => item.id === careerId
  );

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

  const handleGenerateRoadmap = () => {
    selectCareer(career.id);
    navigate(`/career-roadmap/${career.id}`);
  };

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.16),_transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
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
                {personalized?.isDirectInterestMatch && (
                  <Badge variant="success" size="sm">Matches Your Interests</Badge>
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
    </section>
  );
};

export default ExploreCareer;
