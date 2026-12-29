export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/career-recommendations', label: 'Career Paths' },
];

export const authLinks = [
  { href: '/login', label: 'Sign In', variant: 'ghost' },
  { href: '/signup', label: 'Get Started', variant: 'primary' },
];

export const footerLinks = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/career-recommendations', label: 'Career Paths' },
    { href: '/roadmap', label: 'Career Roadmaps' },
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
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/roadmap', label: 'Career Roadmaps', icon: 'Map' },
  { href: '/projects', label: 'Projects', icon: 'FolderGit2' },
  { href: '/smart-tutor', label: 'Smart Tutor', icon: 'Bot' },
  { href: '/profile', label: 'Profile', icon: 'User' },
];

export const userMenuItems = [
  { label: 'Profile', href: '/profile', icon: 'User' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
  { label: 'Billing', href: '/billing', icon: 'CreditCard' },
  { type: 'divider' },
  { label: 'Sign Out', action: 'signout', icon: 'LogOut', variant: 'destructive' },
];