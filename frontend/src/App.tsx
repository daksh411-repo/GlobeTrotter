import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import LandingPage from './features/dashboard/LandingPage';
import DashboardPage from './features/dashboard/DashboardPage';
import TripDetailsForm from './features/itinerary/TripDetailsForm';
import AddCitiesForm from './features/itinerary/AddCitiesForm';
import ItineraryBuilder from './features/itinerary/ItineraryBuilder';
import AuthPage from './features/auth/AuthPage';
import { AuthProvider, useAuth } from './hooks/useAuth';
import './index.css';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/create-trip" element={<ProtectedRoute><TripDetailsForm /></ProtectedRoute>} />
          <Route path="/add-cities/:tripId" element={<ProtectedRoute><AddCitiesForm /></ProtectedRoute>} />
          <Route path="/itinerary/:tripId" element={<ProtectedRoute><ItineraryBuilder /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
