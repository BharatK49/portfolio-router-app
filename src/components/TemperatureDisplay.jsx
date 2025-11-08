import React from 'react';

function TemperatureDisplay({ value, unit }) {
  return (
    <div className="temperature-display">
      <span className="temp-value">{value}</span>
      <span className="temp-unit">°{unit}</span>
    </div>
  );
}

export default TemperatureDisplay;