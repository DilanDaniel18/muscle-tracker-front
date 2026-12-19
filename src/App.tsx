import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/Landing';
import { LoginContainer } from './pages/Login/LoginContainer';
import { OnboardingContainer } from './pages/Onboarding/OnboardingContainer';
import { DashboardContainer } from './pages/Dashboard/DashboardContainer';
import { ExercisesContainer } from './pages/Exercises';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginContainer />} />
        <Route path="/onboarding" element={<OnboardingContainer />} />
        <Route path="/dashboard" element={<DashboardContainer />} />
        <Route path="/exercises" element={<ExercisesContainer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
