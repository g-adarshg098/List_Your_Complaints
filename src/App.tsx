import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { PortalLayout } from './components/layout/PortalLayout';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Lazy-loaded Public Routes
const Login = lazy(() => import('./routes/Login').then((m) => ({ default: m.Login })));
const Register = lazy(() => import('./routes/Register').then((m) => ({ default: m.Register })));

// Lazy-loaded University Routes
const UniversityHome = lazy(() => import('./routes/university/UniversityHome').then((m) => ({ default: m.UniversityHome })));
const AssignedChallenges = lazy(() => import('./routes/university/AssignedChallenges').then((m) => ({ default: m.AssignedChallenges })));
const MyProjects = lazy(() => import('./routes/university/MyProjects').then((m) => ({ default: m.MyProjects })));
const ProjectDetail = lazy(() => import('./routes/university/ProjectDetail').then((m) => ({ default: m.ProjectDetail })));

// Lazy-loaded Industry Routes
const IndustryHome = lazy(() => import('./routes/industry/IndustryHome').then((m) => ({ default: m.IndustryHome })));
const BrowseOpportunities = lazy(() => import('./routes/industry/BrowseOpportunities').then((m) => ({ default: m.BrowseOpportunities })));
const MyCollaborations = lazy(() => import('./routes/industry/MyCollaborations').then((m) => ({ default: m.MyCollaborations })));

// Lazy-loaded Citizen Routes
const CitizenHome = lazy(() => import('./routes/citizen/CitizenHome').then((m) => ({ default: m.CitizenHome })));
const SubmitChallenge = lazy(() => import('./routes/citizen/SubmitChallenge').then((m) => ({ default: m.SubmitChallenge })));

// Lazy-loaded Admin Routes
const AdminHome = lazy(() => import('./routes/admin/AdminHome').then((m) => ({ default: m.AdminHome })));
const ChallengeQueue = lazy(() => import('./routes/admin/ChallengeQueue').then((m) => ({ default: m.ChallengeQueue })));
const AnalyticsDashboard = lazy(() => import('./routes/admin/AnalyticsDashboard').then((m) => ({ default: m.AnalyticsDashboard })));

const RouteLoadingSpinner: React.FC = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F3EF]">
    <div className="relative w-12 h-12">
      <div className="w-12 h-12 rounded-full border-2 border-[#4A6741]/20 border-t-[#4A6741] animate-spin" />
    </div>
    <span className="font-mono text-xs text-[#6B7B5E] mt-4 uppercase tracking-widest font-bold">
      Loading SocioSync Protocol...
    </span>
  </div>
);

const RootRedirect: React.FC = () => {
  const { role, isAuthenticated, getHomeRouteForRole } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={getHomeRouteForRole(role)} replace />;
  }
  return <Navigate to="/login" replace />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Suspense fallback={<RouteLoadingSpinner />}>
            <Routes>
              {/* Public Authentication & Registration Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<RootRedirect />} />

              {/* Authenticated Layout for All Roles */}
              <Route
                element={
                  <ProtectedRoute>
                    <PortalLayout />
                  </ProtectedRoute>
                }
              >
                {/* University Portal Routes */}
                <Route element={<ProtectedRoute allowedRoles={['university']} />}>
                  <Route path="/university/home" element={<UniversityHome />} />
                  <Route path="/university/assigned-challenges" element={<AssignedChallenges />} />
                  <Route path="/university/projects" element={<MyProjects />} />
                  <Route path="/university/project-detail" element={<ProjectDetail />} />
                </Route>

                {/* Industry Portal Routes */}
                <Route element={<ProtectedRoute allowedRoles={['industry']} />}>
                  <Route path="/industry/home" element={<IndustryHome />} />
                  <Route path="/industry/opportunities" element={<BrowseOpportunities />} />
                  <Route path="/industry/collaborations" element={<MyCollaborations />} />
                </Route>

                {/* Citizen Portal Routes */}
                <Route element={<ProtectedRoute allowedRoles={['citizen']} />}>
                  <Route path="/citizen/home" element={<CitizenHome />} />
                  <Route path="/citizen/submit-challenge" element={<SubmitChallenge />} />
                </Route>

                {/* Admin Governance Routes */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                  <Route path="/admin/home" element={<AdminHome />} />
                  <Route path="/admin/challenge-queue" element={<ChallengeQueue />} />
                  <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
                </Route>
              </Route>

              {/* Catch-all fallback */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
