import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = ({ onLogin, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState('login'); // 'login', 'forgot', 'reset'
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/scan';

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      onLogin(data);
      showToast(`Welcome back, ${data.user.name}! 👋`);
      navigate(from, { replace: true });
    } catch (error) {
      showToast(`❌ ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      showToast("OTP sent to your email! 📧");
      setView('reset');
    } catch (error) {
      showToast(`❌ ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      showToast("Password updated! Please login. ✅");
      setView('login');
      setPassword('');
    } catch (error) {
      showToast(`❌ ${error.message}`);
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
          {view === 'login' && (
            <>
              <h2>Welcome Back</h2>
              <p>Sign in to continue to FixFirst</p>
            </>
          )}
          {view === 'forgot' && (
            <>
              <h2>Forgot Password</h2>
              <p>Enter your email to receive an OTP</p>
            </>
          )}
          {view === 'reset' && (
            <>
              <h2>Reset Password</h2>
              <p>Enter the OTP and your new password</p>
            </>
          )}
        </div>
        
        {view === 'login' && (
          <form onSubmit={handleLoginSubmit} className="auth-form-v2">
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
              <div className="label-row">
                <label className="form-label-v3">Password</label>
                <button type="button" onClick={() => setView('forgot')} className="forgot-link-btn">Forgot?</button>
              </div>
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
            <button 
              type="submit" 
              className="btn btn-primary w-full btn-auth"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}

        {view === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="auth-form-v2">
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
            <button 
              type="submit" 
              className="btn btn-primary w-full btn-auth"
              disabled={isLoading}
            >
              {isLoading ? 'Sending OTP...' : 'Send OTP'}
            </button>
            <button type="button" onClick={() => setView('login')} className="back-to-login">
              Back to Login
            </button>
          </form>
        )}

        {view === 'reset' && (
          <form onSubmit={handleResetPassword} className="auth-form-v2">
            <div className="form-group-v3">
              <label className="form-label-v3">OTP Code</label>
              <input 
                type="text" 
                className="form-input-v3" 
                placeholder="123456"
                required 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <div className="form-group-v3">
              <label className="form-label-v3">New Password</label>
              <input 
                type="password" 
                className="form-input-v3" 
                placeholder="••••••••"
                required 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              className="btn btn-primary w-full btn-auth"
              disabled={isLoading}
            >
              {isLoading ? 'Updating...' : 'Update Password'}
            </button>
            <button type="button" onClick={() => setView('login')} className="back-to-login">
              Cancel
            </button>
          </form>
        )}
        
        <p className="auth-footer-v2">
          Don't have an account? <Link to="/signup">Create one here</Link>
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
        .label-row { display: flex; justify-content: space-between; align-items: center; }
        .form-label-v3 { font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-left: 0.2rem; }
        .forgot-link-btn { background: none; border: none; font-size: 0.85rem; color: var(--primary); text-decoration: none; font-weight: 600; cursor: pointer; }
        .back-to-login { background: none; border: none; color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem; cursor: pointer; transition: color 0.3s; }
        .back-to-login:hover { color: var(--primary); }
        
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
        /* For OTP input without icon */
        .form-input-v3:not([type="email"]):not([type="password"]) {
          padding-left: 1.1rem;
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

export default Login;
