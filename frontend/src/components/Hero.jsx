import React from 'react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="hero" id="home">
      {/* Animated mesh background */}
      <div className="hero-mesh"></div>
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-grid-lines"></div>

      <div className="container">
        <div className="hero-grid-layout">
          <div className="hero-text-content reveal">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              <span>AI-Powered Repair Assistant</span>
            </div>

            <h1 className="hero-title">
              Fix it <span className="hero-accent">First</span>,<br />
              Replace it <span className="hero-accent-dim">Never.</span>
            </h1>

            <p className="hero-subtitle">
              The world's first AI-powered repair platform. Scan your appliance,
              diagnose the fault, and get step-by-step DIY guides in seconds.
            </p>

            <div className="hero-cta">
              <button onClick={onGetStarted} className="btn btn-primary lg hero-cta-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                Start Free Diagnosis
              </button>
              <a href="#how-it-works" className="btn btn-secondary lg">
                How it Works
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </a>
            </div>

            <div className="hero-stats-row">
              <div className="h-stat">
                <span className="h-stat-val">50K+</span>
                <span className="h-stat-label">Repairs Done</span>
              </div>
              <div className="h-stat-divider"></div>
              <div className="h-stat">
                <span className="h-stat-val">98%</span>
                <span className="h-stat-label">Accuracy Rate</span>
              </div>
              <div className="h-stat-divider"></div>
              <div className="h-stat">
                <span className="h-stat-val">2.1T</span>
                <span className="h-stat-label">CO₂ Saved</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-content reveal delay-2">
            <div className="floating-ui-card">
              <div className="card-top">
                <div className="card-dots">
                  <span style={{ background: '#ff5f57' }}></span>
                  <span style={{ background: '#febc2e' }}></span>
                  <span style={{ background: '#28c840' }}></span>
                </div>
                <div className="card-tag">
                  <span className="card-tag-dot"></span>
                  Analyzing...
                </div>
              </div>
              <div className="card-main">
                <div className="pulse-icon">
                  <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="scanner-svg">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                  <div className="scan-ring-1"></div>
                  <div className="scan-ring-2"></div>
                  <div className="scan-line"></div>
                </div>
                <div className="skeleton-lines">
                  <div className="sk-line"></div>
                  <div className="sk-line mid"></div>
                  <div className="sk-line short"></div>
                </div>
              </div>
              <div className="card-bottom">
                <div className="confidence-meter">
                  <div className="conf-meta">
                    <span className="conf-label">AI Confidence</span>
                    <span className="conf-pct">94%</span>
                  </div>
                  <div className="conf-track">
                    <div className="conf-fill"></div>
                  </div>
                </div>
                <div className="badge-diy">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  DIY Friendly
                </div>
              </div>
            </div>

            {/* Floating mini badges */}
            <div className="hero-float-badge badge-1 reveal delay-3">
              <span>🔧</span>
              <span>Washing Machine</span>
            </div>
            <div className="hero-float-badge badge-2 reveal delay-4">
              <span>⚡</span>
              <span>Fault Detected</span>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 100px 0 80px;
          overflow: hidden;
          background: var(--bg-body);
        }

        /* Background layers */
        .hero-mesh {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 50% -10%, rgba(34, 197, 94, 0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 80%, rgba(56, 189, 248, 0.06) 0%, transparent 60%);
          pointer-events: none;
        }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: orb-pulse 8s ease-in-out infinite;
        }
        .hero-orb-1 {
          width: 500px; height: 500px;
          top: -200px; left: -100px;
          background: radial-gradient(circle, rgba(34, 197, 94, 0.07) 0%, transparent 70%);
        }
        .hero-orb-2 {
          width: 400px; height: 400px;
          bottom: -100px; right: -100px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.07) 0%, transparent 70%);
          animation-delay: -4s;
        }
        @keyframes orb-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        .hero-grid-lines {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(var(--border-color) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-color) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        /* Hero Layout */
        .hero-grid-layout {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 5rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        /* Badge */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--primary-subtle);
          backdrop-filter: blur(10px);
          padding: 0.55rem 1.2rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 700;
          margin-bottom: 2rem;
          border: 1px solid var(--border-color);
          color: var(--primary);
          letter-spacing: 0.02em;
        }
        .badge-dot {
          width: 7px;
          height: 7px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--primary);
          animation: pulse-dot 2s infinite;
          flex-shrink: 0;
        }

        /* Title */
        .hero-title {
          font-size: 4.5rem;
          font-weight: 900;
          line-height: 1.05;
          margin-bottom: 2rem;
          letter-spacing: -0.04em;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: var(--text-main);
        }
        .hero-accent {
          background: linear-gradient(135deg, #22c55e, #4ade80, #38bdf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-accent-dim {
          color: var(--text-secondary);
        }
        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: 540px;
          line-height: 1.8;
        }

        /* CTA */
        .hero-cta {
          display: flex;
          gap: 1.2rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        /* Stats */
        .hero-stats-row {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }
        .h-stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border-color);
        }
        .h-stat-val {
          display: block;
          font-size: 1.8rem;
          font-weight: 900;
          color: var(--text-main);
          letter-spacing: -0.03em;
          font-family: 'Plus Jakarta Sans', sans-serif;
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .h-stat-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* Floating Card */
        .hero-visual-content {
          position: relative;
          display: flex;
          justify-content: flex-end;
        }
        .floating-ui-card {
          background: var(--bg-card);
          backdrop-filter: blur(30px);
          border: 1px solid var(--border-color);
          border-radius: 28px;
          padding: 2.5rem;
          width: 100%;
          max-width: 360px;
          box-shadow: var(--shadow-main);
          transform: perspective(1200px) rotateY(-12deg) rotateX(6deg);
          animation: float-card 8s ease-in-out infinite;
        }
        @keyframes float-card {
          0%, 100% { transform: perspective(1200px) rotateY(-12deg) rotateX(6deg) translateY(0); }
          50% { transform: perspective(1200px) rotateY(-12deg) rotateX(6deg) translateY(-18px); }
        }

        .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .card-dots { display: flex; gap: 7px; }
        .card-dots span { width: 11px; height: 11px; border-radius: 50%; }
        .card-tag {
          font-size: 0.7rem;
          color: var(--primary);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .card-main {
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
        }
        .pulse-icon {
          position: relative;
          width: 110px;
          height: 110px;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .scan-ring-1, .scan-ring-2 {
          position: absolute;
          border-radius: 50%;
          border: 1.5px solid var(--primary-glow);
          animation: ring-pulse 2s ease-out infinite;
        }
        .scan-ring-1 { width: 80px; height: 80px; }
        .scan-ring-2 { width: 110px; height: 110px; animation-delay: -1s; }
        
        .scanner-svg {
          color: var(--primary);
          filter: drop-shadow(0 0 12px var(--primary-glow));
          animation: rotate-slow 12s linear infinite;
          position: relative;
          z-index: 2;
        }

        .sk-line { height: 7px; background: var(--bg-elevated); border-radius: 10px; margin: 10px 0; border-radius: 50px; }
        .sk-line.mid { width: 70%; margin: 10px auto; }
        .sk-line.short { width: 40%; margin: 10px auto; }

        .confidence-meter { margin-bottom: 1.2rem; }
        .conf-meta { display: flex; justify-content: space-between; margin-bottom: 0.6rem; }
        .conf-label { font-size: 0.75rem; color: var(--text-muted); font-weight: 600; }
        .conf-pct { font-size: 0.75rem; color: var(--primary); font-weight: 800; }
        .conf-track { height: 5px; background: var(--bg-elevated); border-radius: 10px; overflow: hidden; }
        .conf-fill {
          width: 94%;
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          border-radius: 10px;
          box-shadow: 0 0 10px var(--primary-glow);
        }

        .badge-diy {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          color: var(--primary);
          font-weight: 800;
          background: var(--primary-subtle);
          padding: 0.4rem 0.8rem;
          border-radius: 50px;
          border: 1px solid var(--border-color);
        }

        /* Floating mini badges */
        .hero-float-badge {
          position: absolute;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          backdrop-filter: blur(20px);
          border-radius: 50px;
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: var(--shadow-main);
          animation: float-badge 5s ease-in-out infinite;
        }
        .badge-1 { bottom: 30px; left: -40px; animation-delay: 0s; }
        .badge-2 { top: 30px; right: -20px; animation-delay: -2.5s; color: var(--primary); border-color: var(--primary-glow); }

        @media (max-width: 960px) {
          .hero-grid-layout { grid-template-columns: 1fr; text-align: center; }
          .hero-text-content { display: flex; flex-direction: column; align-items: center; }
          .hero-cta { justify-content: center; }
          .hero-visual-content { justify-content: center; display: none; }
          .hero-title { font-size: 3rem; }
          .hero-stats-row { justify-content: center; }
        }
      `}} />
    </section>
  );
};

export default Hero;
