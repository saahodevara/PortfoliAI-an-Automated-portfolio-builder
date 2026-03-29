
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import GalleryPage from './pages/GalleryPage';
import PublishedPortfolioPage from './pages/PublishedPortfolioPage';
import ATSAnalyzerPage from './pages/ATSAnalyzerPage';
import AuthCallbackPage from './pages/AuthCallbackPage';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <Router>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main id="main-content" className="flex-1" tabIndex={-1}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/p/:id" element={<PublishedPortfolioPage />} />
                  <Route path="/ats-analyzer" element={<ATSAnalyzerPage />} />
                  <Route path="/auth/callback" element={<AuthCallbackPage />} />

                  {/* Protected Routes */}
                  <Route
                    path="/builder"
                    element={
                      <ProtectedRoute>
                        <BuilderPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/preview"
                    element={
                      <ProtectedRoute>
                        <PreviewPage />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
            </div>
          </Router>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
