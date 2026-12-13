import { forwardRef } from 'react';

const Badge = forwardRef(({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  dot = false,
  dotColor,
  removable = false,
  onRemove,
  ...props
}, ref) => {
  const variants = {
    default: 'bg-dark-800 text-dark-200 border border-dark-700',
    primary: 'bg-primary-500/15 text-primary-400 border border-primary-500/30',
    success: 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-500 border border-amber-500/30',
    danger: 'bg-red-500/15 text-red-500 border border-red-500/30',
    info: 'bg-blue-500/15 text-blue-500 border border-blue-500/30',
    outline: 'bg-transparent text-dark-400 border border-dark-600',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  return (
    <span
      ref={ref}
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${variants[variant]}
        ${sizes[size]}
        ${removable ? 'pr-1' : ''}
        ${className}
      `}
      {...props}
    >
      {dot && (
        <span
          className={`
            w-1.5 h-1.5 rounded-full
            ${dotColor || (variant === 'default' ? 'bg-dark-400' : 'bg-current')}
          `}
        />
      )}
      {children}
      {removable && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-1 p-0.5 rounded-full hover:bg-black/20 transition-colors"
          aria-label="Remove"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;