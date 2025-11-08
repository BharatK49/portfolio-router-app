import React from 'react';

function StatusBar({ statusText }) {
  return (
    <div className="status-bar">
      <span className="status-text">{statusText}</span>
    </div>
  );
}

export default StatusBar;