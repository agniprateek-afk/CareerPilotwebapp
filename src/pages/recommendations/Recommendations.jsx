import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Filter,
  X,
  ChevronDown,
  Star,
  DollarSign,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Code,
  Brain,
  Target,
  ArrowRight,
} from 'lucide-react';
import { careerRecommendations } from '../../data/careers';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const categories = ['All', 'AI / Machine Learning', 'Software Engineering', 'Data & Analytics', 'Infrastructure & Cloud', 'Product & Strategy', 'Design & Frontend'];

const sortOptions = [
  { value: 'match', label: 'Match Score' },
  { value: 'salary', label: 'Salary (High to Low)' },
  { value: 'growth', label: 'Growth Rate' },
  { value: 'demand', label: 'Market Demand' },
];

const CareerCard = ({ career }) => (
  <Link to={`/recommendations/${career.id}`} className="group">
    <Card className="card-hover h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600">
            <Brain className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold text-dark-50 group-hover:text-primary-400 transition-colors">{career.title}</h3>
            <p className="text-sm text-dark-400">{career.category}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold gradient-text">{career.matchScore}%</div>
          <div className="text-xs text-dark-500">Match Score</div>
        </div>
      </div>

      <p className="text-dark-400 text-sm mb-4 flex-1">{career.description}</p>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-dark-300">Required Skills</span>
          <span className="text-sm text-dark-500">{career.requiredSkills.filter(s => s.match).length}/{career.requiredSkills.length} matched</span>
        </div>
        <Progress value={(career.requiredSkills.filter(s => s.match).length / career.requiredSkills.length) * 100} size="sm" showLabel />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {career.requiredSkills.slice(0, 4).map((skill) => (
          <Badge key={skill.name} variant={skill.match ? 'success' : 'outline'} size="sm">
            {skill.name}
          </Badge>
        ))}
        {career.requiredSkills.length > 4 && (
          <Badge variant="outline" size="sm">+{career.requiredSkills.length - 4} more</Badge>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dark-700">
        <div className="text-center">
          <div className="text-lg font-bold text-dark-50">${career.salary.median.toLocaleString()}</div>
          <div className="text-xs text-dark-500 flex items-center justify-center gap-1">
            <DollarSign className="w-3 h-3" />
            Median
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-dark-50">{career.growth}</div>
          <div className="text-xs text-dark-500 flex items-center justify-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Growth
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-dark-50">{career.demand}</div>
          <div className="text-xs text-dark-500 flex items-center justify-center gap-1">
            <Briefcase className="w-3 h-3" />
            Demand
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-primary-400 group-hover:underline">View Details →</span>
        <ArrowRight className="w-4 h-4 text-dark-500 group-hover:text-primary-400 transition-colors" />
      </div>
    </Card>
  </Link>
);

const FilterPanel = ({ filters, onFilterChange, onClearFilters, hasActiveFilters }) => (
  <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-labelledby="filter-title">
    <div className="absolute inset-0 bg-black/50" onClick={onClearFilters} />
    <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-dark-900 border-l border-dark-700 animate-slide-down">
      <div className="p-4 border-b border-dark-700 flex items-center justify-between">
        <h2 id="filter-title" className="font-semibold text-dark-50">Filters</h2>
        <button onClick={onClearFilters} className="p-1 text-dark-400 hover:text-dark-100" aria-label="Close filters">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-80px)]">
        <div>
          <label className="label">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onFilterChange('category', cat === 'All' ? '' : cat)}
                className={`
                  px-3 py-1.5 text-sm rounded-lg border transition-all
                  ${filters.category === cat || (filters.category === '' && cat === 'All')
                    ? 'bg-primary-500/20 border-primary-500 text-primary-300'
                    : 'bg-dark-800 border-dark-600 text-dark-400 hover:border-primary-500/50'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="label">Sort By</label>
          <Select
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            options={sortOptions}
          />
        </div>
        <div>
          <label className="label">Minimum Match Score</label>
          <Input
            type="range"
            min={0}
            max={100}
            step={5}
            value={filters.minMatch}
            onChange={(e) => onFilterChange('minMatch', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-dark-500 mt-1">{filters.minMatch}%+</p>
        </div>
        {hasActiveFilters && (
          <Button variant="outline" className="w-full" onClick={() => onFilterChange('reset', true)}>
            Clear All Filters
          </Button>
        )}
      </div>
    </div>
  </div>
);

const Recommendations = () => {
  const [filters, setFilters] = useState({
    category: '',
    sort: 'match',
    minMatch: 0,
  });
  const [showFilters, setShowFilters] = useState(false);
  const [filteredCareers, setFilteredCareers] = useState(careerRecommendations);

  const hasActiveFilters = filters.category || filters.minMatch > 0;

  useEffect(() => {
    let result = [...careerRecommendations];

    if (filters.category) {
      result = result.filter((c) => c.category === filters.category);
    }

    if (filters.minMatch > 0) {
      result = result.filter((c) => c.matchScore >= filters.minMatch);
    }

    switch (filters.sort) {
      case 'salary':
        result.sort((a, b) => b.salary.median - a.salary.median);
        break;
      case 'growth':
        result.sort((a, b) => {
          const aGrowth = parseInt(a.growth);
          const bGrowth = parseInt(b.growth);
          return bGrowth - aGrowth;
        });
        break;
      case 'demand':
        const demandOrder = { 'Very High': 3, High: 2, Moderate: 1, Growing: 2 };
        result.sort((a, b) => (demandOrder[b.demand] || 0) - (demandOrder[a.demand] || 0));
        break;
      default:
        result.sort((a, b) => b.matchScore - a.matchScore);
    }

    setFilteredCareers(result);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({ category: '', sort: 'match', minMatch: 0 });
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-dark-50">Career Recommendations</h1>
            <p className="mt-1 text-dark-400">Your personalized career matches based on your assessment</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setShowFilters(true)} className="lg:hidden">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
            <Button variant="ghost" size="sm">
              <ChevronDown className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="hidden lg:block animate-fade-in" style={{ animationDelay: '100ms' }}>
        <Card className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-dark-400" />
              <span className="text-sm font-medium text-dark-300">Filters:</span>
            </div>
            <Select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              options={categories.map(c => ({ value: c === 'All' ? '' : c, label: c }))}
              className="w-48"
            />
            <Select
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              options={sortOptions}
              className="w-56"
            />
            <div className="flex items-center gap-2 flex-1 max-w-xs">
              <span className="text-sm text-dark-500 w-24">Min Match:</span>
              <Input
                type="range"
                min={0}
                max={100}
                step={5}
                value={filters.minMatch}
                onChange={(e) => handleFilterChange('minMatch', parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm font-mono text-dark-400 w-12">{filters.minMatch}%</span>
            </div>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={() => handleFilterChange('reset', true)}>
                <X className="w-4 h-4" />
                Clear
              </Button>
            )}
          </div>
        </Card>
      </div>

      <FilterPanel
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={() => setShowFilters(false)}
        hasActiveFilters={hasActiveFilters}
      />

      <div className="mt-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <p className="text-sm text-dark-500 mb-4">
          Showing {filteredCareers.length} of {careerRecommendations.length} careers
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCareers.map((career) => (
            <CareerCard key={career.id} career={career} />
          ))}
        </div>
        {filteredCareers.length === 0 && (
          <Card className="text-center py-12">
            <Target className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-dark-50">No matches found</h3>
            <p className="mt-2 text-dark-400">Try adjusting your filters to see more results</p>
            <Button variant="outline" className="mt-4" onClick={() => handleFilterChange('reset', true)}>
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Recommendations;