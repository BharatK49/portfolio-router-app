import React from 'react';

function StopButton({ onStop, disabled }) {
  return (
    <button 
      className="control-btn stop-btn" 
      onClick={onStop} 
      disabled={disabled}
    >
      Stop
    </button>
  );
}

export default StopButton;