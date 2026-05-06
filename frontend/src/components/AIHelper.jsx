import React, { useState } from 'react';

const AIHelper = ({ showToast }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [problem, setProblem] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const askAI = async () => {
    if (!problem.trim()) {
      showToast("⚠️ Please enter a problem");
      return;
    }

    setIsLoading(true);
    setResponse("🤖 AI is analyzing...");

    try {
      const res = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem })
      });

      if (!res.ok) throw new Error("API connection error");

      const data = await res.json();
      setResponse(data.result || data.reply || "AI could not provide a solution.");
    } catch (err) {
      console.error(err);
      setResponse("❌ Failed to connect to AI server");
      showToast("❌ AI connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`ai-assistant-wrapper ${isOpen ? 'open' : ''}`}>
      {/* Floating Button */}
      <button className={`ai-assistant-btn-v3 ${!isOpen ? 'pulse' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <>
            <div className="ai-btn-icon-v3">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <span className="ai-btn-text-v3">AI Assistant</span>
          </>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="ai-chat-window-v3 reveal">
          <div className="chat-header-v3">
            <div className="ch-info">
              <div className="ch-avatar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
                </svg>
              </div>
              <div className="ch-text">
                <h3>FixFirst AI</h3>
                <div className="online-status"><span className="status-dot"></span> Online</div>
              </div>
            </div>
            <button className="chat-close-btn-v3" onClick={() => setIsOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>

          <div className="chat-body-v3">
            {response ? (
              <div className="message-container-v3">
                <div className="message ai">
                  <div className="msg-content">
                    {isLoading ? (
                      <div className="typing-indicator">
                        <span></span><span></span><span></span>
                      </div>
                    ) : response}
                  </div>
                </div>
                {!isLoading && (
                  <button className="btn btn-outline small-btn-v3" onClick={() => setResponse('')}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                      <polyline points="1 4 1 10 7 10"></polyline>
                      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                    </svg>
                    New Question
                  </button>
                )}
              </div>
            ) : (
              <div className="chat-welcome-v3">
                <div className="welcome-icon-v3">✨</div>
                <p>Hello! Describe your appliance issue and I'll help you diagnose it instantly.</p>
                <div className="suggested-chips">
                  <button onClick={() => setProblem("Washing machine not spinning")} className="s-chip">Washing machine won't spin</button>
                  <button onClick={() => setProblem("AC making loud noise")} className="s-chip">AC loud noise</button>
                </div>
              </div>
            )}
          </div>

          {!response && (
            <div className="chat-footer-v3">
              <div className="input-wrap-v3">
                <textarea 
                  className="chat-input-v3" 
                  placeholder="Type your message..."
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), askAI())}
                ></textarea>
                <button className="chat-send-btn-v3" onClick={askAI} disabled={isLoading || !problem.trim()}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .ai-assistant-wrapper { position: fixed; bottom: 30px; right: 30px; z-index: 1000; }
        .ai-assistant-btn-v3 {
          width: 60px; height: 60px; border-radius: 30px; background: var(--primary);
          border: none; color: white; cursor: pointer; display: flex; align-items: center;
          justify-content: center; box-shadow: var(--shadow-main);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); overflow: hidden;
        }
        .ai-assistant-btn-v3:hover { transform: scale(1.05) translateY(-5px); background: var(--primary-dark); }
        .ai-assistant-btn-v3.pulse { animation: btn-pulse 2s infinite; }
        @keyframes btn-pulse { 0% { box-shadow: 0 0 0 0 var(--primary-glow); } 70% { box-shadow: 0 0 0 15px rgba(46, 125, 50, 0); } 100% { box-shadow: 0 0 0 0 rgba(46, 125, 50, 0); } }

        .ai-btn-text-v3 { font-size: 0.9rem; font-weight: 700; margin-left: 10px; display: none; }
        @media (min-width: 768px) {
          .ai-assistant-btn-v3:not(.open) { width: auto; padding: 0 25px; border-radius: 20px; }
          .ai-btn-text-v3 { display: inline; }
        }

        .ai-chat-window-v3 {
          position: absolute; bottom: 80px; right: 0; width: 380px; max-height: 550px;
          background: var(--bg-card); border-radius: 2rem; border: 1px solid var(--border-color);
          box-shadow: var(--shadow-main); display: flex; flex-direction: column;
          overflow: hidden; animation: chatSlide 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1); transform-origin: bottom right;
          backdrop-filter: blur(20px);
        }
        @keyframes chatSlide { from { transform: scale(0.8) translateY(20px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }

        .chat-header-v3 { padding: 1.5rem; background: var(--primary); color: white; display: flex; justify-content: space-between; align-items: center; }
        .ch-info { display: flex; align-items: center; gap: 1rem; }
        .ch-avatar { width: 40px; height: 40px; background: rgba(255,255,255,0.15); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .ch-text h3 { margin: 0; font-size: 1rem; font-weight: 800; }
        .online-status { font-size: 0.75rem; display: flex; align-items: center; gap: 5px; opacity: 0.9; font-weight: 600; }
        .status-dot { width: 6px; height: 6px; background: #4ade80; border-radius: 50%; }
        .chat-close-btn-v3 { background: none; border: none; color: white; cursor: pointer; opacity: 0.7; transition: 0.2s; }
        .chat-close-btn-v3:hover { opacity: 1; transform: translateY(2px); }

        .chat-body-v3 { flex: 1; padding: 1.5rem; overflow-y: auto; background: var(--bg-body); min-height: 300px; display: flex; flex-direction: column; }
        .message-container-v3 { display: flex; flex-direction: column; gap: 1rem; }
        .message.ai { align-self: flex-start; max-width: 90%; }
        .msg-content { background: var(--bg-card); padding: 1rem 1.2rem; border-radius: 1.2rem 1.2rem 1.2rem 0.2rem; border: 1px solid var(--border-color); font-size: 0.95rem; line-height: 1.6; color: var(--text-main); box-shadow: var(--shadow-main); }

        .typing-indicator { display: flex; gap: 4px; padding: 5px 0; }
        .typing-indicator span { width: 8px; height: 8px; background: var(--text-muted); border-radius: 50%; opacity: 0.4; animation: typing 1s infinite; }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typing { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); opacity: 0.8; } }

        .chat-welcome-v3 { text-align: center; margin-top: 2rem; color: var(--text-muted); }
        .welcome-icon-v3 { font-size: 2.5rem; margin-bottom: 1rem; }
        .welcome-icon-v3 p { font-size: 0.95rem; font-weight: 600; line-height: 1.6; }
        .suggested-chips { display: flex; flex-wrap: wrap; gap: 0.6rem; justify-content: center; margin-top: 1.5rem; }
        .s-chip { background: var(--bg-card); border: 1.5px solid var(--border-color); padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.8rem; font-weight: 700; color: var(--primary); cursor: pointer; transition: 0.2s; }
        .s-chip:hover { border-color: var(--primary); background: var(--primary-subtle); }

        .chat-footer-v3 { padding: 1.2rem; background: var(--bg-card); border-top: 1px solid var(--border-color); }
        .input-wrap-v3 { position: relative; background: var(--bg-elevated); border-radius: 1.2rem; padding: 0.5rem; display: flex; align-items: flex-end; }
        .chat-input-v3 { flex: 1; background: none; border: none; padding: 0.6rem 0.8rem; height: 40px; max-height: 100px; resize: none; font-family: inherit; font-size: 0.9rem; font-weight: 600; outline: none; color: var(--text-main); }
        .chat-send-btn-v3 { width: 40px; height: 40px; background: var(--primary); color: white; border: none; border-radius: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .chat-send-btn-v3:hover:not(:disabled) { background: var(--primary-dark); transform: scale(1.05); }
        .chat-send-btn-v3:disabled { opacity: 0.5; cursor: not-allowed; }

        .small-btn-v3 { padding: 0.5rem 1rem; font-size: 0.8rem; border-radius: 50px; font-weight: 700; align-self: flex-start; margin-top: 0.5rem; display: flex; align-items: center; color: var(--text-main); border: 1px solid var(--border-color); }
      `}} />
    </div>
  );
};

export default AIHelper;
