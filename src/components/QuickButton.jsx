import React from 'react';

function QuickButton({ label, duration, onQuickSet }) {
  return (
    <button 
      className="quick-button"
      onClick={() => onQuickSet(duration)}
    >
      {label}
    </button>
  );
}

export default QuickButton;