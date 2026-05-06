import React from 'react';
import { useNavigate } from 'react-router-dom';
import Results from '../components/Results';

const ResultsPage = ({ results, showToast }) => {
  const navigate = useNavigate();

  const handleNewScan = () => {
    navigate('/scan');
  };

  const handleSave = async () => {
    const token = localStorage.getItem('ff_token');
    if (!token) {
      showToast("⚠️ Please login to save history.");
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/diagnosis/save', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(results)
      });

      if (!response.ok) {
        throw new Error("Failed to save diagnosis");
      }

      showToast("Repair saved to your history! ✅");
      navigate('/profile');
    } catch (error) {
      console.error(error);
      showToast("❌ Failed to save to history.");
    }
  };

  if (!results) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2>No analysis found.</h2>
        <button className="btn btn-primary" onClick={() => navigate('/scan')}>Start New Scan</button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Results results={results} onNewScan={handleNewScan} onSave={handleSave} />
    </div>
  );
};

export default ResultsPage;
