import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Signup = ({ onLogin, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/scan';

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast("❌ Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Signup failed");
      }

      onLogin(data);
      showToast(`Welcome to FixFirst, ${name}! 🎉`);
      navigate(from, { replace: true });
    } catch (error) {
      showToast(`⚠️ ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page-v2 container">
      <div className="glass-card reveal">
        <div className="auth-header-v2">
          <div className="auth-logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <h2>Create Account</h2>
          <p>Join the community of fixers today</p>
        </div>
        
        <form onSubmit={handleSignupSubmit} className="auth-form-v2">
          <div className="form-group-v3">
            <label className="form-label-v3">Full Name</label>
            <div className="input-with-icon">
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <input 
                type="text" 
                className="form-input-v3" 
                placeholder="John Doe"
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group-v3">
            <label className="form-label-v3">Email Address</label>
            <div className="input-with-icon">
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <input 
                type="email" 
                className="form-input-v3" 
                placeholder="name@example.com"
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group-v3">
            <label className="form-label-v3">Password</label>
            <div className="input-with-icon">
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <input 
                type="password" 
                className="form-input-v3" 
                placeholder="••••••••"
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group-v3">
            <label className="form-label-v3">Confirm Password</label>
            <div className="input-with-icon">
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <input 
                type="password" 
                className="form-input-v3" 
                placeholder="••••••••"
                required 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary w-full btn-auth"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <p className="auth-footer-v2">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .auth-page-v2 {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          min-height: calc(100vh - 80px);
          background: var(--bg-body);
        }
        .auth-page-v2 .glass-card {
          width: 100%;
          max-width: 450px;
          padding: 3rem;
          border-radius: 2.5rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        .auth-header-v2 { margin-bottom: 2.5rem; text-align: center; }
        .auth-logo-icon {
          width: 50px;
          height: 50px;
          background: var(--primary);
          color: white;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          box-shadow: 0 8px 16px var(--primary-glow);
        }
        .auth-header-v2 h2 { font-size: 2rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem; }
        .auth-header-v2 p { color: var(--text-muted); font-size: 1rem; }

        .auth-form-v2 { display: flex; flex-direction: column; gap: 1.2rem; text-align: left; }
        
        .form-group-v3 { display: flex; flex-direction: column; gap: 0.6rem; }
        .form-label-v3 { font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-left: 0.2rem; }
        
        .input-with-icon { position: relative; }
        .input-icon {
          position: absolute;
          left: 1.2rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .form-input-v3 {
          width: 100%;
          padding: 1.1rem 1.1rem 1.1rem 3.2rem;
          border-radius: 1.2rem;
          border: 1.5px solid var(--border-color);
          background: var(--bg-body);
          color: var(--text-main);
          font-size: 1rem;
          transition: all 0.3s;
        }
        .form-input-v3:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 4px var(--primary-glow);
        }
        
        .btn-auth { padding: 1.1rem; border-radius: 1.2rem; font-size: 1.1rem; margin-top: 1rem; border: none; cursor: pointer; transition: all 0.3s; }
        .btn-auth:disabled { opacity: 0.7; cursor: not-allowed; }
        .btn-primary { background: var(--primary); color: white; }
        .w-full { width: 100%; }
        
        .auth-footer-v2 { text-align: center; margin-top: 2rem; font-size: 0.95rem; color: var(--text-muted); }
        .auth-footer-v2 a { color: var(--primary); font-weight: 800; text-decoration: none; }
      `}} />
    </div>
  );
};

export default Signup;
