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

      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --primary: #2ecc71;
          --primary-dark: #27ae60;
          --primary-glow: rgba(46, 204, 113, 0.3);
          --success: #2ecc71;
          --error: #e74c3c;
        }

        [data-theme='dark'] {
          --bg-body: #050a0f;
          --bg-elevated: #0f172a;
          --text-main: #f8fafc;
          --text-secondary: #94a3b8;
          --text-muted: #64748b;
          --border-color: rgba(255, 255, 255, 0.1);
          --nav-bg: rgba(5, 10, 15, 0.8);
        }

        [data-theme='light'] {
          --bg-body: #f8fafc;
          --bg-elevated: #ffffff;
          --text-main: #0f172a;
          --text-secondary: #475569;
          --text-muted: #64748b;
          --border-color: rgba(0, 0, 0, 0.1);
          --nav-bg: rgba(248, 250, 252, 0.8);
        }

        body {
          background-color: var(--bg-body);
          color: var(--text-main);
          transition: background-color 0.3s, color 0.3s;
        }

        .toast-v3 {
          position: fixed;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%) translateY(100px);
          z-index: 10001;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0;
        }
        .toast-v3.show {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
        }
        .toast-content-v3 {
          background: var(--bg-elevated);
          color: var(--text-main);
          padding: 1rem 1.5rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          border: 1px solid var(--border-color);
        }
        .toast-icon-v3 {
          width: 24px;
          height: 24px;
          background: var(--success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-msg-v3 {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: -0.2px;
        }
      `}} />
      </div>
    </Router>
  );
}
export default App;
