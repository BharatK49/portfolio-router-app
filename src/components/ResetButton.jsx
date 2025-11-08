import React from 'react';

function ResetButton({ onReset }) {
  return (
    <button 
      className="control-btn reset-btn" 
      onClick={onReset}
    >
      Reset
    </button>
  );
}

export default ResetButton;