import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ScanPage from './pages/ScanPage';
import DiagnosingPage from './pages/DiagnosingPage';
import ResultsPage from './pages/ResultsPage';
import ProfilePage from './pages/ProfilePage';
import AIHelper from './components/AIHelper';
import Footer from './components/Footer';

const ProtectedRoute = ({ children, currentUser }) => {
  const location = useLocation();
  if (!currentUser && !localStorage.getItem('ff_token')) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState({ message: '', show: false });
  const [analysisResult, setAnalysisResult] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem('ff_theme') || 'dark');

  // Expose setAnalysisResult to window for history viewing
  useEffect(() => {
    window.setAnalysisResult = setAnalysisResult;
    return () => { delete window.setAnalysisResult; };
  }, []);

  useEffect(() => {
    // Apply theme
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ff_theme', theme);
  }, [theme]);

  useEffect(() => {
    // Load current user from localStorage (Token based)
    const token = localStorage.getItem('ff_token');
    const storedUser = localStorage.getItem('ff_user');
    
    if (token && storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      // Optionally verify token with backend
      fetch('http://localhost:3000/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => {
        if (!res.ok) {
          handleLogout();
        }
      })
      .catch(() => {
        // If server is down, we still keep the local state but maybe show a warning
      });
    }
  }, []);

  const handleLogin = (data) => {
    setCurrentUser(data.user);
    localStorage.setItem('ff_token', data.token);
    localStorage.setItem('ff_user', JSON.stringify(data.user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ff_token');
    localStorage.removeItem('ff_user');
    showToast("You have been logged out.");
  };

  const showToast = (message) => {
    setToast({ message, show: true });
    setTimeout(() => {
      setToast({ message: '', show: false });
    }, 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <div className={`App ${theme}-theme`}>
        <Navbar 
          currentUser={currentUser} 
          onLogout={handleLogout} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} showToast={showToast} />} />
            <Route path="/signup" element={<Signup onLogin={handleLogin} showToast={showToast} />} />
            <Route path="/scan" element={
              <ProtectedRoute currentUser={currentUser}>
                <ScanPage setAnalysisResult={setAnalysisResult} showToast={showToast} />
              </ProtectedRoute>
            } />
            <Route path="/diagnosing" element={
              <ProtectedRoute currentUser={currentUser}>
                <DiagnosingPage />
              </ProtectedRoute>
            } />
            <Route path="/results" element={
              <ProtectedRoute currentUser={currentUser}>
                <ResultsPage results={analysisResult} showToast={showToast} />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute currentUser={currentUser}>
                <ProfilePage currentUser={currentUser} onUpdateUser={handleLogin} showToast={showToast} />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <AIHelper showToast={showToast} />
        <Footer />

        {/* Toast Notification */}
        {toast.show && (
          <div className="toast-v3 show">
            <div className="toast-content-v3">
              <div className="toast-icon-v3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="toast-msg-v3">{toast.message}</span>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}
export default App;
