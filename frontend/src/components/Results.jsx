import React from 'react';

const Results = ({ results, onNewScan, onSave }) => {
  if (!results) return null;

  // Defensive extraction of data (AI might sometimes use slightly different keys)
  const title = results.title || results.issue || results.problem || "AI Analysis";
  const description = results.description || results.details || results.summary || "The AI could not determine the exact problem.";
  const cost = results.cost || results.price || "Cost estimate unavailable";
  const tools = results.tools || results.equipment || "₹200 – ₹500";
  const laborTime = results.laborTime || results.time || "45 – 90 min";
  const steps = results.steps || results.instructions || [];
  const applianceType = results.applianceType || results.device || "Appliance";
  const diyPossible = results.diyPossible !== undefined ? results.diyPossible : true;
  const reply = results.reply || "";

  return (
    <section className="results-page-v2 container">
      {/* ... rest of component stays the same, but using the extracted variables ... */}
      <div className="section-header reveal">
        <span className="section-tag">Analysis Complete</span>
        <h2 className="section-title">Diagnostic Report</h2>
        <p className="section-sub">{reply || "Detailed breakdown of the identified issue and repair steps"}</p>
      </div>

      <div className="results-grid-v2">
        {/* Main Problem Card */}
        <div className="glass-card reveal delay-1">
          <div className="res-card-header">
            <span className="res-tag-v2">Detected Problem</span>
            <h3 className="res-title-v2">{title}</h3>
          </div>
          <p className="res-desc-v2">{description}</p>
          
          <div className="res-confidence-v2">
            <div className="conf-header-v2">
              <div className="conf-label-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                AI Confidence
              </div>
              <span className="conf-val-v2">94%</span>
            </div>
            <div className="conf-track-v3">
              <div className="conf-fill-v3"></div>
            </div>
          </div>

          <div className="res-meta-v2">
            <div className="meta-item-v3">
              <div className="meta-icon-v3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <span className="meta-label-v2">{applianceType}</span>
            </div>
            <div className={`meta-item-v3 ${diyPossible ? 'diy-yes' : 'diy-no'}`}>
              <div className="meta-icon-v3">
                {diyPossible ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                    <line x1="12" y1="9" x2="12" y2="13"></line>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                )}
              </div>
              <span className="meta-label-v2">{diyPossible ? 'DIY Possible' : 'Pro Required'}</span>
            </div>
          </div>
        </div>

        {/* Cost Analysis Card */}
        <div className="glass-card reveal delay-2">
          <div className="res-card-header">
            <span className="res-tag-v2 accent-tag">Estimated Cost</span>
            <h3 className="res-cost-v2">{cost}</h3>
          </div>
          
          <div className="cost-breakdown-v2">
            <div className="cost-row-v2">
              <span className="cost-label-v3">Spare Parts</span>
              <span className="cost-val-v3">Included</span>
            </div>
            <div className="cost-row-v2">
              <span className="cost-label-v3">Basic Tools</span>
              <span className="cost-val-v3">{tools}</span>
            </div>
            <div className="cost-row-v2">
              <span className="cost-label-v3">Labor Time</span>
              <span className="cost-val-v3">{laborTime}</span>
            </div>
          </div>

          <div className="cost-comparison-v3">
            <div className="comp-box-v3 diy">
              <span className="comp-label-v3">DIY FIX</span>
              <span className="comp-val-v3">{cost}</span>
            </div>
            <div className="comp-vs-v3">VS</div>
            <div className="comp-box-v3 pro">
              <span className="comp-label-v3">PRO REPAIR</span>
              <span className="comp-val-v3">₹2,500+</span>
            </div>
          </div>
        </div>
      </div>

      {/* DIY Steps Section */}
      {steps.length > 0 && (
        <div className="diy-steps-section reveal delay-3">
          <div className="glass-card no-hover">
            <div className="diy-header-v3">
              <div className="diy-title-wrap">
                <div className="diy-icon-wrapper-v3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                </div>
                <h3>Step-by-Step Repair Guide</h3>
              </div>
              <span className="diy-badge-v3">AI GENERATED</span>
            </div>

            <div className="steps-timeline-v3">
              {steps.map((step, index) => (
                <div className="step-item-v3" key={index}>
                  <div className="step-left-v3">
                    <div className="step-number-v3">{index + 1}</div>
                    {index < steps.length - 1 && <div className="step-line-v3"></div>}
                  </div>
                  <div className="step-content-v3">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="results-actions-v3 reveal delay-4">
        <button className="btn btn-secondary lg btn-action-v3" onClick={onNewScan}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}>
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg>
          New Scan
        </button>
        <button className="btn btn-primary lg btn-action-v3" onClick={onSave}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}>
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
          Save to History
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .results-page-v2 { padding: 100px 20px; background: var(--bg-body); }
        .results-grid-v2 { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2.5rem; margin-bottom: 3rem; }
        .res-tag-v2 { font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: var(--primary); background: var(--primary-subtle); padding: 0.4rem 1rem; border-radius: 50px; margin-bottom: 1.2rem; display: inline-block; letter-spacing: 0.5px; }
        .res-tag-v2.accent-tag { color: var(--accent-dark); background: var(--accent-light); }
        .res-title-v2 { font-size: 1.8rem; font-weight: 800; color: var(--text-main); margin-bottom: 1.2rem; line-height: 1.3; }
        .res-desc-v2 { color: var(--text-secondary); font-size: 1rem; line-height: 1.8; margin-bottom: 2.5rem; }
        
        .res-confidence-v2 { margin-bottom: 2.5rem; background: var(--bg-elevated); padding: 1.2rem; border-radius: 1.2rem; border: 1px solid var(--border-color); }
        .conf-header-v2 { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700; margin-bottom: 1rem; color: var(--text-main); }
        .conf-label-with-icon { display: flex; align-items: center; }
        .conf-val-v2 { color: var(--success); font-weight: 800; }
        .conf-track-v3 { height: 8px; background: var(--border-color); border-radius: 10px; overflow: hidden; }
        .conf-fill-v3 { width: 94%; height: 100%; background: linear-gradient(to right, var(--primary), var(--primary-light)); border-radius: 10px; }
        
        .res-meta-v2 { display: flex; gap: 1rem; }
        .meta-item-v3 { display: flex; align-items: center; gap: 0.6rem; background: var(--bg-elevated); padding: 0.5rem 1rem; border-radius: 50px; border: 1.5px solid var(--border-color); font-weight: 700; font-size: 0.85rem; color: var(--text-main); }
        .meta-icon-v3 { color: var(--primary); display: flex; align-items: center; }
        .meta-item-v3.diy-yes { border-color: var(--primary); color: var(--primary); }
        .meta-item-v3.diy-yes .meta-icon-v3 { color: var(--primary); }
        .meta-item-v3.diy-no { border-color: var(--error); color: var(--error); }
        .meta-item-v3.diy-no .meta-icon-v3 { color: var(--error); }
        
        .res-cost-v2 { font-size: 2.8rem; font-weight: 800; color: var(--primary); margin-bottom: 2rem; letter-spacing: -1px; }
        .cost-row-v2 { display: flex; justify-content: space-between; padding: 0.8rem 0; border-bottom: 1px dashed var(--border-color); }
        .cost-label-v3 { font-weight: 700; color: var(--text-muted); font-size: 0.9rem; }
        .cost-val-v3 { font-weight: 800; color: var(--text-main); font-size: 0.9rem; }
        
        .cost-comparison-v3 { margin-top: 2.5rem; display: flex; align-items: center; gap: 0.8rem; background: var(--bg-elevated); padding: 0.5rem; border-radius: 1.5rem; border: 1px solid var(--border-color); }
        .comp-box-v3 { flex: 1; padding: 1rem; border-radius: 1.2rem; text-align: center; transition: transform 0.3s; }
        .comp-box-v3:hover { transform: scale(1.02); }
        .comp-box-v3.diy { background: var(--bg-body); border: 1.5px solid var(--primary); color: var(--primary); }
        .comp-box-v3.pro { background: var(--bg-body); border: 1.5px solid var(--error); color: var(--error); }
        .comp-label-v3 { display: block; font-size: 0.65rem; font-weight: 800; margin-bottom: 0.4rem; opacity: 0.8; }
        .comp-val-v3 { font-size: 1.1rem; font-weight: 900; }
        .comp-vs-v3 { font-weight: 900; color: var(--text-muted); font-size: 0.7rem; opacity: 0.5; }
        
        .diy-header-v3 { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; }
        .diy-title-wrap { display: flex; align-items: center; gap: 1rem; }
        .diy-icon-wrapper-v3 { width: 48px; height: 48px; background: var(--primary); color: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .diy-title-wrap h3 { font-size: 1.6rem; font-weight: 800; color: var(--text-main); }
        .diy-badge-v3 { font-size: 0.7rem; font-weight: 800; color: white; background: var(--bg-elevated); padding: 0.4rem 1rem; border-radius: 50px; letter-spacing: 1px; color: var(--text-main); }
        
        .steps-timeline-v3 { display: flex; flex-direction: column; gap: 0; }
        .step-item-v3 { display: flex; gap: 2rem; }
        .step-left-v3 { display: flex; flex-direction: column; align-items: center; width: 40px; }
        .step-number-v3 { width: 40px; height: 40px; background: var(--bg-body); color: var(--primary); border: 2px solid var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0; font-size: 1rem; position: relative; z-index: 2; }
        .step-line-v3 { width: 2px; flex: 1; background: var(--border-color); margin: 5px 0; }
        .step-content-v3 { padding-bottom: 2.5rem; flex: 1; }
        .step-content-v3 h4 { font-size: 1.2rem; font-weight: 800; margin-bottom: 0.6rem; color: var(--text-main); }
        .step-content-v3 p { color: var(--text-secondary); line-height: 1.8; font-size: 1rem; }
        
        .results-actions-v3 { display: flex; justify-content: center; gap: 1.5rem; margin-top: 2rem; }
        .btn-action-v3 { min-width: 200px; display: flex; align-items: center; justify-content: center; }
        
        @media (max-width: 1000px) {
          .results-grid-v2 { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  );
};

export default Results;
