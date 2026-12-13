import { forwardRef, useId } from 'react';

const Textarea = forwardRef(({
  label,
  error,
  hint,
  className = '',
  rows = 4,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const baseInputClasses = 'w-full px-4 py-3 bg-dark-900 border border-dark-600 text-dark-100 placeholder-dark-500 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 disabled:opacity-50 disabled:cursor-not-allowed resize-y min-h-[100px]';
  const labelClasses = 'block text-sm font-medium text-dark-300 mb-1.5';
  const errorClasses = 'border-red-500 focus:ring-red-500/50 focus:border-red-500';

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={`
          ${baseInputClasses}
          ${error ? errorClasses : ''}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          error ? errorId : hint ? hintId : undefined
        }
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-dark-500">
          {hint}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;