import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-v3">
              <div className="footer-logo-icon-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                </svg>
              </div>
              <span>Fix<span className="logo-accent">First</span></span>
            </div>
            <p className="footer-tagline">The AI-powered repair platform for a sustainable future. Repair before you replace.</p>
            <div className="footer-social-v3">
              <a href="#" className="social-link-v3" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="social-link-v3" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="social-link-v3" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/scan">Scan Issue</Link></li>
              <li><Link to="/profile">User Profile</Link></li>
              <li><Link to="/login">Login / Signup</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Safety Guides</a></li>
              <li><a href="#">Spare Parts</a></li>
              <li><a href="#">Contact Support</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Eco-Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 FixFirst AI Repair Platform. Empowering sustainable living.</p>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .footer { background: var(--bg-surface); color: var(--text-main); }
        .footer-logo-v3 { display: flex; align-items: center; gap: 10px; font-size: 1.4rem; font-weight: 800; margin-bottom: 1.2rem; color: var(--text-main); }
        .footer-logo-icon-bg { width: 32px; height: 32px; background: var(--primary); color: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
        .footer-tagline { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 2rem; max-width: 280px; line-height: 1.6; }
        
        .footer-social-v3 { display: flex; gap: 1rem; }
        .social-link-v3 { 
          width: 40px; height: 40px; border-radius: 50%; background: var(--bg-elevated); 
          display: flex; align-items: center; justify-content: center; color: var(--text-main);
          transition: all 0.3s; border: 1px solid var(--border-color);
        }
        .social-link-v3:hover { background: var(--primary); transform: translateY(-3px); border-color: var(--primary); color: white; }
        
        .footer-col-title { color: var(--text-main); font-size: 1rem; font-weight: 700; margin-bottom: 1.5rem; position: relative; padding-bottom: 10px; }
        .footer-col-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 30px; height: 2px; background: var(--primary); }
        
        .footer-links { list-style: none; }
        .footer-links li { margin-bottom: 1rem; }
        .footer-links a { color: var(--text-secondary); text-decoration: none; font-size: 0.9rem; transition: all 0.3s; font-weight: 500; }
        .footer-links a:hover { color: var(--primary); padding-left: 5px; }
        
        .footer-bottom { border-top: 1px solid var(--border-color); padding: 2rem 0; text-align: center; color: var(--text-muted); font-size: 0.85rem; font-weight: 600; }
      `}} />
    </footer>
  );
};

export default Footer;
