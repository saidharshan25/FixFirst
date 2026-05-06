import React, { useState, useRef } from 'react';

const ScanIssue = ({ onAnalyze, showToast }) => {
  const [description, setDescription] = useState('');
  const [applianceType, setApplianceType] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const maxChars = 500;

  const handleDescriptionChange = (e) => {
    const val = e.target.value;
    if (val.length <= maxChars) {
      setDescription(val);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      showImagePreview(file);
    }
  };

  const showImagePreview = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      showToast("✨ Image loaded successfully!");
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!applianceType) {
      showToast("⚠️ Please select an appliance type.");
      return;
    }
    
    // Check if at least one diagnostic method is provided
    if (!description.trim() && !imagePreview) {
      showToast("⚠️ Please provide either a photo or a description of the issue.");
      return;
    }

    setIsAnalyzing(true);
    
    // Construct the payload for the backend
    const payload = {
      problem: description.trim() || "See attached image for details.",
      applianceType: applianceType,
      image: imagePreview // This could be null
    };

    try {
      // Forward the payload to ScanPage.jsx
      await onAnalyze(payload);
    } catch (error) {
      console.error(error);
      showToast("❌ Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="scan-section container">
      <div className="section-header reveal">
        <span className="section-tag">Diagnosis Tool</span>
        <h2 className="section-title">Identify the Fault</h2>
        <p className="section-sub">Choose your preferred method to start the analysis</p>
      </div>

      <div className="scan-grid-v2">
        {/* Visual Card */}
        <div className="glass-card reveal delay-1">
          <div className="card-header-v2">
            <div className="icon-badge-v3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
            <h3>Visual Analysis</h3>
          </div>
          <p className="card-hint">Upload a high-quality photo of the damaged part or the appliance model tag.</p>

          <div 
            className={`dropzone-v3 ${imagePreview ? 'has-preview' : ''}`} 
            onClick={() => fileInputRef.current.click()}
          >
            {!imagePreview ? (
              <div className="dz-content">
                <div className="dz-icon-v3">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
                <p>Click to browse files</p>
                <span>Supports JPG, PNG, WEBP</span>
              </div>
            ) : (
              <div className="preview-container-v3">
                <img src={imagePreview} alt="Preview" className="scan-img-preview-v3" />
                <button className="img-remove-btn-v3" onClick={(e) => { e.stopPropagation(); removeImage(); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            )}
          </div>
          <input type="file" ref={fileInputRef} hidden onChange={handleFileChange} accept="image/*" />

          <button className="btn btn-secondary w-full btn-camera-v3" onClick={() => cameraInputRef.current.click()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
            Open Camera
          </button>
          <input type="file" ref={cameraInputRef} hidden capture="environment" onChange={handleFileChange} accept="image/*" />
        </div>

        {/* Text Card */}
        <div className="glass-card reveal delay-2">
          <div className="card-header-v2">
            <div className="icon-badge-v3 accent-blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </div>
            <h3>Symptom Description</h3>
          </div>
          <p className="card-hint">Provide details about noises, smells, or specific behaviors you've noticed.</p>

          <div className="form-group-v3">
            <label className="form-label-v3">Device Type</label>
            <div className="input-with-icon">
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                </svg>
              </div>
              <select className="form-input-v3 select-v3" value={applianceType} onChange={(e) => setApplianceType(e.target.value)}>
                <option value="">Select appliance…</option>
                <option>Washing Machine</option>
                <option>Refrigerator</option>
                <option>Microwave Oven</option>
                <option>Air Conditioner</option>
                <option>Laptop / Computer</option>
                <option>Smartphone</option>
                <option>Other</option>
              </select>
              <div className="select-arrow-v3">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
          </div>

          <div className="form-group-v3" style={{ marginTop: '1.5rem' }}>
            <label className="form-label-v3">What's happening?</label>
            <div className="input-with-icon align-start">
              <div className="input-icon mt-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <textarea 
                className="form-input-v3 textarea-v3" 
                rows="5"
                style={{ resize: 'none' }}
                placeholder="Example: My refrigerator is making a loud clicking sound every 10 minutes..."
                value={description}
                onChange={handleDescriptionChange}
              ></textarea>
            </div>
            <div className="char-counter-v3">{description.length} / {maxChars}</div>
          </div>

          <button className="btn btn-primary w-full btn-submit-v3" onClick={handleSubmit} disabled={isAnalyzing}>
            {isAnalyzing ? (
              <>
                <div className="btn-spinner"></div>
                Running AI Engine...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                Start AI Diagnosis
              </>
            )}
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .scan-section { padding: 100px 20px; background: var(--bg-body); }
        .scan-grid-v2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 3rem; align-items: stretch; }
        .card-header-v2 { display: flex; align-items: center; gap: 1.2rem; margin-bottom: 1.2rem; }
        .icon-badge-v3 { 
          width: 48px; height: 48px; background: var(--primary-subtle); 
          color: var(--primary);
          border-radius: 12px; display: flex; align-items: center; 
          justify-content: center; border: 1px solid var(--border-color);
        }
        .icon-badge-v3.accent-blue {
          background: var(--accent-light);
          color: var(--accent-dark);
        }
        .card-header-v2 h3 { font-size: 1.4rem; font-weight: 800; color: var(--text-main); }
        .card-hint { color: var(--text-muted); margin-bottom: 2rem; font-size: 0.95rem; line-height: 1.6; }
        
        .dropzone-v3 { 
          border: 2px dashed var(--border-color); border-radius: 1.5rem; 
          padding: 3rem 2rem; text-align: center; background: var(--bg-body); 
          margin-bottom: 1.5rem; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        .dropzone-v3:hover { border-color: var(--primary); background: var(--bg-elevated); transform: scale(1.01); }
        .dropzone-v3.has-preview { padding: 0.5rem; border-style: solid; }
        
        .dz-icon-v3 { color: var(--primary); opacity: 0.6; margin-bottom: 1.2rem; }
        .dz-content p { font-weight: 800; color: var(--text-main); margin-bottom: 0.4rem; }
        .dz-content span { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
        
        .preview-container-v3 { position: relative; width: 100%; border-radius: 1.2rem; overflow: hidden; aspect-ratio: 16/10; }
        .scan-img-preview-v3 { width: 100%; height: 100%; object-fit: cover; }
        .img-remove-btn-v3 { 
          position: absolute; top: 12px; right: 12px; background: rgba(239, 68, 68, 0.9); 
          color: white; border: none; border-radius: 50%; width: 32px; height: 32px; 
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
        }
        .img-remove-btn-v3:hover { transform: scale(1.1); background: var(--error); }
        
        .btn-camera-v3 { 
          background: var(--bg-body); border: 1px solid var(--border-color); color: var(--text-main);
          box-shadow: var(--shadow-main);
          margin-top: auto;
        }
        .btn-camera-v3:hover { background: var(--bg-elevated); border-color: var(--primary); }
        
        /* Consistent Form Alignment */
        .form-group-v3 { display: flex; flex-direction: column; gap: 0.6rem; }
        .form-label-v3 { font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-left: 0.2rem; }
        .input-with-icon { position: relative; display: flex; align-items: center; }
        .input-with-icon.align-start { align-items: flex-start; }
        
        .input-icon {
          position: absolute;
          left: 1.2rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          pointer-events: none;
          z-index: 2;
        }
        .input-icon.mt-4 { margin-top: 1.1rem; }
        
        .form-input-v3 {
          width: 100%;
          padding: 1.1rem 1.1rem 1.1rem 3.2rem;
          border-radius: 1.2rem;
          border: 1.5px solid var(--border-color);
          background: var(--bg-body);
          color: var(--text-main);
          font-size: 1rem;
          transition: all 0.3s;
          font-family: inherit;
        }
        .form-input-v3:focus {
          outline: none;
          border-color: var(--primary);
          background: var(--bg-elevated);
          box-shadow: 0 0 0 4px var(--primary-glow);
        }
        
        .select-v3 { appearance: none; cursor: pointer; }
        .select-arrow-v3 { position: absolute; right: 1.2rem; pointer-events: none; color: var(--text-muted); }
        
        .textarea-v3 { min-height: 150px; line-height: 1.6; }
        .char-counter-v3 { text-align: right; font-size: 0.8rem; color: var(--text-muted); margin-top: 0.6rem; font-weight: 600; }
        
        .btn-submit-v3 { 
          margin-top: 1rem; padding: 1.1rem; border-radius: 1.2rem; font-size: 1.1rem; 
          display: flex; align-items: center; justify-content: center; border: none;
        }
        
        .btn-spinner {
          width: 20px; height: 20px; border: 3px solid rgba(255,255,255,0.3);
          border-top-color: white; border-radius: 50%; animation: spin 0.8s linear infinite;
          margin-right: 12px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 600px) {
          .scan-grid-v2 { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  );
};

export default ScanIssue;
