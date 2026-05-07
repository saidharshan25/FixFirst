import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ currentUser }) => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem('ff_token');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch('http://localhost:3000/api/diagnosis/history', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setHistory(data);
        }
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (!currentUser) return null;

  const getIcon = (appliance) => {
    const type = appliance?.toLowerCase() || '';
    if (type.includes('washing')) return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7"></path>
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M12 5v3"></path>
        <path d="M12 16v3"></path>
      </svg>
    );
    if (type.includes('refrigerator')) return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path>
        <path d="M3 10h18"></path>
        <path d="M10 3v18"></path>
      </svg>
    );
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    );
  };

  const filteredHistory = history.filter(item => {
    const type = item.diyPossible ? 'diy' : 'service';
    const matchesFilter = filter === 'all' || type === filter;
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.applianceType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: history.length,
    diy: history.filter(h => h.diyPossible).length,
    saved: history.reduce((acc, curr) => {
      const match = curr.cost?.match(/\d+/);
      return acc + (match ? parseInt(match[0]) : 0);
    }, 0)
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this diagnosis from your history?")) return;

    try {
      const token = localStorage.getItem('ff_token');
      const response = await fetch(`http://localhost:3000/api/diagnosis/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setHistory(history.filter(item => item._id !== id));
      } else {
        const data = await response.json();
        alert(data.error || "Failed to delete.");
      }
    } catch (error) {
      console.error("Error deleting history item:", error);
      alert("Network error.");
    }
  };

  return (
    <section className="dashboard-section-v3">
      <div className="dash-header-v3 reveal">
        <div className="dash-title-wrap-v3">
          <h2>Dashboard Overview</h2>
          <p>Your repair journey and environmental impact</p>
        </div>
        <button className="btn btn-primary btn-new-scan-v3" onClick={() => navigate('/scan')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          New Analysis
        </button>
      </div>

      {/* Stats Cards */}
      <div className="dash-stats-grid-v3 reveal delay-1">
        <div className="stat-card-v3">
          <div className="stat-icon-v3 blue">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <div className="stat-data-v3">
            <span className="stat-num-v3">{stats.total}</span>
            <span className="stat-label-v3">Total Analyses</span>
          </div>
        </div>
        <div className="stat-card-v3">
          <div className="stat-icon-v3 green">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div className="stat-data-v3">
            <span className="stat-num-v3">{stats.diy}</span>
            <span className="stat-label-v3">DIY Options</span>
          </div>
        </div>
        <div className="stat-card-v3">
          <div className="stat-icon-v3 amber">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div className="stat-data-v3">
            <span className="stat-num-v3">₹{stats.saved.toLocaleString()}</span>
            <span className="stat-label-v3">Est. Min Cost</span>
          </div>
        </div>
        <div className="stat-card-v3">
          <div className="stat-icon-v3 emerald">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 2 8a8 8 0 0 1-7 7.93"></path>
              <path d="M19 11c0 3.87-3.13 7-7 7s-7-3.13-7-7"></path>
            </svg>
          </div>
          <div className="stat-data-v3">
            <span className="stat-num-v3">{stats.total * 4} kg</span>
            <span className="stat-label-v3">e-Waste Saved</span>
          </div>
        </div>
      </div>

      {/* History Table/List */}
      <div className="history-section-v3 reveal delay-2">
        <div className="history-header-v3">
          <h3>Recent History</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="search-box-v3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                placeholder="Search history..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="filter-pill-group">
              <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
              <button className={`filter-pill ${filter === 'diy' ? 'active' : ''}`} onClick={() => setFilter('diy')}>DIY</button>
              <button className={`filter-pill ${filter === 'service' ? 'active' : ''}`} onClick={() => setFilter('service')}>Service</button>
            </div>
          </div>
        </div>

        <div className="history-list-v3">
          {isLoading ? (
             <div className="empty-history-v3"><p>Loading history...</p></div>
          ) : (
            <>
              {filteredHistory.map(item => {
                const type = item.diyPossible ? 'diy' : 'service';
                return (
                  <div className="history-item-v3" key={item._id}>
                    <div className={`hi-icon-v3 ${type}`}>
                      {getIcon(item.applianceType)}
                    </div>
                    <div className="hi-content-v3">
                      <div className="hi-top-v3">
                        <span className="hi-appliance-v3">{item.applianceType}</span>
                        <span className="hi-date-v3">{new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="hi-problem-v3">{item.title}</h4>
                      <p className="hi-summary-v3">{item.reply || item.description}</p>
                      <div className="hi-footer-v3">
                        <div className="hi-tags-wrap">
                          <span className={`hi-tag-v3 ${type}`}>{type.toUpperCase()}</span>
                          <span className="hi-cost-v3">{item.cost}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            className="btn btn-secondary sm" 
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}
                            onClick={() => {
                              if (window.setAnalysisResult) {
                                window.setAnalysisResult(item);
                                navigate('/results');
                              }
                            }}
                          >
                            View Report
                          </button>
                          <button 
                            className="btn btn-secondary sm" 
                            style={{ 
                              padding: '0.4rem 0.8rem', 
                              fontSize: '0.75rem',
                              borderColor: '#fee2e2',
                              color: '#ef4444'
                            }}
                            onClick={(e) => handleDelete(item._id, e)}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              {filteredHistory.length === 0 && (
                <div className="empty-history-v3">
                  <p>No records found matching your search.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .dashboard-section-v3 { display: flex; flex-direction: column; gap: 3rem; }
        .dash-header-v3 { display: flex; justify-content: space-between; align-items: flex-end; }
        .dash-title-wrap-v3 h2 { font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.3rem; }
        .dash-title-wrap-v3 p { color: var(--text-muted); font-size: 0.95rem; font-weight: 600; }
        .btn-new-scan-v3 { padding: 0.8rem 1.5rem; border-radius: 1rem; font-size: 0.9rem; display: flex; align-items: center; color: white; border: none; }

        .dash-stats-grid-v3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
        .stat-card-v3 { 
          background: var(--bg-card); border: 1.5px solid var(--border-color); 
          padding: 1.5rem; border-radius: 1.5rem; display: flex; align-items: center; gap: 1.2rem;
          transition: all 0.3s ease;
        }
        .stat-card-v3:hover { transform: translateY(-5px); border-color: var(--primary); box-shadow: var(--shadow-main); }
        .stat-icon-v3 { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .stat-icon-v3.blue { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .stat-icon-v3.green { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
        .stat-icon-v3.amber { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .stat-icon-v3.emerald { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .stat-num-v3 { display: block; font-size: 1.4rem; font-weight: 800; color: var(--text-main); line-height: 1; margin-bottom: 0.2rem; }
        .stat-label-v3 { font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }

        .history-section-v3 { background: var(--bg-card); border: 1.5px solid var(--border-color); border-radius: 2rem; padding: 2rem; }
        .history-header-v3 { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1.5rem; }
        .history-header-v3 h3 { font-size: 1.2rem; font-weight: 800; color: var(--text-main); }
        
        .search-box-v3 {
          display: flex;
          align-items: center;
          background: var(--bg-elevated);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          padding: 0.4rem 1rem;
          gap: 10px;
          min-width: 250px;
        }
        .search-box-v3 svg { color: var(--text-muted); }
        .search-box-v3 input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-main);
          font-size: 0.85rem;
          font-weight: 600;
          width: 100%;
        }
        .search-box-v3 input::placeholder { color: var(--text-muted); opacity: 0.7; }

        .filter-pill-group { display: flex; background: var(--bg-elevated); padding: 0.3rem; border-radius: 50px; border: 1px solid var(--border-color); }
        .filter-pill { padding: 0.4rem 1.2rem; border-radius: 50px; border: none; background: none; font-size: 0.85rem; font-weight: 700; color: var(--text-muted); cursor: pointer; transition: all 0.2s; }
        .filter-pill.active { background: var(--primary); color: white; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }

        .history-list-v3 { display: flex; flex-direction: column; gap: 1.5rem; }
        .history-item-v3 { display: flex; gap: 1.5rem; padding: 1.5rem; border-radius: 1.2rem; border: 1.5px solid var(--border-color); transition: all 0.3s; background: var(--bg-body); }
        .history-item-v3:hover { border-color: var(--primary); transform: translateX(5px); }
        .hi-icon-v3 { width: 50px; height: 50px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .hi-icon-v3.diy { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
        .hi-icon-v3.service { background: rgba(248, 113, 113, 0.1); color: #f87171; }
        .hi-content-v3 { flex: 1; }
        .hi-top-v3 { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
        .hi-appliance-v3 { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.5px; }
        .hi-date-v3 { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
        .hi-problem-v3 { font-size: 1.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.4rem; }
        .hi-summary-v3 { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 1.2rem; }
        .hi-footer-v3 { display: flex; justify-content: space-between; align-items: center; }
        .hi-tag-v3 { font-size: 0.65rem; font-weight: 800; padding: 0.2rem 0.6rem; border-radius: 4px; }
        .hi-tag-v3.diy { background: var(--primary-subtle); color: var(--primary); }
        .hi-tag-v3.service { background: rgba(248, 113, 113, 0.1); color: #f87171; }
        .hi-cost-v3 { font-size: 0.9rem; font-weight: 800; color: var(--primary); }

        @media (max-width: 600px) {
          .dash-header-v3 { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
          .history-header-v3 { flex-direction: column; align-items: flex-start; gap: 1rem; }
          .history-item-v3 { flex-direction: column; gap: 1rem; }
          .search-box-v3 { width: 100%; min-width: 0; }
        }
      `}} />
    </section>
  );
};

export default Dashboard;
