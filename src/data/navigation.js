export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
];

export const authLinks = [
  { href: '/login', label: 'Sign In', variant: 'ghost' },
  { href: '/signup', label: 'Get Started', variant: 'primary' },
];

export const footerLinks = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/careers', label: 'Careers' },
  ],
  resources: [
    { href: '/blog', label: 'Blog' },
    { href: '/guides', label: 'Guides' },
    { href: '/community', label: 'Community' },
    { href: '/help', label: 'Help Center' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/press', label: 'Press' },
    { href: '/contact', label: 'Contact' },
    { href: '/partners', label: 'Partners' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
    { href: '/security', label: 'Security' },
  ],
};

export const sidebarNav = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/assessment', label: 'Assessment', icon: 'ClipboardList' },
  { href: '/recommendations', label: 'Recommendations', icon: 'Target' },
  { href: '/roadmap', label: 'Roadmap', icon: 'Map' },
  { href: '/profile', label: 'Profile', icon: 'User' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
];

export const userMenuItems = [
  { label: 'Profile', href: '/profile', icon: 'User' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
  { label: 'Billing', href: '/billing', icon: 'CreditCard' },
  { type: 'divider' },
  { label: 'Sign Out', action: 'signout', icon: 'LogOut', variant: 'destructive' },
];