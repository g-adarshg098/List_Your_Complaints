import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { PortalLayout } from './components/layout/PortalLayout';
import { Login } from './routes/Login';
import { Register } from './routes/Register';

// University Routes
import { UniversityHome } from './routes/university/UniversityHome';
import { AssignedChallenges } from './routes/university/AssignedChallenges';
import { MyProjects } from './routes/university/MyProjects';
import { ProjectDetail } from './routes/university/ProjectDetail';

// Industry Routes
import { IndustryHome } from './routes/industry/IndustryHome';
import { BrowseOpportunities } from './routes/industry/BrowseOpportunities';
import { MyCollaborations } from './routes/industry/MyCollaborations';

// Citizen Routes
import { CitizenHome } from './routes/citizen/CitizenHome';
import { SubmitChallenge } from './routes/citizen/SubmitChallenge';

// Admin Routes
import { AdminHome } from './routes/admin/AdminHome';
import { ChallengeQueue } from './routes/admin/ChallengeQueue';
import { AnalyticsDashboard } from './routes/admin/AnalyticsDashboard';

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
          <Routes>
            {/* Public Authentication & Registration Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<RootRedirect />} />

          {/* Authenticated Layout for All Roles */}
          <Route element={<PortalLayout />}>
            {/* University Portal Routes */}
            <Route path="/university/home" element={<UniversityHome />} />
            <Route path="/university/assigned-challenges" element={<AssignedChallenges />} />
            <Route path="/university/projects" element={<MyProjects />} />
            <Route path="/university/project-detail" element={<ProjectDetail />} />

            {/* Industry Portal Routes */}
            <Route path="/industry/home" element={<IndustryHome />} />
            <Route path="/industry/opportunities" element={<BrowseOpportunities />} />
            <Route path="/industry/collaborations" element={<MyCollaborations />} />

            {/* Citizen Portal Routes */}
            <Route path="/citizen/home" element={<CitizenHome />} />
            <Route path="/citizen/submit-challenge" element={<SubmitChallenge />} />

            {/* Admin Governance Routes */}
            <Route path="/admin/home" element={<AdminHome />} />
            <Route path="/admin/challenge-queue" element={<ChallengeQueue />} />
            <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </DataProvider>
  </AuthProvider>
);
};

export default App;
