import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Loader2, Save } from 'lucide-react';
import { assessmentSteps, skillLevels } from '../../data/assessment';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Select from '../../components/ui/Select';
import { Card } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { getIcon } from '../../components/ui/IconMap';

const SkillRating = ({ skills, values, onChange, disabled }) => (
  <div className="space-y-3" role="group" aria-label="Skill ratings">
    {skills.map((skill) => (
      <div key={skill} className="flex items-center gap-4">
        <span className="w-40 text-sm text-dark-300">{skill}</span>
        <div className="flex-1 flex items-center gap-2">
          {skillLevels.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => !disabled && onChange(skill, level.value)}
              disabled={disabled}
              className={`
                flex-1 h-8 rounded-lg border-2 text-sm font-medium transition-all duration-200
                ${values[skill] === level.value
                  ? 'cp-btn-primary border-primary-500 font-semibold'
                  : 'bg-dark-800 border-dark-600 text-dark-400 hover:border-primary-500/50 hover:text-primary-400'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              aria-pressed={values[skill] === level.value}
              aria-label={`${skill}: ${level.label}`}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const MultiSelect = ({ options, value, onChange, label, maxSelections, disabled, required }) => (
  <div>
    <label className="label">{label}{required && <span className="text-red-400 ml-1">*</span>}</label>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => !disabled && onChange(option.value)}
          disabled={disabled}
          className={`
            px-3 py-1.5 text-sm rounded-lg border transition-all duration-200
            ${value.includes(option.value)
              ? 'bg-primary-500/20 border-primary-500 text-primary-300'
              : 'bg-dark-800 border-dark-600 text-dark-400 hover:border-primary-500/50 hover:text-dark-100'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          aria-pressed={value.includes(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
    {maxSelections && (
      <p className="mt-1 text-xs text-dark-500">
        {value.length}/{maxSelections} selected
      </p>
    )}
  </div>
);

const RadioGroup = ({ options, value, onChange, label, required, disabled }) => (
  <div>
    <label className="label">{label}{required && <span className="text-red-400 ml-1">*</span>}</label>
    <div className="space-y-2">
      {options.map((option) => (
        <label key={option.value} className="flex items-center gap-3 cursor-pointer">
          <input
            type="radio"
            name={label}
            value={option.value}
            checked={value === option.value}
            onChange={() => !disabled && onChange(option.value)}
            disabled={disabled}
            className="w-4 h-4 text-primary-500 border-dark-600 bg-dark-800 focus:ring-primary-500"
          />
          <span className="text-sm text-dark-300">{option.label}</span>
        </label>
      ))}
    </div>
  </div>
);

const Assessment = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const step = assessmentSteps[currentStep];
  const Icon = getIcon(step.icon);
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === assessmentSteps.length - 1;
  const progress = ((currentStep + 1) / assessmentSteps.length) * 100;

  const handleChange = useCallback((field, value) => {
    setFormData((prev) => {
      const stepData = prev[step.id] || {};
      return { ...prev, [step.id]: { ...stepData, [field]: value } };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }, [step.id, errors]);

  const handleMultiSelectChange = useCallback((field, optionValue) => {
    setFormData((prev) => {
      const stepData = prev[step.id] || {};
      const current = stepData[field] || [];
      const updated = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue];
      return { ...prev, [step.id]: { ...stepData, [field]: updated } };
    });
  }, [step.id]);

  const handleSkillChange = useCallback((skill, level) => {
    setFormData((prev) => {
      const stepData = prev[step.id] || {};
      const skills = stepData.technicalSkills || {};
      return { ...prev, [step.id]: { ...stepData, technicalSkills: { ...skills, [skill]: level } } };
    });
  }, [step.id]);

  const validateStep = () => {
    const stepData = formData[step.id] || {};
    const newErrors = {};

    step.fields.forEach((field) => {
      const value = stepData[field.name];
      if (field.required) {
        if (field.type === 'skills') {
          const skills = value || {};
          const hasAny = Object.values(skills).some((v) => v > 0);
          if (!hasAny) newErrors[field.name] = 'Rate at least one skill';
        } else if (field.type === 'multi-select') {
          if (!value || value.length === 0) newErrors[field.name] = 'Select at least one option';
        } else if (!value || (typeof value === 'string' && !value.trim())) {
          newErrors[field.name] = `${field.label} is required`;
        }
      }
      if (field.maxSelections && value && value.length > field.maxSelections) {
        newErrors[field.name] = `Maximum ${field.maxSelections} selections allowed`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (isLastStep) {
        handleSubmit();
      } else {
        setCurrentStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;

    setSaving(true);
    try {
      const completeData = {};
      Object.entries(formData).forEach(([stepId, data]) => {
        Object.assign(completeData, data);
      });
      await updateUser({
        assessmentComplete: true,
        assessmentData: completeData,
      });
      setSaved(true);
      setTimeout(() => navigate('/recommendations'), 1500);
    } catch (err) {
      console.error('Failed to save assessment:', err);
    } finally {
      setSaving(false);
    }
  };

  const saveProgress = async () => {
    setSaving(true);
    try {
      const completeData = {};
      Object.entries(formData).forEach(([stepId, data]) => {
        Object.assign(completeData, data);
      });
      await updateUser({ assessmentData: completeData });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const renderField = (field) => {
    const stepData = formData[step.id] || {};
    const value = stepData[field.name];
    const error = errors[field.name];

    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <Input
            key={field.name}
            label={field.label}
            type={field.type}
            value={value || ''}
            onChange={(e) => handleChange(field.name, field.type === 'number' ? parseInt(e.target.value) || '' : e.target.value)}
            onBlur={() => validateStep()}
            error={error}
            placeholder={field.placeholder}
            required={field.required}
            min={field.min}
            max={field.max}
          />
        );
      case 'textarea':
        return (
          <Textarea
            key={field.name}
            label={field.label}
            value={value || ''}
            onChange={(e) => handleChange(field.name, e.target.value)}
            onBlur={() => validateStep()}
            error={error}
            placeholder={field.placeholder}
            rows={field.rows}
            required={field.required}
          />
        );
      case 'select':
        return (
          <Select
            key={field.name}
            label={field.label}
            options={field.options}
            value={value || ''}
            onChange={(e) => handleChange(field.name, e.target.value)}
            onBlur={() => validateStep()}
            error={error}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case 'skills':
        return (
          <div key={field.name}>
            <label className="label">{field.label}</label>
            <SkillRating
              skills={field.skills}
              values={value || {}}
              onChange={handleSkillChange}
            />
            {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
          </div>
        );
      case 'multi-select':
        return (
          <MultiSelect
            key={field.name}
            options={field.options}
            value={value || []}
            onChange={(opt) => handleMultiSelectChange(field.name, opt)}
            label={field.label}
            maxSelections={field.maxSelections}
            required={field.required}
          />
        );
      case 'radio':
        return (
          <RadioGroup
            key={field.name}
            options={field.options}
            value={value || ''}
            onChange={(val) => handleChange(field.name, val)}
            label={field.label}
            required={field.required}
          />
        );
      default:
        return null;
    }
  };

  if (saved) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <Card className="w-full max-w-md text-center animate-scale-in">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 mx-auto mb-4">
            <Check className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-dark-50">Assessment Complete!</h2>
          <p className="mt-2 text-dark-400">Your profile has been updated. Redirecting to recommendations...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      <div className="px-6 lg:px-8 py-4 border-b border-dark-700">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-lg font-semibold text-dark-50">Career Assessment</h1>
              <p className="text-sm text-dark-400">Step {currentStep + 1} of {assessmentSteps.length}: {step.title}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={saveProgress} disabled={saving}>
              <Save className="w-4 h-4" />
              Save Progress
            </Button>
          </div>
          <Progress value={progress} showLabel size="lg" />
        </div>
      </div>

      <div className="flex-1 px-6 lg:px-8 py-8 overflow-y-auto">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              {assessmentSteps.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <div className={`
                    flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium
                    ${i < currentStep ? 'cp-btn-primary font-semibold' : i === currentStep ? 'bg-primary-500/20 text-primary-400 border border-primary-500' : 'bg-dark-800 text-dark-500 border border-dark-600'}
                  `}>
                    {i < currentStep ? <Check className="w-5 h-5" /> : s.number}
                  </div>
                  {i < assessmentSteps.length - 1 && (
                    <div className={`
                        h-0.5 w-12 mx-2
                        ${i < currentStep ? 'bg-primary-500' : 'bg-dark-700'}
                      `} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Card className="animate-slide-up">
            <div className="mb-6 pb-4 border-b border-dark-700">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600">
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-dark-50">{step.title}</h2>
                  <p className="text-dark-400">{step.description}</p>
                </div>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-6">
              {step.fields.map((field) => renderField(field))}

              <div className="flex items-center justify-between pt-4 border-t border-dark-700">
                {!isFirstStep && (
                  <Button type="button" variant="secondary" onClick={handleBack}>
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>
                )}
                <div className="flex items-center gap-3">
                  {isLastStep ? (
                    <Button type="submit" loading={saving}>
                      Complete Assessment
                      <Loader2 className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button type="submit">
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Assessment;