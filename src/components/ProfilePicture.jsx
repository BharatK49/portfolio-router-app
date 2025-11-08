import React from 'react';

function ProfilePicture({ src, alt }) {
  return (
    <div className="profile-picture-container">
      <img src={src} alt={alt} className="profile-picture" />
    </div>
  );
}

export default ProfilePicture;