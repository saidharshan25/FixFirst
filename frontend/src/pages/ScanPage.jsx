import React from 'react';
import { useNavigate } from 'react-router-dom';
import ScanIssue from '../components/ScanIssue';

const ScanPage = ({ setAnalysisResult, showToast }) => {
  const navigate = useNavigate();

  const handleAnalyze = async (payload) => {
    // Navigate to diagnosing page first
    navigate('/diagnosing');

    try {
      const res = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("API connection error");

      const data = await res.json();
      setAnalysisResult(data);
      
      // Delay slightly to show the diagnosing animation
      setTimeout(() => {
        navigate('/results');
      }, 2000);
    } catch (error) {
      console.error(error);
      showToast("Failed to connect to AI server!");
      navigate('/scan'); // Go back if error
    }
  };

  return (
    <div className="page-container">
      <ScanIssue onAnalyze={handleAnalyze} showToast={showToast} />
    </div>
  );
};

export default ScanPage;
