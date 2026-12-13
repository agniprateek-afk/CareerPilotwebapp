import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  TrendingUp,
  BookOpen,
  Award,
  ArrowRight,
  Brain,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  MoreVertical,
  Sparkles,
} from 'lucide-react';
import { skillProgress, recentActivity, learningStats } from '../../data/user';
import { careerRecommendations } from '../../data/careers';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress, CircularProgress } from '../../components/ui/Progress';

const weeklyFocusTasks = [
  {
    id: 1,
    priority: 'High Priority',
    priorityStyle: 'bg-rose-100 text-rose-700',
    title: 'Complete Linear Algebra & Matrix Calculus module.',
    status: 'pending',
    href: '/roadmap/ml-engineer',
  },
  {
    id: 2,
    priority: 'Medium Priority',
    priorityStyle: 'bg-amber-100 text-amber-800',
    title: 'Build and deploy your first ML classification notebook.',
    status: 'pending',
    href: '/roadmap/ml-engineer',
  },
  {
    id: 3,
    priority: 'Low Priority',
    priorityStyle: 'bg-emerald-100 text-emerald-800',
    title: 'Connect with 3 alumni mentors in AI Engineering.',
    status: 'completed',
    href: '/recommendations/ml-engineer',
  },
  {
    id: 4,
    priority: 'Low Priority',
    priorityStyle: 'bg-emerald-100 text-emerald-800',
    title: 'Update technical skills & career preferences profile.',
    status: 'completed',
    href: '/assessment',
  },
];

const careerTimeline = [
  {
    title: 'Foundations & Python Core',
    badge: 'Completed',
    subtitle: 'Statistics, Linear Algebra & Data Structures',
    done: true,
    active: false,
  },
  {
    title: 'Core Machine Learning',
    badge: 'In Progress',
    subtitle: 'Supervised models, Feature Engineering & Scikit-Learn',
    done: false,
    active: true,
  },
  {
    title: 'Deep Learning & Transformers',
    badge: 'Up Next',
    subtitle: 'PyTorch, Neural Networks & LLM Fine-tuning',
    done: false,
    active: false,
  },
  {
    title: 'ML Engineer Internship',
    badge: 'Target',
    subtitle: 'Target: Top AI Labs & Tech Companies',
    done: false,
    active: false,
  },
];

const statColors = {
  primary: { bg: 'bg-primary-500/12', text: 'text-primary-400' },
  emerald: { bg: 'bg-emerald-500/12', text: 'text-emerald-400' },
  blue: { bg: 'bg-blue-500/12', text: 'text-blue-400' },
  amber: { bg: 'bg-amber-500/12', text: 'text-amber-400' },
};

const SkillProgressCard = ({ skill }) => (
  <Card className="p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium text-dark-50">{skill.category || skill.name}</span>
      <span className="text-xs font-mono text-dark-400">{skill.progress}%</span>
    </div>
    <Progress value={skill.progress} size="sm" color="primary" />
    <div className="mt-2 text-xs text-dark-400">
      {skill.completed} of {skill.total} skills completed
    </div>
  </Card>
);

const RecommendationCard = ({ career }) => (
  <Link to={`/recommendations/${career.id}`} className="group block h-full">
    <Card className="p-5 card-hover flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">
            {career.title}
          </h3>
          <p className="text-xs text-dark-400 mt-0.5">{career.category}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl font-bold font-mono gradient-text">{career.matchScore}%</div>
          <div className="text-[11px] text-dark-400">Match</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-dark-400 line-clamp-2 flex-1">{career.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {career.requiredSkills.slice(0, 3).map((skill) => (
          <Badge key={skill.name} variant={skill.match ? 'success' : 'outline'} size="sm">
            {skill.name}
          </Badge>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-dark-700 flex items-center justify-between">
        <span className="text-xs font-mono font-semibold text-emerald-400">
          ${career.salary.median.toLocaleString()}/yr
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary-400 group-hover:translate-x-0.5 transition-transform">
          Compare <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Card>
  </Link>
);

const RoadmapCard = ({ phase, progress }) => (
  <Card className="p-4">
    <div className="flex items-center justify-between mb-3">
      <div>
        <h4 className="font-medium text-dark-50">{phase.title}</h4>
        <p className="text-xs text-dark-400">{phase.duration}</p>
      </div>
      <CircularProgress value={progress} size={52} strokeWidth={4} showValue />
    </div>
    <Progress value={progress} size="sm" />
    <div className="mt-3 flex flex-wrap gap-1.5">
      {phase.skills.slice(0, 2).map((skill) => (
        <Badge key={skill.name} variant={skill.completed ? 'success' : 'outline'} size="sm">
          {skill.name}
        </Badge>
      ))}
      {phase.skills.length > 2 && (
        <Badge variant="outline" size="sm">+{phase.skills.length - 2} more</Badge>
      )}
    </div>
  </Card>
);

const ActivityItem = ({ activity }) => {
  const Icon = activity.icon;
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-dark-800/60 transition-colors">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-500/12">
        <Icon className="w-4 h-4 text-primary-400" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-dark-100 font-medium truncate">{activity.title}</p>
        <p className="text-xs text-dark-400">{activity.time}</p>
      </div>
    </div>
  );
};

