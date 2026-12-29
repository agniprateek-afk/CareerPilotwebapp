import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Code2,
  Edit3,
  GraduationCap,
  Heart,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { buildInterestList } from '../../services/recommendationEngine';
import {
  DEGREE_OPTIONS,
  FRAMEWORKS_AND_TOOLS,
  INITIAL_ONBOARDING_DATA,
  INTEREST_OPTIONS,
  ONBOARDING_STEPS,
  PROFICIENCY_LEVELS,
  PROGRAMMING_LANGUAGES,
  SEMESTER_OPTIONS,
  TECHNICAL_SKILLS,
  YEAR_OPTIONS,
} from '../../data/onboarding';
import { ChipMultiSelect, OptionCardGroup } from '../../components/onboarding/StepControls';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Badge from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';

const DRAFT_STORAGE_KEY = 'careerpilot_onboarding_draft';

const stepIcons = {
  academic: GraduationCap,
  skills: Code2,
  interests: Heart,
  review: CheckCircle2,
};

const mergeOnboardingData = (user) => {
  let draft = null;
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) draft = JSON.parse(raw);
  } catch {
    draft = null;
  }

  const saved = user?.onboardingData || draft?.data || {};
  const merged = {
    academic: {
      ...INITIAL_ONBOARDING_DATA.academic,
      ...(saved.academic || {}),
      fullName: saved.academic?.fullName || user?.name || '',
    },
    skills: { ...INITIAL_ONBOARDING_DATA.skills, ...(saved.skills || {}) },
    interests: { ...INITIAL_ONBOARDING_DATA.interests, ...(saved.interests || {}) },
  };
  merged.interests.interestList = buildInterestList(merged);
  return merged;
};

