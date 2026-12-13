# CareerPilot

AI-powered career guidance platform for college students. A modern, premium SaaS interface built with React, Vite, and Tailwind CSS.

## Features

- **Landing Page** - Hero section, features, how it works, stats, and footer
- **Authentication** - Login and signup forms with validation
- **Dashboard** - Overview with career matches, skill progress, roadmap preview, and activity
- **Career Assessment** - Multi-step form covering education, technical skills, interests, and preferences
- **Career Recommendations** - Filterable, sortable career cards with match scores and details
- **Learning Roadmaps** - Phased learning paths with skills, projects, and progress tracking
- **Dark Theme** - Premium near-black backgrounds with purple/violet accents
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Mock Data** - All data is mocked for frontend development

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **JavaScript (ESM)** - No TypeScript for simplicity

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components (Button, Input, Card, etc.)
│   ├── layout/       # Layout components (Navbar, Sidebar, Footer)
│   └── forms/        # Form-specific components
├── pages/
│   ├── auth/         # Login, Signup
│   ├── dashboard/    # Dashboard
│   ├── assessment/   # Career Assessment
│   ├── recommendations/ # Career Recommendations & Detail
│   └── roadmap/      # Learning Roadmap List & Detail
├── layouts/          # Page layouts (Public, Dashboard)
├── data/             # Mock data (navigation, features, careers, user, etc.)
├── context/          # React Context (Auth)
├── hooks/            # Custom hooks
└── main.jsx          # App entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | Login page |
| `/signup` | Signup page |
| `/dashboard` | User dashboard (protected) |
| `/assessment` | Career assessment (protected) |
| `/recommendations` | Career recommendations list |
| `/recommendations/:id` | Career detail page |
| `/roadmap` | Learning roadmaps list |
| `/roadmap/:id` | Roadmap detail page |

## Mock Authentication

The app uses mock authentication stored in `localStorage`. No backend required.

- **Login**: Any email/password works (min 8 chars for password)
- **Signup**: Creates a mock user profile
- **Session**: Persists across refreshes via localStorage

## Design System

### Colors

- **Primary**: Purple/violet scale (500: #a855f7, 600: #9333ea)
- **Dark**: Near-black scale (950: #020617, 900: #0f172a, 800: #1e293b)

### Components

All UI components are in `src/components/ui/` with consistent styling:
- `Button` - Primary, secondary, ghost, outline, destructive variants
- `Input` / `Textarea` / `Select` - Form inputs with validation states
- `Card` - Content containers with hover variants
- `Progress` / `CircularProgress` - Progress indicators
- `Badge` - Status labels with variants
- `Avatar` - User avatars with initials fallback

## Development Notes

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation links in `src/data/navigation.js`

### Adding New Components

1. Create component in `src/components/ui/` or appropriate folder
2. Follow existing patterns (forwardRef, className props, accessibility)
3. Export from component file

### Mock Data

All data is in `src/data/`:
- `navigation.js` - Nav links, sidebar, user menu
- `features.js` - Landing page features, steps, stats
- `assessment.js` - Assessment steps and fields
- `careers.js` - Career recommendations data
- `roadmaps.js` - Learning roadmap phases
- `user.js` - Mock user profile and progress

## Build & Deploy

```bash
# Production build
npm run build

# Output in dist/ folder
# Deploy to Vercel, Netlify, or any static host
```

## Important Notes

⚠️ **This is a frontend-only prototype.** The following are NOT implemented:
- Real authentication (uses mock localStorage)
- Backend API integration
- AI/ML career matching (uses static mock data)
- Real-time features
- Database persistence
- Payment processing

All data is mocked for demonstration purposes only.

## License

MIT License - feel free to use for learning or as a starting point.