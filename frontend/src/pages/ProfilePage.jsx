import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import Dashboard from '../components/Dashboard';

const ProfilePage = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('history');

  if (!currentUser) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '150px 20px' }}>
        <div className="glass-card reveal" style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Access Denied</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You need to be logged in to view your diagnostic history and profile.</p>
          <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Sign In Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page-v2">
      <div className="container" style={{ padding: '80px 20px' }}>
        <div className="glass-card reveal no-hover profile-card-v3">
          <div className="user-profile-header-v3">
            <div className="user-avatar-v3">
              {currentUser.name ? currentUser.name.substring(0, 1).toUpperCase() : 'U'}
            </div>
            <div className="user-meta-v3">
              <div className="user-title-row">
                <h1>{currentUser.name}</h1>
                <span className="account-type-badge">{currentUser.role || 'Member'}</span>
              </div>
              <p className="user-email-v3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                {currentUser.email}
              </p>
              <div className="badge-row-v3">
                <div className="profile-badge-v3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                  </svg>
                  Eco Fixer
                </div>
                <div className="profile-badge-v3 gold">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    <polyline points="17 6 23 6 23 12"></polyline>
                  </svg>
                  Level 2
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-tabs-v3 reveal delay-1">
          <button 
            className={`profile-tab-btn-v3 ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
              <path d="M12 8v4l3 3"></path>
              <circle cx="12" cy="12" r="9"></circle>
            </svg>
            Diagnosis History
          </button>
          <button 
            className={`profile-tab-btn-v3 ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
            Account Details
          </button>
        </div>

        <div className="tab-content-v2 reveal delay-2">
          {activeTab === 'info' && (
            <div className="glass-card no-hover">
              <h3 className="section-title-sm-v3">Personal Information</h3>
              <div className="info-grid-v3">
                <div className="info-item-v3">
                  <span className="info-label-v3">Full Name</span>
                  <span className="info-value-v3">{currentUser.name}</span>
                </div>
                <div className="info-item-v3">
                  <span className="info-label-v3">Email Address</span>
                  <span className="info-value-v3">{currentUser.email}</span>
                </div>
                <div className="info-item-v3">
                  <span className="info-label-v3">Account Role</span>
                  <span className="info-value-v3" style={{ textTransform: 'capitalize' }}>{currentUser.role || 'User'}</span>
                </div>
                <div className="info-item-v3">
                  <span className="info-label-v3">Member Since</span>
                  <span className="info-value-v3">April 2026</span>
                </div>
              </div>
              <button className="btn btn-secondary btn-edit-v3">Edit Profile</button>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="history-tab-v2">
              <Dashboard currentUser={currentUser} />
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .profile-page-v2 { background: var(--bg-body); min-height: 100vh; }
        .profile-card-v3 { border-radius: 2rem !important; padding: 2.5rem !important; }
        .user-profile-header-v3 { display: flex; align-items: center; gap: 2.5rem; }
        .user-avatar-v3 { 
          width: 100px; height: 100px; background: var(--primary); 
          color: white; border-radius: 2rem; display: flex; align-items: center; 
          justify-content: center; font-size: 3rem; font-weight: 800;
          box-shadow: 0 10px 25px var(--primary-glow);
        }
        .user-meta-v3 { flex: 1; }
        .user-title-row { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.4rem; }
        .user-title-row h1 { font-size: 1.8rem; font-weight: 800; color: var(--text-main); }
        .account-type-badge { background: var(--bg-elevated); color: var(--text-secondary); padding: 0.2rem 0.8rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; border: 1px solid var(--border-color); }
        .user-email-v3 { font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.2rem; display: flex; align-items: center; font-weight: 600; }
        .badge-row-v3 { display: flex; gap: 0.8rem; }
        .profile-badge-v3 { background: var(--primary-subtle); color: var(--primary); padding: 0.3rem 0.8rem; border-radius: 50px; font-weight: 700; font-size: 0.75rem; display: flex; align-items: center; border: 1px solid var(--border-color); }
        .profile-badge-v3.gold { background: #fffbeb; color: #92400e; }
        
        .profile-tabs-v3 { display: flex; gap: 2rem; margin-bottom: 2.5rem; border-bottom: 1.5px solid var(--border-color); }
        .profile-tab-btn-v3 { 
          padding: 1rem 0.5rem; background: none; border: none; 
          font-weight: 700; font-size: 0.95rem; color: var(--text-muted); 
          cursor: pointer; position: relative; transition: all 0.3s;
          display: flex; align-items: center;
        }
        .profile-tab-btn-v3:hover { color: var(--text-main); }
        .profile-tab-btn-v3.active { color: var(--primary); }
        .profile-tab-btn-v3.active::after { 
          content: ''; position: absolute; bottom: -1.5px; left: 0; right: 0; 
          height: 3px; background: var(--primary); border-radius: 10px; 
        }
        
        .section-title-sm-v3 { font-size: 1.2rem; font-weight: 800; margin-bottom: 2rem; color: var(--text-main); }
        .info-grid-v3 { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .info-item-v3 { border-bottom: 1px dashed var(--border-color); padding-bottom: 0.8rem; }
        .info-label-v3 { display: block; font-size: 0.75rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.4rem; letter-spacing: 0.5px; }
        .info-value-v3 { font-size: 1rem; font-weight: 700; color: var(--text-main); }
        .btn-edit-v3 { margin-top: 2rem; padding: 0.8rem 1.5rem; border-radius: 1rem; font-size: 0.9rem; color: var(--text-main); }
        
        @media (max-width: 768px) {
          .user-profile-header-v3 { flex-direction: column; text-align: center; gap: 1.5rem; }
          .user-title-row { justify-content: center; }
          .user-email-v3 { justify-content: center; }
          .badge-row-v3 { justify-content: center; }
          .info-grid-v3 { grid-template-columns: 1fr; }
          .profile-tabs-v3 { gap: 1rem; overflow-x: auto; padding-bottom: 0; }
          .profile-tab-btn-v3 { white-space: nowrap; }
        }
      `}} />
    </div>
  );
};

export default ProfilePage;
