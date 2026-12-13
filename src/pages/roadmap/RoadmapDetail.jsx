import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle,
  BookOpen,
  Clock,
  Target,
  Brain,
  Code,
  Rocket,
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Download,
  Share2,
} from 'lucide-react';
import { careerRecommendations, getCareerById } from '../../data/careers';
import { learningRoadmaps, getRoadmapByCareerId } from '../../data/roadmaps';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import Button from '../../components/ui/Button';

const PhaseCard = ({ phase, index, expanded, onToggle }) => {
  const completedSkills = phase.skills.filter(s => s.completed).length;
  const totalSkills = phase.skills.length;
  const progress = totalSkills > 0 ? (completedSkills / totalSkills) * 100 : 0;
  const completedProjects = phase.projects.filter(p => p.completed).length;

  return (
    <Card className="overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-dark-800/50 transition-colors"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-4 flex-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/20 text-primary-400 font-bold">
            {index + 1}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-dark-50 truncate">{phase.title}</h3>
            <p className="text-sm text-dark-400">{phase.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <Progress value={progress} size="sm" className="w-32" showLabel />
            <span className="text-sm text-dark-500">{phase.duration}</span>
          </div>
        </div>
        {expanded ? <ChevronUp className="w-5 h-5 text-dark-400" /> : <ChevronDown className="w-5 h-5 text-dark-400" />}
      </button>

      {expanded && (
        <div className="px-6 pb-6 animate-slide-down">
          <div className="grid gap-6 mt-4">
            <div>
              <h4 className="text-sm font-medium text-dark-300 mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Skills to Learn
              </h4>
              <div className="space-y-2">
                {phase.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between p-3 rounded-lg bg-dark-800/50 border border-dark-700">
                    <div className="flex items-center gap-3">
                      <CheckCircle
                        className={`w-5 h-5 flex-shrink-0 ${skill.completed ? 'text-emerald-500' : 'text-dark-600'}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-dark-50">{skill.name}</p>
                        {skill.resources && skill.resources.length > 0 && (
                          <p className="text-xs text-dark-500">{skill.resources[0]}</p>
                        )}
                      </div>
                    </div>
                    <button className="p-1 text-dark-500 hover:text-primary-400" aria-label={`Mark ${skill.name} as ${skill.completed ? 'incomplete' : 'complete'}`}>
                      {skill.completed ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <div className="w-5 h-5 rounded border-2 border-dark-600" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-dark-300 mb-3 flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Projects
              </h4>
              <div className="space-y-2">
                {phase.projects.map((project) => (
                  <div key={project.name} className="p-3 rounded-lg bg-dark-800/50 border border-dark-700">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-dark-50">{project.name}</p>
                        <p className="text-sm text-dark-400">{project.description}</p>
                      </div>
                      <button className="p-1 text-dark-500 hover:text-primary-400 flex-shrink-0" aria-label={`Mark ${project.name} as ${project.completed ? 'incomplete' : 'complete'}`}>
                        {project.completed ? (
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <div className="w-5 h-5 rounded border-2 border-dark-600" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-dark-300 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Milestones
              </h4>
              <ul className="space-y-2">
                {phase.milestones.map((milestone, i) => (
                  <li key={i} className="flex items-center gap-3 p-2 rounded-lg bg-dark-800/50 border border-dark-700">
                    <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                    <span className="text-sm text-dark-400">{milestone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

const RoadmapDetail = () => {
  const { id } = useParams();
  const [career, setCareer] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [expandedPhases, setExpandedPhases] = useState(new Set([0]));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getCareerById(id);
    const foundRoadmap = getRoadmapByCareerId(id);
    setCareer(found || null);
    setRoadmap(foundRoadmap || null);
    setLoading(false);
  }, [id]);

  const togglePhase = (index) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  if (!career || !roadmap) {
    return (
      <div className="p-6 lg:p-8 text-center">
        <Map className="w-16 h-16 text-dark-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-dark-50">Roadmap not found</h2>
        <Link to="/roadmap">
          <Button className="mt-4" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Roadmaps
          </Button>
        </Link>
      </div>
    );
  }

  const totalSkills = roadmap.phases.reduce((acc, phase) => acc + phase.skills.length, 0);
  const completedSkills = roadmap.phases.reduce((acc, phase) => acc + phase.skills.filter(s => s.completed).length, 0);
  const totalProjects = roadmap.phases.reduce((acc, phase) => acc + phase.projects.length, 0);
  const completedProjects = roadmap.phases.reduce((acc, phase) => acc + phase.projects.filter(p => p.completed).length, 0);
  const overallProgress = totalSkills > 0 ? (completedSkills / totalSkills) * 100 : 0;

  return (
    <div className="p-6 lg:p-8">
      <Link to="/roadmap" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Roadmaps
      </Link>

      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          <Card className="gradient-border p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600">
                  <Map className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-dark-50">{career.title}</h1>
                  <p className="text-dark-400">{career.category}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold gradient-text">{Math.round(overallProgress)}%</div>
                <div className="text-sm text-dark-500">Complete</div>
              </div>
            </div>
            <p className="mt-6 text-dark-300">{roadmap.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="primary" dot dotColor="bg-primary-400">
                {roadmap.phases.length} Phases
              </Badge>
              <Badge variant="outline">
                {totalSkills} Skills
              </Badge>
              <Badge variant="outline">
                {totalProjects} Projects
              </Badge>
              <Badge variant="outline">
                {roadmap.estimatedDuration}
              </Badge>
            </div>
          </Card>

          <Card>
            <div className="p-6 border-b border-dark-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-dark-50 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Roadmap Phases
                </h2>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
                    Export
                  </Button>
                  <Button variant="outline" size="sm" leftIcon={<Share2 className="w-4 h-4" />}>
                    Share
                  </Button>
                </div>
              </div>
              <Progress value={overallProgress} size="lg" showLabel className="mt-4" />
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-dark-50">{completedSkills}/{totalSkills}</div>
                  <div className="text-sm text-dark-500">Skills</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-dark-50">{completedProjects}/{totalProjects}</div>
                  <div className="text-sm text-dark-500">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-dark-50">{roadmap.phases.length}</div>
                  <div className="text-sm text-dark-500">Phases</div>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {roadmap.phases.map((phase, index) => (
                <PhaseCard
                  key={phase.id}
                  phase={phase}
                  index={index}
                  expanded={expandedPhases.has(index)}
                  onToggle={() => togglePhase(index)}
                />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 gradient-border p-6">
            <h2 className="text-lg font-semibold text-dark-50 mb-4">Career Overview</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Match Score</span>
                <span className="font-bold gradient-text">{career.matchScore}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Median Salary</span>
                <span className="font-bold text-dark-50">${career.salary.median.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Job Growth</span>
                <span className="font-bold text-dark-50">{career.growth}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Demand</span>
                <span className="font-bold text-dark-50">{career.demand}</span>
              </div>
            </div>
            <Link to={`/recommendations/${career.id}`}>
              <Button variant="outline" className="w-full mt-4" leftIcon={<ExternalLink className="w-4 h-4" />}>
                View Career Details
              </Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-dark-50 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start" leftIcon={<Code className="w-4 h-4" />}>
                Start First Skill
              </Button>
              <Button variant="outline" className="w-full justify-start" leftIcon={<Rocket className="w-4 h-4" />}>
                Begin First Project
              </Button>
              <Button variant="outline" className="w-full justify-start" leftIcon={<Award className="w-4 h-4" />}>
                Track Milestone
              </Button>
              <Button variant="outline" className="w-full justify-start" leftIcon={<Clock className="w-4 h-4" />}>
                Set Study Reminder
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-dark-50 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Next Milestone
            </h2>
            <div className="p-3 rounded-lg bg-primary-500/10 border border-primary-500/20">
              <p className="text-sm font-medium text-primary-400">Complete Phase 1: Foundations</p>
              <p className="text-xs text-dark-500 mt-1">Finish Linear Algebra & Statistics prerequisites</p>
              <Progress value={65} size="sm" className="mt-3" color="primary" showLabel />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RoadmapDetail;