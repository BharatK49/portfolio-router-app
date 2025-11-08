import React from 'react';

function TemperatureControls({ onIncrease, onDecrease }) {
  return (
    <div className="temperature-controls">
      <button className="temp-btn" onClick={onDecrease}>-</button>
      <button className="temp-btn" onClick={onIncrease}>+</button>
    </div>
  );
}

export default TemperatureControls;
