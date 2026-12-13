import { BrowserRouter, Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/dashboard/Dashboard';
import Assessment from './pages/assessment/Assessment';
import Recommendations from './pages/recommendations/Recommendations';
import CareerDetail from './pages/recommendations/CareerDetail';
import RoadmapList from './pages/roadmap/RoadmapList';
import RoadmapDetail from './pages/roadmap/RoadmapDetail';
import Onboarding from './pages/onboarding/Onboarding';
import CareerRecommendations from './pages/onboarding/CareerRecommendations';
import RoadmapPlaceholder from './pages/onboarding/RoadmapPlaceholder';
import ExploreCareer from './pages/explore-career/ExploreCareer';
import RoadmapView from './pages/roadmap/RoadmapView';
import './index.css';

const RequireOnboarding = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user && user.onboardingComplete === false) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
};

const OnboardingRoute = () => {
  const { user, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const isEditing = searchParams.get('edit') === '1';

  if (loading) return null;
  if (user && user.onboardingComplete === true && !isEditing) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Onboarding />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/onboarding" element={<OnboardingRoute />} />
              <Route path="/career-recommendations" element={<CareerRecommendations />} />
              <Route path="/explore-career/:careerId" element={<ExploreCareer />} />
              <Route path="/career-roadmap/:careerId" element={<RoadmapView />} />
              <Route path="/roadmap-generator/:careerId" element={<RoadmapPlaceholder />} />
              <Route path="/features" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Features Page</h1></div>} />
              <Route path="/how-it-works" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">How It Works Page</h1></div>} />
              <Route path="/pricing" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Pricing Page</h1></div>} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/recommendations/:id" element={<CareerDetail />} />
              <Route path="/roadmap" element={<RoadmapList />} />
              <Route path="/roadmap/:id" element={<RoadmapDetail />} />
            </Route>

            <Route
              element={
                <RequireOnboarding>
                  <DashboardLayout />
                </RequireOnboarding>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assessment" element={<Assessment />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
