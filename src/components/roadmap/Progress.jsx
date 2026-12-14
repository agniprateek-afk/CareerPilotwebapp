import { forwardRef } from 'react';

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
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const colors = {
        primary: 'bg-primary-500',
        success: 'bg-emerald-500',
        warning: 'bg-amber-500',
        danger: 'bg-red-500',
    };

    const sizes = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
        xl: 'h-6',
    };

    return (
        <div ref={ref} className={className} {...props}>
            {(showLabel || label) && (
                <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-dark-300">{label || `${Math.round(percentage)}%`}</span>
                    {showLabel && <span className="text-sm text-dark-500 font-mono">{Math.round(percentage)}%</span>}
                </div>
            )}
            <div className={`relative w-full overflow-hidden rounded-full bg-dark-800 border border-dark-700 ${sizes[size]}`}>
                <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${colors[color]}`}
                    style={{ width: `${percentage}%` }}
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
        primary: 'stroke-primary-500',
        success: 'stroke-emerald-500',
        warning: 'stroke-amber-500',
        danger: 'stroke-red-500',
    };

    return (
        <div ref={ref} className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }} {...props}>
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
                    className={`transition-[stroke-dashoffset] duration-700 ease-out ${colors[color]}`}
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