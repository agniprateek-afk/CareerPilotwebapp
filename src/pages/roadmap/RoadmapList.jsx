import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Map, BookOpen, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PREDEFINED_CAREERS } from '../../data/careerCatalog';
import { getRoadmapDataByCareerId } from '../../data/roadmaps/index.js';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const experienceOptions = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const RoadmapCard = ({ career, roadmap, completedIds }) => {
  const allItemIds = roadmap.phases.flatMap((phase) => [
    ...(phase.topics || []).map((t) => (typeof t === 'string' ? t : t.id)),
    ...(phase.tasks || []).map((t) => (typeof t === 'string' ? t : t.id)),
  ]);
  const completedCount = allItemIds.filter((id) => completedIds.has(id)).length;
  const totalItems = allItemIds.length;
  const progress = totalItems > 0 ? (completedCount / totalItems) * 100 : 0;

  return (
    <Link to={`/career-roadmap/${career.id}`} className="group block h-full">
      <Card className="card-hover h-full flex flex-col">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md shadow-primary-500/20">
            <Map className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-dark-50 group-hover:text-primary-400 transition-colors truncate">
              {career.title}
            </h3>
            <p className="text-xs text-dark-400 mt-0.5">{career.category}</p>
          </div>
        </div>

        <p className="text-dark-400 text-sm mb-4 flex-1 line-clamp-2">{roadmap.summary}</p>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-dark-300">Overall Progress</span>
            <span className="text-xs font-mono font-semibold text-primary-400">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} size="sm" />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {roadmap.phases.slice(0, 3).map((phase) => (
            <Badge key={phase.id} variant="outline" size="sm">
              {phase.title}
            </Badge>
          ))}
          {roadmap.phases.length > 3 && (
            <Badge variant="outline" size="sm">+{roadmap.phases.length - 3} more</Badge>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-dark-700 text-center">
          <div>
            <div className="text-sm font-bold font-mono text-primary-400">
              {roadmap.flowchart?.length || roadmap.phases.length} stages
            </div>
            <div className="text-[11px] text-dark-400">Flowchart</div>
          </div>
          <div>
            <div className="text-sm font-bold font-mono text-dark-50">{totalItems} items</div>
            <div className="text-[11px] text-dark-400">{roadmap.phases.length} phases</div>
          </div>
          <div>
            <div className="text-sm font-bold font-mono text-dark-50 flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-dark-400" />
              {roadmap.estimatedDuration}
            </div>
            <div className="text-[11px] text-dark-400">Est. Time</div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-dark-700/60 flex items-center justify-between">
          <span className="text-xs font-medium text-primary-400 group-hover:underline">Open Roadmap Flowchart</span>
          <ArrowRight className="w-4 h-4 text-dark-400 group-hover:text-primary-400 group-hover:translate-x-0.5 transition-all" />
        </div>
      </Card>
    </Link>
  );
};

const RoadmapList = () => {
  const { user } = useAuth();
  const roadmapCareers = PREDEFINED_CAREERS.filter((c) => getRoadmapDataByCareerId(c.id));
  const [selectedRole, setSelectedRole] = useState(
    user?.selectedCareerId && getRoadmapDataByCareerId(user.selectedCareerId)
      ? user.selectedCareerId
      : roadmapCareers[0]?.id || ''
  );
  const [experienceLevel, setExperienceLevel] = useState('beginner');

  return (
    <div className="p-6 lg:p-8 xl:px-10 w-full">
      <div className="mb-8 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-dark-50">
          Explore Your <span className="gradient-text">Career Roadmap</span>
        </h1>
        <p className="mt-2 text-dark-400 max-w-2xl">
          Select any of the 8 career paths below to open its interactive visual flowchart, expandable learning phases, projects, and progress tracker.
        </p>

        <Card className="mt-6 gradient-border p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Select
              label="Career Role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              options={roadmapCareers.map((c) => ({ value: c.id, label: c.title }))}
              placeholder="Choose your target role..."
            />
            <Select
              label="Experience Level"
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              options={experienceOptions}
            />
          </div>
          <div className="mt-5 flex justify-center">
            <Link to={selectedRole ? `/career-roadmap/${selectedRole}` : '/career-recommendations'}>
              <Button size="lg" leftIcon={<Sparkles className="w-4 h-4" />}>
                Generate Roadmap
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {roadmapCareers.map((career) => {
          const roadmap = getRoadmapDataByCareerId(career.id);
          const completedIds = new Set(user?.roadmapProgress?.[career.id] || []);
          return (
            <RoadmapCard
              key={career.id}
              career={career}
              roadmap={roadmap}
              completedIds={completedIds}
            />
          );
        })}
      </div>

      <div className="mt-12 animate-fade-in">
        <Card className="gradient-border p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 mx-auto mb-4 shadow-lg shadow-primary-500/25">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-xl font-bold text-dark-50">Want tailored career matches?</h2>
          <p className="mt-2 text-sm text-dark-400 max-w-md mx-auto">
            Review your skills and interests to see which of these 8 paths match you best.
          </p>
          <Link to="/career-recommendations">
            <Button className="mt-6" rightIcon={<ArrowRight className="w-4 h-4" />}>
              View Career Recommendations
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  );
};

export default RoadmapList;
