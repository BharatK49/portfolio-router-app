import React from 'react';

function ProfileSummary({ name, summaryText }) {
  return (
    <div className="profile-summary">
      <h1 className="profile-name">{name}</h1>
      <p className="profile-text">{summaryText}</p>
    </div>
  );
}

export default ProfileSummary;