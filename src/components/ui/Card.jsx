import { forwardRef } from 'react';

const Card = forwardRef(({
  children,
  className = '',
  variant = 'default',
  hover = false,
  ...props
}, ref) => {
  const variants = {
    default: 'bg-dark-900/90 border border-dark-700 shadow-sm',
    elevated: 'bg-dark-900 border border-dark-700 shadow-xl shadow-primary-500/10',
    outlined: 'bg-transparent border border-dark-600',
    glass: 'bg-dark-900/80 backdrop-blur-xl border border-dark-700/70',
  };

  return (
    <div
      ref={ref}
      className={`
        rounded-2xl p-6 transition-all duration-300
        ${variants[variant]}
        ${hover ? 'hover:border-primary-500/40 hover:bg-dark-900 hover:shadow-xl hover:shadow-primary-500/10' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

const CardHeader = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={className} {...props}>
    {children}
  </div>
));
CardHeader.displayName = 'CardHeader';

const CardTitle = forwardRef(({ children, className = '', ...props }, ref) => (
  <h3 ref={ref} className={`text-lg font-semibold text-dark-50 ${className}`} {...props}>
    {children}
  </h3>
));
CardTitle.displayName = 'CardTitle';

const CardDescription = forwardRef(({ children, className = '', ...props }, ref) => (
  <p ref={ref} className={`mt-1 text-sm text-dark-400 ${className}`} {...props}>
    {children}
  </p>
));
CardDescription.displayName = 'CardDescription';

const CardContent = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`mt-4 ${className}`} {...props}>
    {children}
  </div>
));
CardContent.displayName = 'CardContent';

const CardFooter = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`mt-4 flex items-center gap-3 ${className}`} {...props}>
    {children}
  </div>
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };