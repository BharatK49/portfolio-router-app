import React from 'react';

function ToggleUnit({ unit, onToggle }) {
  return (
    <div className="toggle-unit">
      <button 
        className={`unit-btn ${unit === 'C' ? 'active' : ''}`}
        onClick={unit === 'F' ? onToggle : undefined}
      >
        °C
      </button>
      <button 
        className={`unit-btn ${unit === 'F' ? 'active' : ''}`}
        onClick={unit === 'C' ? onToggle : undefined}
      >
        °F
      </button>
    </div>
  );
}

export default ToggleUnit;