const Onboarding = () => {
  const navigate = useNavigate();
  const { user, saveOnboardingProgress, completeOnboarding } = useAuth();

  const [currentStep, setCurrentStep] = useState(() => {
    const maxIdx = ONBOARDING_STEPS.length - 1;
    if (typeof user?.onboardingStep === 'number' && user.onboardingStep >= 0) {
      return Math.min(user.onboardingStep, maxIdx);
    }
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (typeof parsed?.step === 'number' && parsed.step >= 0) {
        return Math.min(parsed.step, maxIdx);
      }
    } catch {
      return 0;
    }
    return 0;
  });

  const [formData, setFormData] = useState(() => mergeOnboardingData(user));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [returnToReview, setReturnToReview] = useState(false);

  const stepMeta = ONBOARDING_STEPS[currentStep];
  const StepIcon = stepIcons[stepMeta.id] || Sparkles;
  const progressValue = Math.round(((currentStep + 1) / ONBOARDING_STEPS.length) * 100);

  // Sync draft to localStorage & AuthContext automatically
  useEffect(() => {
    const payload = {
      ...formData,
      interests: {
        ...formData.interests,
        interestList: buildInterestList(formData),
      },
    };
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ step: currentStep, data: payload })
    );
    saveOnboardingProgress(payload, currentStep);
  }, [formData, currentStep, saveOnboardingProgress]);

  const clearError = (key) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const updateSection = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    clearError(field);
  };

  const toggleArrayField = (section, field, item) => {
    setFormData((prev) => {
      const current = prev[section][field] || [];
      const exists = current.includes(item);
      const nextArray = exists ? current.filter((v) => v !== item) : [...current, item];

      if (section === 'skills') {
        const nextLevels = { ...(prev.skills.proficiencyLevels || {}) };
        if (!exists && !nextLevels[item]) {
          nextLevels[item] = 'Beginner';
        }
        return {
          ...prev,
          skills: {
            ...prev.skills,
            [field]: nextArray,
            proficiencyLevels: nextLevels,
          },
        };
      }

      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: nextArray,
        },
      };
    });
    clearError(field);
    clearError('skillsOverall');
  };

  const setSkillProficiency = (skill, level) => {
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        proficiencyLevels: {
          ...(prev.skills.proficiencyLevels || {}),
          [skill]: level,
        },
      },
    }));
  };

  const allSelectedSkills = Array.from(
    new Set([
      ...formData.skills.programmingLanguages,
      ...formData.skills.technicalSkills,
      ...formData.skills.frameworksAndTools,
    ])
  );

  const validateStep = (stepIndex) => {
    const nextErrors = {};
    const stepId = ONBOARDING_STEPS[stepIndex].id;

    if (stepId === 'academic') {
      const { fullName, degree, branch, currentYear, semester, college } = formData.academic;
      if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
      if (!degree) nextErrors.degree = 'Please select your degree.';
      if (!branch.trim()) nextErrors.branch = 'Please enter your branch or major.';
      if (!currentYear) nextErrors.currentYear = 'Please select your current year.';
      if (!semester) nextErrors.semester = 'Please select your current semester.';
      if (!college.trim()) nextErrors.college = 'College / university name is required.';
    }

    if (stepId === 'skills') {
      if (allSelectedSkills.length === 0) {
        nextErrors.skillsOverall = 'Select at least one language, technical skill, or tool to continue.';
      }
    }

    if (stepId === 'interests') {
      if (formData.interests.selectedInterests.length === 0) {
        nextErrors.selectedInterests = 'Select at least one area of interest.';
      }
      if (
        formData.interests.selectedInterests.includes('Other') &&
        !formData.interests.otherInterest.trim()
      ) {
        nextErrors.otherInterest = 'Please specify your other interest.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validateStep(currentStep)) return;
    setErrors({});
    if (returnToReview) {
      setReturnToReview(false);
      setCurrentStep(ONBOARDING_STEPS.length - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrors({});
    setReturnToReview(false);
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEditFromReview = (stepIndex) => {
    setErrors({});
    setReturnToReview(true);
    setCurrentStep(stepIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDraftClick = () => {
    const payload = {
      ...formData,
      interests: {
        ...formData.interests,
        interestList: buildInterestList(formData),
      },
    };
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ step: currentStep, data: payload })
    );
    saveOnboardingProgress(payload, currentStep);
    setSavedNotice('Progress saved locally');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleSubmitProfile = async () => {
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const payload = {
        ...formData,
        interests: {
          ...formData.interests,
          interestList: buildInterestList(formData),
        },
      };
      completeOnboarding(payload);
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      navigate('/career-recommendations');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 cp-hero-aura"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Progress Header */}
        <div className="mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-400">
                Student Onboarding · Step {currentStep + 1} of {ONBOARDING_STEPS.length}
              </span>
              <h1 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-dark-50">
                {stepMeta.title}
              </h1>
              <p className="mt-1 text-sm text-dark-400">{stepMeta.description}</p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              {savedNotice && (
                <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {savedNotice}
                </span>
              )}
              <Button
                type="button"
                variant="secondary"
                size="sm"
                leftIcon={<BookmarkCheck className="w-4 h-4 text-primary-400" />}
                onClick={handleSaveDraftClick}
              >
                Save Progress
              </Button>
            </div>
          </div>

          <Progress value={progressValue} size="md" showLabel label="Onboarding completion" />

          {/* Stepper Pill Strip */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {ONBOARDING_STEPS.map((s, idx) => {
              const completed = idx < currentStep;
              const active = idx === currentStep;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (idx <= currentStep) {
                      setErrors({});
                      setReturnToReview(false);
                      setCurrentStep(idx);
                    }
                  }}
                  disabled={idx > currentStep}
                  className={`
                    px-3 py-2 rounded-xl border text-center transition-all text-xs font-medium
                    ${active
                      ? 'bg-primary-600/20 border-primary-500 text-primary-300'
                      : completed
                        ? 'bg-dark-900 border-emerald-500/40 text-emerald-400 hover:border-emerald-400 cursor-pointer'
                        : 'bg-dark-900/40 border-dark-700/70 text-dark-500 cursor-not-allowed'
                    }
                  `}
                  title={s.title}
                >
                  <span className="font-mono font-bold mr-1">{s.number}.</span>
                  <span className="hidden sm:inline">{s.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Content Card */}
        <Card variant="elevated" className="gradient-border p-6 sm:p-8 bg-dark-900/95 animate-slide-up">
          <div className="flex items-center gap-3 pb-5 mb-6 border-b border-dark-700">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dark-800 border border-primary-400/35 text-primary-400">
              <StepIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-dark-50">{stepMeta.title}</h2>
              <p className="text-xs text-dark-400">
                {returnToReview
                  ? 'Editing section — click Continue to return to Profile Review.'
                  : stepMeta.description}
              </p>
            </div>
          </div>

          {/* STEP 1: Academic Profile */}
          {stepMeta.id === 'academic' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Full name"
                  value={formData.academic.fullName}
                  onChange={(e) => updateSection('academic', 'fullName', e.target.value)}
                  error={errors.fullName}
                  placeholder="Alex Chen"
                  className="rounded-xl bg-dark-950/60 text-sm"
                />
              </div>

              <Select
                label="Degree"
                value={formData.academic.degree}
                onChange={(e) => updateSection('academic', 'degree', e.target.value)}
                options={DEGREE_OPTIONS}
                placeholder="Select your degree"
                error={errors.degree}
              />

              <Input
                label="Branch / Major"
                value={formData.academic.branch}
                onChange={(e) => updateSection('academic', 'branch', e.target.value)}
                error={errors.branch}
                placeholder="e.g., Computer Science & Engineering"
                className="rounded-xl bg-dark-950/60 text-sm"
              />

              <Select
                label="Current year"
                value={formData.academic.currentYear}
                onChange={(e) => updateSection('academic', 'currentYear', e.target.value)}
                options={YEAR_OPTIONS}
                placeholder="Select current year"
                error={errors.currentYear}
              />

              <Select
                label="Semester"
                value={formData.academic.semester}
                onChange={(e) => updateSection('academic', 'semester', e.target.value)}
                options={SEMESTER_OPTIONS}
                placeholder="Select semester"
                error={errors.semester}
              />

              <div className="sm:col-span-2">
                <Input
                  label="College / University"
                  value={formData.academic.college}
                  onChange={(e) => updateSection('academic', 'college', e.target.value)}
                  error={errors.college}
                  placeholder="e.g., National Institute of Technology / Stanford University"
                  className="rounded-xl bg-dark-950/60 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Current Skills */}
          {stepMeta.id === 'skills' && (
            <div className="space-y-6">
              <ChipMultiSelect
                label="Programming languages"
                hint="Select all languages you have written code in."
                options={PROGRAMMING_LANGUAGES}
                selected={formData.skills.programmingLanguages}
                onToggle={(item) => toggleArrayField('skills', 'programmingLanguages', item)}
              />

              <ChipMultiSelect
                label="Technical skills"
                hint="Core CS fundamentals and engineering concepts you are familiar with."
                options={TECHNICAL_SKILLS}
                selected={formData.skills.technicalSkills}
                onToggle={(item) => toggleArrayField('skills', 'technicalSkills', item)}
              />

              <ChipMultiSelect
                label="Frameworks and tools"
                hint="Libraries, cloud platforms, or developer tools you have used."
                options={FRAMEWORKS_AND_TOOLS}
                selected={formData.skills.frameworksAndTools}
                onToggle={(item) => toggleArrayField('skills', 'frameworksAndTools', item)}
              />

              {errors.skillsOverall && (
                <p className="text-xs font-medium text-red-400" role="alert">
                  {errors.skillsOverall}
                </p>
              )}

              {allSelectedSkills.length > 0 && (
                <div className="rounded-2xl border border-dark-700 bg-dark-950/60 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-dark-100">
                      Set proficiency levels ({allSelectedSkills.length})
                    </h3>
                    <span className="text-xs text-dark-400">Rate your comfort level</span>
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {allSelectedSkills.map((skill) => {
                      const currentLevel = formData.skills.proficiencyLevels[skill] || 'Beginner';
                      return (
                        <div
                          key={skill}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-dark-700/70 bg-dark-900/70 px-3.5 py-2.5"
                        >
                          <span className="text-xs sm:text-sm font-medium text-dark-100">{skill}</span>
                          <div className="flex items-center gap-1.5">
                            {PROFICIENCY_LEVELS.map((level) => (
                              <button
                                key={level}
                                type="button"
                                onClick={() => setSkillProficiency(skill, level)}
                                className={`
                                  px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer
                                  ${currentLevel === level
                                    ? 'cp-btn-primary border-primary-500 font-semibold'
                                    : 'bg-dark-950/60 border-dark-700 text-dark-400 hover:text-dark-100'
                                  }
                                `}
                              >
                                {level}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Interests */}
          {stepMeta.id === 'interests' && (
            <div className="space-y-5">
              <OptionCardGroup
                label="Which domains excite you most? (Select one or more)"
                options={INTEREST_OPTIONS}
                value={formData.interests.selectedInterests}
                onChange={(item) => toggleArrayField('interests', 'selectedInterests', item)}
                multi
                required
                error={errors.selectedInterests}
              />

              {formData.interests.selectedInterests.includes('Other') && (
                <Input
                  label="Specify other interest"
                  value={formData.interests.otherInterest}
                  onChange={(e) => updateSection('interests', 'otherInterest', e.target.value)}
                  error={errors.otherInterest}
                  placeholder="e.g., Robotics, Game Engine Development, Embedded Systems"
                  className="rounded-xl bg-dark-950/60 text-sm"
                />
              )}
            </div>
          )}

          {/* STEP 4: Profile Review */}
          {stepMeta.id === 'review' && (
            <div className="space-y-4">
              {/* Academic Review */}
              <div className="rounded-xl border border-dark-700 bg-dark-950/60 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-dark-50">1. Academic Profile</h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                    onClick={() => handleEditFromReview(0)}
                  >
                    Edit
                  </Button>
                </div>
                <dl className="grid gap-2 sm:grid-cols-2 text-xs sm:text-sm">
                  <div>
                    <dt className="text-dark-400">Full Name</dt>
                    <dd className="font-medium text-dark-100">{formData.academic.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-dark-400">College</dt>
                    <dd className="font-medium text-dark-100">{formData.academic.college}</dd>
                  </div>
                  <div>
                    <dt className="text-dark-400">Degree &amp; Branch</dt>
                    <dd className="font-medium text-dark-100">
                      {formData.academic.degree} · {formData.academic.branch}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-dark-400">Year &amp; Semester</dt>
                    <dd className="font-medium text-dark-100">
                      {formData.academic.currentYear} · {formData.academic.semester}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Skills Review */}
              <div className="rounded-xl border border-dark-700 bg-dark-950/60 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-dark-50">2. Current Skills</h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                    onClick={() => handleEditFromReview(1)}
                  >
                    Edit
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {allSelectedSkills.map((skill) => (
                    <Badge key={skill} variant="primary" size="sm">
                      {skill} · {formData.skills.proficiencyLevels[skill] || 'Beginner'}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Interests Review */}
              <div className="rounded-xl border border-dark-700 bg-dark-950/60 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-dark-50">3. Interests</h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                    onClick={() => handleEditFromReview(2)}
                  >
                    Edit
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.interests.selectedInterests.map((item) => (
                    <Badge key={item} variant="default" size="sm">
                      {item === 'Other' && formData.interests.otherInterest
                        ? `Other: ${formData.interests.otherInterest}`
                        : item}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-primary-500/25 bg-primary-500/8 p-3.5 text-xs text-dark-300">
                Preview mode: Submitting saves your student profile locally in browser storage and generates sample mock career recommendations (no AI or backend API is connected yet).
              </div>
            </div>
          )}

          {/* Step Footer Controls */}
          <div className="mt-8 pt-5 border-t border-dark-700 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={handleBack}
              disabled={currentStep === 0 || submitting}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Back
            </Button>

            {stepMeta.id === 'review' ? (
              <Button
                type="button"
                size="lg"
                loading={submitting}
                onClick={handleSubmitProfile}
                rightIcon={!submitting ? <Sparkles className="w-4 h-4" /> : null}
              >
                {submitting ? 'Generating Recommendations...' : 'Submit Profile & View Matches'}
              </Button>
            ) : (
              <Button
                type="button"
                size="lg"
                onClick={handleContinue}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                {returnToReview ? 'Save & Return to Review' : 'Continue'}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Onboarding;
