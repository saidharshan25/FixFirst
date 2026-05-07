import React, { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import Dashboard from '../components/Dashboard';

const ProfilePage = ({ currentUser, onUpdateUser, showToast }) => {
  const [activeTab, setActiveTab] = useState('history');
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || ''
      });
    }
  }, [currentUser]);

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('ff_token');
      const response = await fetch('http://localhost:3000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        onUpdateUser({ user: data.user, token });
        setIsEditing(false);
        if (showToast) showToast("Profile updated successfully!");
      } else {
        if (showToast) showToast(data.error || "Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      if (showToast) showToast("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      if (showToast) showToast("New passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('ff_token');
      const response = await fetch('http://localhost:3000/api/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        if (showToast) showToast("Password updated successfully ✅");
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setIsChangingPassword(false);
      } else {
        if (showToast) showToast(data.error || "Failed to update password.");
      }
    } catch (error) {
      console.error("Error updating password:", error);
      if (showToast) showToast("Network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("WARNING: This will permanently delete your account and all diagnosis history. This action cannot be undone. Are you sure?")) {
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('ff_token');
      const response = await fetch('http://localhost:3000/api/auth/account', {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        localStorage.removeItem('ff_token');
        localStorage.removeItem('ff_user');
        window.location.href = '/';
      } else {
        const data = await response.json();
        if (showToast) showToast(data.error || "Failed to delete account.");
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      if (showToast) showToast("Network error.");
    } finally {
      setLoading(false);
    }
  };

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
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            Personal Info & Security
          </button>
        </div>

        <div className="tab-content-v2 reveal delay-2">
          {activeTab === 'info' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="glass-card no-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <h3 className="section-title-sm-v3" style={{ margin: 0 }}>Personal Information</h3>
                  {!isEditing ? (
                    <button onClick={() => setIsEditing(true)} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                      Edit Details
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => setIsEditing(false)} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: 'transparent' }}>
                        Cancel
                      </button>
                      <button onClick={handleSave} disabled={loading} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                        {loading ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  )}
                </div>

                <div className="info-grid-v3">
                  <div className="info-item-v3">
                    <span className="info-label-v3">Full Name</span>
                    {isEditing ? (
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        className="edit-input-v3"
                      />
                    ) : (
                      <span className="info-value-v3">{currentUser.name}</span>
                    )}
                  </div>
                  <div className="info-item-v3">
                    <span className="info-label-v3">Email Address</span>
                    {isEditing ? (
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        className="edit-input-v3"
                      />
                    ) : (
                      <span className="info-value-v3">{currentUser.email}</span>
                    )}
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
              </div>

              <div className="glass-card no-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isChangingPassword ? '2rem' : '0' }}>
                  <h3 className="section-title-sm-v3" style={{ margin: 0 }}>Account Security</h3>
                  {!isChangingPassword && (
                    <button 
                      onClick={() => setIsChangingPassword(true)} 
                      className="btn btn-secondary" 
                      style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                    >
                      Change Password
                    </button>
                  )}
                </div>

                {isChangingPassword ? (
                  <form onSubmit={updatePassword} style={{ maxWidth: '400px' }}>
                    <div className="info-item-v3" style={{ border: 'none', marginBottom: '1.5rem' }}>
                      <span className="info-label-v3">Current Password</span>
                      <input 
                        type="password" 
                        name="currentPassword" 
                        value={passwordData.currentPassword} 
                        onChange={handlePasswordChange} 
                        className="edit-input-v3"
                        required
                      />
                    </div>
                    <div className="info-item-v3" style={{ border: 'none', marginBottom: '1.5rem' }}>
                      <span className="info-label-v3">New Password</span>
                      <input 
                        type="password" 
                        name="newPassword" 
                        value={passwordData.newPassword} 
                        onChange={handlePasswordChange} 
                        className="edit-input-v3"
                        required
                      />
                    </div>
                    <div className="info-item-v3" style={{ border: 'none', marginBottom: '2rem' }}>
                      <span className="info-label-v3">Confirm New Password</span>
                      <input 
                        type="password" 
                        name="confirmPassword" 
                        value={passwordData.confirmPassword} 
                        onChange={handlePasswordChange} 
                        className="edit-input-v3"
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        type="button" 
                        onClick={() => setIsChangingPassword(false)} 
                        className="btn btn-secondary" 
                        style={{ padding: '0.8rem 1.5rem', background: 'transparent' }}
                      >
                        Cancel
                      </button>
                      <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
                        {loading ? 'Updating...' : 'Update Password'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    Keep your account secure by regularly updating your password.
                  </p>
                )}
              </div>

              <div className="glass-card no-hover" style={{ border: '1.5px solid #fee2e2' }}>
                <h4 style={{ color: '#ef4444', marginBottom: '1rem', fontWeight: 800 }}>Danger Zone</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button 
                  onClick={handleDeleteAccount}
                  className="btn btn-secondary" 
                  style={{ 
                    borderColor: '#fee2e2', 
                    color: '#ef4444',
                    padding: '0.8rem 1.5rem'
                  }}
                >
                  Delete My Account
                </button>
              </div>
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
        
        .edit-input-v3 {
          width: 100%;
          background: var(--bg-body);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.5rem 0.8rem;
          color: var(--text-main);
          font-size: 0.95rem;
          font-weight: 600;
          outline: none;
        }
        .edit-input-v3:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px var(--primary-glow);
        }
        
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
