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
    </div>
  );
};

export default DiagnosingPage;
