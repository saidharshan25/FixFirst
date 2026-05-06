import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ currentUser, onLogout, theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      className={`navbar ${isVisible ? 'nav-visible' : 'nav-hidden'} ${scrolled ? 'nav-scrolled' : ''}`}
      id="navbar"
    >
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <div className="logo-icon-bg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <span className="logo-text">Fix<span className="logo-accent">First</span></span>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-links" id="navLinks">
          <li><Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link></li>
          <li><Link to="/scan" className={`nav-link ${location.pathname === '/scan' ? 'active' : ''}`}>Scan Issue</Link></li>

          <li className="theme-toggle-li">
            <button onClick={toggleTheme} className="theme-toggle-btn" title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
          </li>

          {!currentUser ? (
            <>
              <li><Link to="/login" id="loginNav" className="nav-link">Login</Link></li>
              <li><Link to="/signup" id="registerNav" className="nav-link nav-btn-solid">Get Started</Link></li>
            </>
          ) : (
            <li className="profile-nav-item">
              <Link to="/profile" className="nav-profile-btn">
                <div className="profile-avatar-sm">
                  {currentUser.name ? currentUser.name[0].toUpperCase() : 'U'}
                </div>
                <span className="profile-name">{currentUser.name.split(' ')[0]}</span>
              </Link>
              <button onClick={onLogout} className="logout-btn" title="Logout">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            </li>
          )}
        </ul>

        {/* Hamburger */}
        <div className="nav-actions-mobile">
          <button onClick={toggleTheme} className="theme-toggle-btn mobile-theme-btn">
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
          <button className="hamburger" id="hamburger" aria-label="Toggle navigation" onClick={toggleMobileMenu}>
            <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <ul className="mobile-links">
          <li><Link to="/" className="mobile-link" onClick={closeMobileMenu}>Home</Link></li>
          <li><Link to="/scan" className="mobile-link" onClick={closeMobileMenu}>Scan Issue</Link></li>
          {!currentUser ? (
            <>
              <li><Link to="/login" className="mobile-link" onClick={closeMobileMenu}>Login</Link></li>
              <li><Link to="/signup" className="mobile-link mobile-link-primary" onClick={closeMobileMenu}>Get Started</Link></li>
            </>
          ) : (
            <>
              <li><Link to="/profile" className="mobile-link" onClick={closeMobileMenu}>Profile</Link></li>
              <li><button onClick={() => { onLogout(); closeMobileMenu(); }} className="mobile-link logout-mobile">Logout</button></li>
            </>
          )}
        </ul>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .navbar {
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
          background: var(--nav-bg);
          backdrop-filter: blur(10px);
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          border-bottom: 1px solid var(--border-color);
        }
        .nav-hidden { transform: translateY(-100%); }
        .nav-visible { transform: translateY(0); }
        .nav-scrolled {
          background: var(--bg-elevated) !important;
          box-shadow: 0 1px 30px rgba(0, 0, 0, 0.1);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.8rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          text-decoration: none;
          color: var(--text-main);
        }

        .logo-icon-bg {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px var(--primary-glow);
          flex-shrink: 0;
        }

        .logo-text {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.4rem;
          font-weight: 900;
          letter-spacing: -0.03em;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          list-style: none;
        }

        .nav-link {
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 600;
          transition: color 0.3s;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--primary);
        }

        .nav-btn-solid {
          background: var(--primary);
          color: white !important;
          padding: 0.6rem 1.2rem;
          border-radius: 50px;
          box-shadow: 0 4px 15px var(--primary-glow);
        }

        .theme-toggle-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--text-main);
          cursor: pointer;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .theme-toggle-btn:hover {
          background: var(--bg-elevated);
          border-color: var(--primary);
          color: var(--primary);
        }

        .profile-nav-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .nav-profile-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: var(--bg-elevated);
          padding: 0.35rem 0.8rem 0.35rem 0.35rem;
          border-radius: 50px;
          text-decoration: none;
          color: var(--text-main);
          font-weight: 700;
          font-size: 0.85rem;
          transition: all 0.3s ease;
          border: 1px solid var(--border-color);
        }
        .nav-profile-btn:hover {
          background: rgba(46, 204, 113, 0.08);
          border-color: rgba(46, 204, 113, 0.3);
          color: var(--primary);
        }
        .profile-avatar-sm {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 800;
        }
        .logout-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          cursor: pointer;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .logout-btn:hover {
          background: rgba(231, 76, 60, 0.1);
          border-color: rgba(231, 76, 60, 0.3);
          color: var(--error);
        }

        .nav-actions-mobile {
          display: none;
          align-items: center;
          gap: 1rem;
        }

        /* Hamburger */
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        .bar {
          width: 22px;
          height: 2px;
          background: var(--text-main);
          border-radius: 2px;
          transition: all 0.3s ease;
          display: block;
        }
        .bar.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .bar.open:nth-child(2) { opacity: 0; }
        .bar.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile Menu */
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg-body);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .mobile-menu.open {
          max-height: 400px;
        }
        .mobile-links {
          list-style: none;
          padding: 1.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .mobile-link {
          display: block;
          padding: 0.75rem 1rem;
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 600;
          border-radius: 12px;
          transition: all 0.2s;
          font-size: 0.95rem;
        }
        .mobile-link:hover {
          color: var(--text-main);
          background: var(--bg-elevated);
        }
        .mobile-link-primary {
          color: var(--primary) !important;
        }
        .logout-mobile {
          color: var(--error) !important;
          background: none;
          border: none;
          text-align: left;
          width: 100%;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 768px) {
          .nav-links { display: none; }
          .nav-actions-mobile { display: flex; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
