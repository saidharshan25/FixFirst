import React from 'react';

const Features = () => {
  const features = [
    {
      title: "Visual Recognition",
      desc: "Our AI identifies thousands of appliance models and parts from a single photo.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      )
    },
    {
      title: "Cost Estimation",
      desc: "Get real-time estimates for spare parts and professional labor in your area.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      )
    },
    {
      title: "Sustainability Tracking",
      desc: "See the direct environmental impact of your choice to repair instead of replace.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8h-5.07A5.5 5.5 0 0 0 11 20z"></path>
          <path d="M11 20c-1.4 0-2.5-1.1-2.5-2.5S9.6 15 11 15s2.5 1.1 2.5 2.5S12.4 20 11 20z"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="features-section container" id="features">
      <div className="section-header reveal">
        <span className="section-tag">Core Capabilities</span>
        <h2 className="section-title">Everything you need<br />to fix anything.</h2>
      </div>

      <div className="features-grid">
        {features.map((f, i) => (
          <div className={`glass-card reveal delay-${i + 1}`} key={i}>
            <div className="feature-icon-v3">
              {f.icon}
            </div>
            <h3 className="feature-title-v3">{f.title}</h3>
            <p className="feature-desc-v3">{f.desc}</p>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .features-section { padding: 100px 20px; }
        .features-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
          gap: 2.5rem; 
        }
        .feature-icon-v3 {
          width: 54px; height: 54px; background: var(--primary-subtle);
          color: var(--primary); border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 1.5rem; border: 1px solid var(--border-color);
        }
        .feature-title-v3 { font-size: 1.4rem; font-weight: 800; color: var(--text-main); margin-bottom: 1rem; }
        .feature-desc-v3 { color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; }
      `}} />
    </section>
  );
};

export default Features;
