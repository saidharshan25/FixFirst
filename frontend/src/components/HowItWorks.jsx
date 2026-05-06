import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      ),
      label: "Upload",
      title: "Upload or Describe",
      desc: "Take a clear photo of your broken appliance or type a description of the issue. Our system accepts both inputs simultaneously.",
      color: "#22c55e"
    },
    {
      num: "02",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8v4l3 3"></path>
        </svg>
      ),
      label: "Analyze",
      title: "AI Diagnosis",
      desc: "Our Gemini AI model analyzes your input, identifies the problem, and calculates repair feasibility with a confidence score.",
      color: "#38bdf8"
    },
    {
      num: "03",
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      ),
      label: "Fix",
      title: "Fix or Connect",
      desc: "Get detailed DIY repair steps with cost estimates, or get connected to a nearby certified service center instantly.",
      color: "#a78bfa"
    }
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="hiw-bg"></div>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Simple Process</span>
          <h2 className="section-title">How FixFirst Works</h2>
          <p className="section-sub">Three steps to bring your appliance back to life</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, idx) => (
            <div key={idx} className={`step-card reveal delay-${idx + 1}`}>
              <div className="step-connector-line" style={{ display: idx < steps.length - 1 ? 'block' : 'none' }}></div>
              
              <div className="step-num-badge" style={{ '--step-color': step.color }}>{step.num}</div>
              
              <div className="step-icon-box" style={{ '--step-color': step.color }}>
                {step.icon}
              </div>
              
              <div className="step-label-pill" style={{ '--step-color': step.color }}>{step.label}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .how-it-works {
          padding: 120px 0;
          background: var(--bg-surface);
          position: relative;
          overflow: hidden;
        }
        .hiw-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 50% at 50% 50%, var(--primary-subtle) 0%, transparent 70%);
          pointer-events: none;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
          margin-top: 6rem;
          position: relative;
        }

        .step-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 28px;
          padding: 3rem 2.5rem;
          text-align: center;
          position: relative;
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          overflow: hidden;
        }
        .step-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--step-color), transparent);
          opacity: 0;
          transition: opacity 0.4s;
        }
        .step-card:hover {
          transform: translateY(-10px);
          border-color: var(--step-color);
          box-shadow: var(--shadow-main);
        }
        .step-card:hover::before {
          opacity: 1;
        }

        .step-num-badge {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          font-size: 0.65rem;
          font-weight: 900;
          color: var(--step-color);
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          padding: 0.3rem 0.6rem;
          border-radius: 50px;
          letter-spacing: 0.05em;
          font-family: 'Plus Jakarta Sans', monospace;
        }

        .step-icon-box {
          width: 80px;
          height: 80px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          color: var(--step-color);
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          transition: all 0.4s ease;
          position: relative;
        }
        .step-card:hover .step-icon-box {
          transform: scale(1.1);
          border-color: var(--step-color);
        }

        .step-label-pill {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--step-color);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 0.8rem;
          background: var(--bg-elevated);
          padding: 0.25rem 0.8rem;
          border-radius: 50px;
          border: 1px solid var(--border-color);
        }
        .step-title {
          font-size: 1.4rem;
          font-weight: 800;
          margin-bottom: 1.2rem;
          color: var(--text-main);
          font-family: 'Plus Jakarta Sans', sans-serif;
          letter-spacing: -0.01em;
        }
        .step-desc {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 0.95rem;
        }

        @media (max-width: 900px) {
          .steps-grid { grid-template-columns: 1fr; max-width: 480px; margin-left: auto; margin-right: auto; }
        }
      `}} />
    </section>
  );
};

export default HowItWorks;
