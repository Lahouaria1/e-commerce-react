// src/Components/Hero/Hero.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

// Import video assets
import Video1 from '../../assets/Images/mall2.mp4';
import Video2 from '../../assets/Images/mencloths.mp4';
import Video3 from '../../assets/Images/women.mp4';

const videos = [Video1, Video2, Video3];

const Hero = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const navigate = useNavigate();

  // Change video every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prevVideo) =>
        (prevVideo + 1) % videos.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleShopNowClick = () => {
    navigate('/Shop');
  };

  return (
    <div className="hero-container">
      <video
        id="heroVideo"
        key={currentVideo}
        src={videos[currentVideo]}
        autoPlay
        muted
        playsInline
        loop
      />

      <h1>Our Luxury Products</h1>
      <p>You're welcome</p>

      <div className="hero-btns">
        <button
          className="btn"
          onClick={handleShopNowClick}
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;