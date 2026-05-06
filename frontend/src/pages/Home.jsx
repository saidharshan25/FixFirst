import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import FinalCTA from '../components/FinalCTA';

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/scan');
  };

  return (
    <div className="home-page">
      <Hero onGetStarted={handleGetStarted} />
      <HowItWorks />
      <Features />
      <FinalCTA onGetStarted={handleGetStarted} />
    </div>
  );
};

export default Home;
