import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  DollarSign,
  TrendingUp,
  Briefcase,
  Users,
  BookOpen,
  Code,
  Brain,
  Target,
  CheckCircle,
  Clock,
  MapPin,
  Star,
  ArrowRight,
} from 'lucide-react';
import { careerRecommendations, getCareerById } from '../../data/careers';
import { learningRoadmaps, getRoadmapByCareerId } from '../../data/roadmaps';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import Avatar from '../../components/ui/Avatar';

const CareerDetail = () => {
  const { id } = useParams();
  const [career, setCareer] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getCareerById(id);
    const foundRoadmap = getRoadmapByCareerId(id);
    setCareer(found || null);
    setRoadmap(foundRoadmap || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  if (!career) {
    return (
      <div className="p-6 lg:p-8 text-center">
        <Target className="w-16 h-16 text-dark-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-dark-50">Career not found</h2>
        <p className="mt-2 text-dark-400">The career you're looking for doesn't exist.</p>
        <Link to="/recommendations">
          <Button className="mt-4" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Recommendations
          </Button>
        </Link>
      </div>
    );
  }

  const matchedSkills = career.requiredSkills.filter(s => s.match).length;
  const totalSkills = career.requiredSkills.length;

  return (
    <div className="p-6 lg:p-8">
      <Link to="/recommendations" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Recommendations
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="gradient-border p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-dark-50">{career.title}</h1>
                  <p className="text-dark-400">{career.category}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold gradient-text">{career.matchScore}%</div>
                <div className="text-sm text-dark-500">Match Score</div>
              </div>
            </div>
            <p className="mt-6 text-dark-300 text-lg">{career.description}</p>
          </Card>

          <Card>
            <div className="grid gap-6 md:grid-cols-3 p-6">
              <div className="text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 mx-auto mb-2">
                  <DollarSign className="w-6 h-6 text-primary-400" />
                </div>
                <div className="text-2xl font-bold text-dark-50">${career.salary.median.toLocaleString()}</div>
                <div className="text-sm text-dark-500">Median Salary</div>
                <div className="text-xs text-dark-500 mt-1">${career.salary.min.toLocaleString()} - ${career.salary.max.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 mx-auto mb-2">
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-dark-50">{career.growth}</div>
                <div className="text-sm text-dark-500">Job Growth (2023-33)</div>
                <div className="text-xs text-dark-500 mt-1">{career.demand} Demand</div>
              </div>
              <div className="text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 mx-auto mb-2">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-dark-50">{career.companies.length}+</div>
                <div className="text-sm text-dark-500">Top Companies</div>
                <div className="text-xs text-dark-500 mt-1">Hiring Now</div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Required Skills
                </h2>
                <span className="text-sm text-dark-500">{matchedSkills}/{totalSkills} matched</span>
              </div>
              <Progress value={(matchedSkills / totalSkills) * 100} size="lg" showLabel className="mb-6" />
              <div className="flex flex-wrap gap-2">
                {career.requiredSkills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant={skill.match ? 'success' : 'outline'}
                    dot
                    dotColor={skill.match ? 'bg-emerald-500' : 'bg-dark-500'}
                  >
                    {skill.name} <span className="text-xs text-dark-500">({skill.level})</span>
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Star className="w-5 h-5" />
                Nice to Have Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {career.niceToHaveSkills.map((skill) => (
                  <Badge key={skill} variant="outline" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5" />
                Top Companies Hiring
              </h2>
              <div className="flex flex-wrap gap-2">
                {career.companies.map((company) => (
                  <Badge key={company} variant="primary" size="sm">
                    {company}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5" />
                Typical Background
              </h2>
              <ul className="space-y-2">
                {career.typicalBackground.map((bg, i) => (
                  <li key={i} className="flex items-center gap-3 text-dark-400">
                    <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    {bg}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5" />
                Day in the Life
              </h2>
              <ol className="space-y-3">
                {career.dayInLife.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-dark-400">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-primary-500/20 text-primary-400 text-sm font-medium">{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="gradient-border p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-dark-50 mb-4">Start Your Journey</h2>
            <p className="text-dark-400 mb-6">Get a personalized learning roadmap tailored to your background.</p>
            <Link to={`/roadmap/${career.id}`}>
              <Button className="w-full" size="lg" leftIcon={<MapPin className="w-5 h-5" />}>
                View Learning Roadmap
              </Button>
            </Link>
            <div className="mt-6 pt-6 border-t border-dark-700 space-y-3">
              <div className="flex items-center gap-3">
                <Avatar name="Sarah Chen" size="sm" />
                <div>
                  <p className="text-sm font-medium text-dark-50">Sarah Chen</p>
                  <p className="text-xs text-dark-500">ML Engineer at OpenAI</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Avatar name="Marcus Johnson" size="sm" />
                <div>
                  <p className="text-sm font-medium text-dark-50">Marcus Johnson</p>
                  <p className="text-xs text-dark-500">Senior ML Engineer at NVIDIA</p>
                </div>
              </div>
              <Button variant="outline" className="w-full" size="sm">
                Connect with Mentors
              </Button>
            </div>
          </Card>

          {roadmap && (
            <Card>
              <div className="p-6">
                <h2 className="text-lg font-semibold text-dark-50 mb-4">Learning Roadmap Preview</h2>
                <p className="text-dark-400 text-sm mb-4">{roadmap.description}</p>
                <div className="space-y-3">
                  {roadmap.phases.slice(0, 3).map((phase) => (
                    <div key={phase.id} className="p-3 rounded-lg bg-dark-800/50 border border-dark-700">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-dark-50">{phase.title}</h4>
                        <span className="text-xs text-dark-500">{phase.duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {phase.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill.name} variant={skill.completed ? 'success' : 'outline'} size="sm">
                            {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <Link to={`/roadmap/${career.id}`}>
                  <Button variant="outline" className="w-full mt-4">
                    View Full Roadmap <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareerDetail;