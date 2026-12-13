import { forwardRef } from 'react';

const Avatar = forwardRef(({
  src,
  alt,
  name,
  size = 'md',
  className = '',
  shape = 'circle',
  status,
  ...props
}, ref) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-2xl',
  };

  const shapes = {
    circle: 'rounded-full',
    square: 'rounded-lg',
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getColorFromName = (name) => {
    if (!name) return 'bg-primary-600';
    const colors = [
      'bg-primary-600',
      'bg-purple-600',
      'bg-blue-600',
      'bg-cyan-600',
      'bg-emerald-600',
      'bg-amber-600',
      'bg-orange-600',
      'bg-rose-600',
      'bg-pink-600',
      'bg-indigo-600',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const statusColors = {
    online: 'bg-emerald-500',
    away: 'bg-amber-500',
    busy: 'bg-red-500',
    offline: 'bg-dark-500',
  };

  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
  };

  return (
    <div ref={ref} className={`relative inline-flex ${className}`} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className={`${sizes[size]} ${shapes[shape]} object-cover ring-2 ring-dark-800`}
        />
      ) : (
        <div
          className={`${sizes[size]} ${shapes[shape]} flex items-center justify-center font-medium text-white ring-2 ring-dark-800 ${getColorFromName(name)}`}
          aria-label={name || 'User avatar'}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span
          className={`
            absolute bottom-0 right-0 border-2 border-dark-950 rounded-full
            ${statusColors[status]}
            ${statusSizes[size]}
          `}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';

export default Avatar;