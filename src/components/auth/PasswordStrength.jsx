import { Check, Circle } from 'lucide-react';

export const PASSWORD_REQUIREMENTS = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'Uppercase & lowercase letters', test: (p) => /[A-Z]/.test(p) && /[a-z]/.test(p) },
  { label: 'At least one number', test: (p) => /\d/.test(p) },
  { label: 'One special character (!@#$%^&*)', test: (p) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(p) },
];

const getStrengthMeta = (score) => {
  if (score <= 1) {
    return {
      label: 'Weak',
      textClass: 'text-red-400',
      barClass: 'bg-red-500',
    };
  }
  if (score === 2) {
    return {
      label: 'Fair',
      textClass: 'text-amber-400',
      barClass: 'bg-amber-500',
    };
  }
  if (score === 3) {
    return {
      label: 'Good',
      textClass: 'text-primary-400',
      barClass: 'bg-primary-500',
    };
  }
  return {
    label: 'Strong',
    textClass: 'text-emerald-400',
    barClass: 'bg-emerald-500',
  };
};

const PasswordStrength = ({ password = '' }) => {
  if (!password) return null;

  const passedCount = PASSWORD_REQUIREMENTS.filter((req) => req.test(password)).length;
  const meta = getStrengthMeta(passedCount);

  return (
    <div className="rounded-xl border border-dark-700/80 bg-dark-950/50 p-3.5 space-y-3" aria-live="polite">
      <div className="flex items-center justify-between text-xs">
        <span className="text-dark-400 font-medium">Password strength</span>
        <span className={`font-semibold ${meta.textClass}`}>{meta.label}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" role="progressbar" aria-valuenow={passedCount} aria-valuemin={0} aria-valuemax={4} aria-label="Password strength">
        {[1, 2, 3, 4].map((segment) => (
          <div
            key={segment}
            className={`h-1.5 rounded-full transition-colors duration-200 ${
              segment <= passedCount ? meta.barClass : 'bg-dark-700'
            }`}
          />
        ))}
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {PASSWORD_REQUIREMENTS.map((req) => {
          const met = req.test(password);
          return (
            <li key={req.label} className="flex items-center gap-1.5 text-xs">
              {met ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <Circle className="w-3 h-3 text-dark-500 shrink-0" aria-hidden="true" />
              )}
              <span className={met ? 'text-dark-200' : 'text-dark-500'}>{req.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PasswordStrength;
