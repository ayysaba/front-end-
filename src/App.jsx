import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import SpaceBackground from './components/SpaceBackground';
import CustomCursor from './components/CustomCursor';
import HomePage from './pages/HomePage';
import ProfessionDetailPage from './pages/ProfessionDetailPage';
import AiNavigatorPage from './pages/AiNavigatorPage';
import RoadmapPage from './pages/RoadmapPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col bg-slate-950 text-slate-100">
          <SpaceBackground />
          <CustomCursor />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/professions/:slug" element={<ProfessionDetailPage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route
                  path="/ai-navigator"
                  element={
                    <ProtectedRoute>
                      <AiNavigatorPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/roadmap"
                  element={
                    <ProtectedRoute>
                      <RoadmapPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
