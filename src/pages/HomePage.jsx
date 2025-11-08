import React from 'react';
import ProfileSummary from '../components/ProfileSummary';
import ProfilePicture from '../components/ProfilePicture';

function HomePage({ theme }) {
  return (
    <div className={`home-page ${theme}`}>
      <div className="home-container">
        <ProfilePicture 
          src="https://pm1.aminoapps.com/6770/80786499af686d19bde4a7ad80b3a743027e1b45v2_hq.jpg" 
          alt="Profile Picture" 
        />
        <ProfileSummary 
          name="Bharat Kameswaran" 
          summaryText="An aspiring AI and Data Science engineer passionate about building impactful projects and exploring the intersection of technology and innovation."
        />
      </div>
    </div>
  );
}

export default HomePage;