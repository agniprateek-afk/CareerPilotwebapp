import { Check } from 'lucide-react';

export const ChipMultiSelect = ({
  label,
  hint,
  options = [],
  selected = [],
  onToggle,
  error,
  required = false,
}) => (
  <div>
    {label && (
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="text-sm font-medium text-dark-200">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
        {selected.length > 0 && (
          <span className="text-xs font-mono text-primary-400">{selected.length} selected</span>
        )}
      </div>
    )}
    {hint && <p className="text-xs text-dark-400 mb-2.5">{hint}</p>}

    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const value = typeof option === 'string' ? option : option.value;
        const text = typeof option === 'string' ? option : option.label;
        const isSelected = selected.includes(value);

        return (
          <button
            key={value}
            type="button"
            onClick={() => onToggle(value)}
            aria-pressed={isSelected}
            className={`
              inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium
              transition-all duration-150 cursor-pointer
              ${isSelected
                ? 'bg-primary-500/20 border-primary-500 text-primary-200 shadow-sm shadow-primary-500/15'
                : 'bg-dark-950/60 border-dark-700 text-dark-300 hover:border-primary-500/50 hover:text-dark-50'
              }
            `}
          >
            {isSelected && <Check className="w-3.5 h-3.5 text-primary-400 shrink-0" aria-hidden="true" />}
            <span>{text}</span>
          </button>
        );
      })}
    </div>

    {error && (
      <p className="mt-2 text-xs font-medium text-red-400" role="alert">
        {error}
      </p>
    )}
  </div>
);

export const OptionCardGroup = ({
  label,
  options = [],
  value,
  onChange,
  multi = false,
  error,
  required = false,
  columns = 'sm:grid-cols-2',
}) => {
  const isSelected = (optVal) =>
    multi ? Array.isArray(value) && value.includes(optVal) : value === optVal;

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-dark-200 mb-2.5">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}

      <div className={`grid grid-cols-1 ${columns} gap-3`}>
        {options.map((option) => {
          const optValue = typeof option === 'string' ? option : option.value;
          const optLabel = typeof option === 'string' ? option : option.label;
          const optHint = typeof option === 'string' ? null : option.hint;
          const active = isSelected(optValue);

          return (
            <button
              key={optValue}
              type="button"
              onClick={() => onChange(optValue)}
              aria-pressed={active}
              className={`
                text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer
                flex items-start justify-between gap-3
                ${active
                  ? 'bg-primary-500/15 border-primary-500 shadow-md shadow-primary-500/10'
                  : 'bg-dark-950/50 border-dark-700 hover:border-primary-500/45 hover:bg-dark-900/80'
                }
              `}
            >
              <div>
                <p className={`text-sm font-semibold ${active ? 'text-dark-50' : 'text-dark-200'}`}>
                  {optLabel}
                </p>
                {optHint && (
                  <p className="mt-1 text-xs text-dark-400 leading-relaxed">{optHint}</p>
                )}
              </div>
              <div
                className={`
                  mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors
                  ${active
                    ? 'cp-btn-primary border-primary-500 font-semibold'
                    : 'border-dark-600 bg-dark-900'
                  }
                `}
              >
                {active && <Check className="w-3 h-3" aria-hidden="true" />}
              </div>
            </button>
          );
        })}
      </div>

      {error && (
        <p className="mt-2 text-xs font-medium text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
