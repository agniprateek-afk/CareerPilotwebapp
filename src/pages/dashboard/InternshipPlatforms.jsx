import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById, PREDEFINED_CAREERS } from '../../data/careerCatalog';
import { getInternshipPlatformsForCareer } from '../../data/internshipPlatforms';
import { getRoadmapSnapshot } from '../../utils/studentWorkspace';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const InternshipPlatforms = () => {
  const { careerId } = useParams();
  const { user } = useAuth();

  const career = getPredefinedCareerById(careerId) || PREDEFINED_CAREERS[0];
  const platformData = getInternshipPlatformsForCareer(career.id);
  const snapshot = getRoadmapSnapshot(
    career.id,
    user?.roadmapProgress,
    user?.roadmapTaskTimestamps
  );

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/career-roadmap/${career.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to {career.title} Roadmap
        </Link>

        <Link to="/projects">
          <Button variant="secondary" size="sm" leftIcon={<FolderGit2 className="w-4 h-4" />}>
            Review Portfolio Projects
          </Button>
        </Link>
      </div>

      {/* Completion + Domain Header */}
      <Card className="gradient-border p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" size="sm">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                {snapshot?.overallPercent === 100
                  ? 'Course Completed (100%)'
                  : `${snapshot?.overallPercent || 0}% Roadmap Progress`}
              </Badge>
              <Badge variant="outline" size="sm">{career.category}</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              {career.title} Internship Platforms
            </h1>
            <p className="text-sm text-dark-400 max-w-2xl">
              Apply directly on curated internship platforms filtered for {platformData?.domainTitle || career.title} roles.
            </p>
          </div>

          <Link to="/dashboard">
            <Button variant="secondary" size="sm">
              Return to Home
            </Button>
          </Link>
        </div>

        {platformData?.recommendedRoles?.length > 0 && (
          <div className="mt-5 pt-4 border-t border-dark-700 flex flex-wrap items-center gap-2">
            <span className="text-xs text-dark-400 flex items-center gap-1.5 mr-1">
              <Briefcase className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
              Target roles to search:
            </span>
            {platformData.recommendedRoles.map((role) => (
              <Badge key={role} variant="default" size="sm">{role}</Badge>
            ))}
          </div>
        )}
      </Card>

      {/* Curated Platforms Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {(platformData?.platforms || []).map((platform) => (
          <a
            key={platform.url}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <Card className="p-5 h-full card-hover flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <Badge variant="primary" size="sm">{platform.tag}</Badge>
                  <ExternalLink
                    className="w-4 h-4 text-dark-400 group-hover:text-primary-400 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="text-base font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">
                  {platform.name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-dark-400 leading-relaxed">
                  {platform.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dark-700/80 flex items-center justify-between text-xs font-medium text-primary-400">
                <span>Open Internship Platform</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Card>
          </a>
        ))}
      </div>

      {/* Switch Domain Links */}
      <Card className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-3">
          Explore internship platforms for other domains
        </p>
        <div className="flex flex-wrap gap-2">
          {PREDEFINED_CAREERS.map((c) => (
            <Link
              key={c.id}
              to={`/internships/${c.id}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                c.id === career.id
                  ? 'cp-btn-primary border-primary-400'
                  : 'bg-dark-950 border-dark-700 text-dark-300 hover:border-primary-400/40 hover:text-dark-50'
              }`}
            >
              {c.title}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default InternshipPlatforms;
