import { forwardRef, useEffect, useState } from 'react';

const Progress = forwardRef(({
  value = 0,
  max = 100,
  className = '',
  showLabel = false,
  label,
  size = 'md',
  color = 'primary',
  ...props
}, ref) => {
  const targetPercentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const colors = {
    primary: 'cp-progress-lime',
    blue: 'bg-primary-400',
    success: 'cp-progress-lime',
    warning: 'bg-amber-400',
    danger: 'bg-red-500',
  };

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
    xl: 'h-5',
  };

  return (
    <div ref={ref} className={className} {...props}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium text-dark-300">
            {label || `${Math.round(targetPercentage)}%`}
          </span>
          {showLabel && (
            <span className="text-sm text-dark-400 font-mono">
              {Math.round(targetPercentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`relative w-full overflow-hidden rounded-full bg-dark-800 border border-dark-700 ${sizes[size]}`}>
        <div
          className={`h-full rounded-full transition-[width] duration-500 ease-out ${colors[color] || colors.primary}`}
          style={{ width: `${mounted ? targetPercentage : 0}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || 'Progress'}
        />
      </div>
    </div>
  );
});

Progress.displayName = 'Progress';

const CircularProgress = forwardRef(({
  value = 0,
  max = 100,
  size = 120,
  strokeWidth = 8,
  className = '',
  showValue = true,
  children,
  color = 'primary',
  ...props
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const colors = {
    primary: 'stroke-[var(--cp-lime)]',
    blue: 'stroke-primary-400',
    success: 'stroke-[var(--cp-lime)]',
    warning: 'stroke-amber-400',
    danger: 'stroke-red-500',
  };

  return (
    <div
      ref={ref}
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          className="text-dark-800"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={`transition-[stroke-dashoffset] duration-600 ease-out ${colors[color] || colors.primary}`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {showValue ? (
          <span className="text-sm font-bold font-mono text-dark-50">{Math.round(percentage)}%</span>
        ) : children ? (
          children
        ) : null}
      </div>
    </div>
  );
});

CircularProgress.displayName = 'CircularProgress';

export { Progress, CircularProgress };
