import React from 'react';

function StartButton({ onStart, disabled }) {
  return (
    <button 
      className="control-btn start-btn" 
      onClick={onStart} 
      disabled={disabled}
    >
      Start
    </button>
  );
}

export default StartButton;