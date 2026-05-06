import React, { useState, useEffect } from 'react';

const DiagnosingPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    "Identifying appliance type...",
    "Searching for common failures...",
    "Calculating repair costs...",
    "Generating DIY guide..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="diagnosing-page">
      <div className="scan-bg-effect"></div>
      
      <div className="diagnosing-content container">
        <div className="ai-loader-container">
          <div className="ai-loader-v3">
            <div className="loader-ring-outer"></div>
            <div className="loader-ring-inner"></div>
            <div className="loader-core">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="diag-text-header reveal">
          <h2 className="diag-title">AI Engine at Work</h2>
          <p className="diag-subtitle">We're analyzing your data using Grok AI</p>
        </div>
        
        <div className="diagnosing-steps-v3 reveal delay-2">
          {steps.map((step, idx) => (
            <div key={idx} className={`diag-step-v3 ${idx === activeStep ? 'active' : ''} ${idx < activeStep ? 'completed' : ''}`}>
              <div className="step-status-icon">
                {idx < activeStep ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : idx === activeStep ? (
                  <div className="step-dot-pulse"></div>
                ) : (
                  <div className="step-dot"></div>
                )}
              </div>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className="loading-bar-container reveal delay-3">
          <div className="loading-bar-fill" style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .diagnosing-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: var(--bg-body);
          color: var(--text-main);
          overflow: hidden;
        }
        
        .scan-bg-effect {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(var(--primary-subtle) 1px, transparent 1px),
                      linear-gradient(90deg, var(--primary-subtle) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: scan-scroll 20s linear infinite;
        }
        @keyframes scan-scroll {
          from { background-position: 0 0; }
          to { background-position: 0 500px; }
        }

        .diagnosing-content {
          position: relative;
          z-index: 2;
          max-width: 500px;
          text-align: center;
        }

        .ai-loader-container { margin-bottom: 3rem; display: flex; justify-content: center; }
        .ai-loader-v3 {
          position: relative;
          width: 150px;
          height: 150px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loader-ring-outer {
          position: absolute;
          width: 100%; height: 100%;
          border: 2px solid var(--primary-subtle);
          border-top: 2px solid var(--primary);
          border-radius: 50%;
          animation: spin 2s linear infinite;
        }
        .loader-ring-inner {
          position: absolute;
          width: 75%; height: 75%;
          border: 2px solid var(--accent-light);
          border-bottom: 2px solid var(--accent);
          border-radius: 50%;
          animation: spin-reverse 1.5s linear infinite;
        }
        .loader-core {
          width: 50%; height: 50%;
          background: var(--primary-subtle);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: var(--primary);
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes spin-reverse { 0% { transform: rotate(360deg); } 100% { transform: rotate(0deg); } }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px var(--primary-glow); transform: scale(1); }
          50% { box-shadow: 0 0 40px var(--primary-glow); transform: scale(1.05); }
        }

        .diag-title { font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem; letter-spacing: -1px; }
        .diag-subtitle { color: var(--text-muted); font-size: 1rem; margin-bottom: 3rem; }

        .diagnosing-steps-v3 { text-align: left; margin-bottom: 3rem; }
        .diag-step-v3 {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin-bottom: 1.2rem;
          color: var(--text-muted);
          font-weight: 600;
          transition: all 0.3s;
        }
        .diag-step-v3.active { color: var(--text-main); transform: translateX(10px); }
        .diag-step-v3.completed { color: var(--primary); }

        .step-status-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; }
        .step-dot { width: 6px; height: 6px; background: var(--border-color); border-radius: 50%; }
        .step-dot-pulse {
          width: 8px; height: 8px; background: var(--primary); border-radius: 50%;
          box-shadow: 0 0 10px var(--primary);
          animation: dot-pulse 1s infinite;
        }

        .loading-bar-container {
          width: 100%; height: 6px; background: var(--bg-elevated);
          border-radius: 10px; overflow: hidden;
        }
        .loading-bar-fill {
          height: 100%; background: linear-gradient(to right, var(--primary), var(--accent));
          transition: width 0.5s ease;
        }
      `}} />
    </div>
  );
};

export default DiagnosingPage;
