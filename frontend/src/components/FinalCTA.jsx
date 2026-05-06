import React from 'react';

const FinalCTA = ({ onGetStarted }) => {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="cta-card reveal">
          <h2 className="cta-title">Ready to fix your first appliance?</h2>
          <p className="cta-subtitle">Join thousands of users who are saving money and the environment every day.</p>
          <div className="cta-btns">
            <button onClick={onGetStarted} className="btn btn-primary lg">Start Your Free Diagnosis</button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .final-cta { padding: 100px 0; }
        .cta-card {
          background: var(--primary);
          background-image: var(--accent-gradient);
          padding: 5rem 2rem;
          border-radius: 3rem;
          text-align: center;
          color: white;
          box-shadow: var(--shadow-main);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .cta-title { font-size: 2.5rem; font-weight: 800; margin-bottom: 1.5rem; }
        .cta-subtitle { font-size: 1.2rem; opacity: 0.9; margin-bottom: 3rem; max-width: 600px; margin-left: auto; margin-right: auto; }
        .cta-btns { display: flex; justify-content: center; }

        @media (max-width: 768px) {
          .cta-title { font-size: 1.8rem; }
          .cta-card { padding: 3rem 1.5rem; }
        }
      `}} />
    </section>
  );
};

export default FinalCTA;