const StatCard = ({ Icon, value, label, color }) => {
  const palette = statColors[color] || statColors.primary;
  return (
    <Card className="p-4 card-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-dark-400">{label}</p>
          <p className="mt-1 text-2xl font-display font-bold text-dark-50">{value}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${palette.bg}`}>
          <Icon className={`w-5 h-5 ${palette.text}`} aria-hidden="true" />
        </div>
      </div>
    </Card>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [taskFilter, setTaskFilter] = useState('all');

  const topCareers = careerRecommendations.slice(0, 4);
  const currentRoadmap = {
    phases: [
      { title: 'Foundations', duration: '8-12 weeks', skills: [{ name: 'Linear Algebra', completed: true }, { name: 'Python', completed: true }, { name: 'Statistics', completed: false }] },
      { title: 'Core ML', duration: '10-14 weeks', skills: [{ name: 'Supervised Learning', completed: false }, { name: 'Feature Engineering', completed: false }] },
      { title: 'Deep Learning', duration: '12-16 weeks', skills: [{ name: 'Neural Networks', completed: false }, { name: 'Transformers', completed: false }] },
    ],
  };

  const filteredTasks = weeklyFocusTasks.filter((task) => {
    if (taskFilter === 'all') return true;
    return task.status === taskFilter;
  });

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Greeting Header */}
      <div className="mb-8 animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-50">
              Hey {user?.name?.split(' ')[0] || 'Alex'} 👋
            </h1>
            <p className="mt-1 text-sm text-dark-400">
              Ready to make progress? Here&apos;s your career roadmap &amp; weekly focus.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/roadmap">
              <Button variant="secondary" size="sm" leftIcon={<Sparkles className="w-4 h-4 text-primary-400" />}>
                Generate Roadmap
              </Button>
            </Link>
            <Link to="/assessment">
              <Button size="sm" leftIcon={<Brain className="w-4 h-4" />}>
                Retake Assessment
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Action Focus Strip (Image 3 Routed Royal-Blue Cards) */}
      <div className="mb-8 animate-slide-up" style={{ animationDelay: '60ms' }}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'completed', label: 'Completed' },
              { id: 'pending', label: 'Pending' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTaskFilter(tab.id)}
                className={`
                  px-3.5 py-1.5 text-xs font-medium rounded-xl border transition-all cursor-pointer
                  ${taskFilter === tab.id
                    ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                    : 'bg-dark-900 text-dark-300 border-dark-700 hover:border-primary-500/40 hover:text-dark-50'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <Link to="/roadmap" className="text-xs font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1">
            View all weekly tasks <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTasks.map((task) => (
            <Link key={task.id} to={task.href} className="group block">
              <div className="cp-action-card rounded-2xl p-5 h-full flex flex-col justify-between transition-transform duration-200 group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-7 w-7 rounded-full bg-white/95 flex items-center justify-center">
                    <CheckCircle2
                      className={`w-4 h-4 ${task.status === 'completed' ? 'text-emerald-600' : 'text-blue-600'}`}
                    />
                  </div>
                  <MoreVertical className="w-4 h-4 text-white/75" aria-hidden="true" />
                </div>
                <div>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold mb-2.5 ${task.priorityStyle}`}>
                    {task.priority}
                  </span>
                  <p className="text-sm font-medium leading-snug text-white">
                    {task.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <StatCard Icon={Target} value={learningStats.completedSkills} label="Skills Completed" color="primary" />
        <StatCard Icon={TrendingUp} value={`${learningStats.currentStreak} days`} label="Current Streak" color="emerald" />
        <StatCard Icon={BookOpen} value={learningStats.completedProjects} label="Projects Done" color="blue" />
        <StatCard Icon={Award} value={`${learningStats.totalHours}h`} label="Learning Hours" color="amber" />
      </div>

      {/* Middle Section: Career Path Timeline + Similar Career Paths / Matches (Image 3 inspired) */}
      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card className="p-6 animate-slide-up" style={{ animationDelay: '160ms' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-dark-50">Career Path Timeline</h2>
            <Badge variant="primary" size="sm">ML Track</Badge>
          </div>
          <div className="relative space-y-5 pl-6 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-dark-700">
            {careerTimeline.map((item) => (
              <div key={item.title} className="relative">
                <span
                  className={`
                    absolute -left-6 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2
                    ${item.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : item.active
                        ? 'bg-primary-600 border-primary-400 ring-4 ring-primary-500/20'
                        : 'bg-dark-900 border-dark-600'
                    }
                  `}
                >
                  {item.done && <CheckCircle2 className="w-3 h-3" />}
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-dark-50">{item.title}</h3>
                  <span className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-dark-800 text-dark-300 border border-dark-700">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs text-dark-400">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-50">Top Career Matches</h2>
            <Link to="/recommendations" className="text-sm font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {topCareers.map((career) => (
              <RecommendationCard key={career.id} career={career} />
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section: Skill Progress, Learning Roadmap, Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="animate-slide-up" style={{ animationDelay: '260ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-50">Skill Progress</h2>
            <Link to="/assessment" className="text-sm font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1">
              Update <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {skillProgress.map((skill) => (
              <SkillProgressCard key={skill.category || skill.name} skill={skill} />
            ))}
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-50">Learning Roadmap</h2>
            <Link to="/roadmap" className="text-sm font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1">
              Full Path <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {currentRoadmap.phases.map((phase, index) => (
              <RoadmapCard key={phase.title} phase={phase} progress={index === 0 ? 65 : index === 1 ? 20 : 0} />
            ))}
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '340ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-50">Recent Activity</h2>
          </div>
          <Card className="p-3 space-y-1">
            {recentActivity.map((activity) => {
              const iconMap = {
                ClipboardCheck: Brain,
                Map: Briefcase,
                BookOpen: GraduationCap,
                Target: Award,
              };
              const Icon = iconMap[activity.icon] || Brain;
              return <ActivityItem key={activity.id} activity={{ ...activity, icon: Icon }} />;
            })}
          </Card>
        </div>
      </div>

      <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
        <Card className="gradient-border p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-dark-50">Complete your career profile</h3>
              <p className="mt-1 text-sm text-dark-400">
                Add more details to sharpen your career matches and personalized roadmaps.
              </p>
            </div>
            <Link to="/assessment">
              <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Update Profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
