import React, { useState } from 'react';
import ToggleUnit from '../components/ToggleUnit';
import TemperatureDisplay from '../components/TemperatureDisplay';
import TemperatureInput from '../components/TemperatureInput';
import TemperatureControls from '../components/TemperatureControls';

function ThermostatPage({ theme }) {
  const [temperature, setTemperature] = useState(20);
  const [unit, setUnit] = useState('C');

  const handleUnitToggle = () => {
    const newUnit = unit === 'C' ? 'F' : 'C';
    if (newUnit === 'F') {
      setTemperature(Math.round((temperature * 9/5) + 32));
    } else {
      setTemperature(Math.round((temperature - 32) * 5/9));
    }
    setUnit(newUnit);
  };

  const handleTemperatureChange = (newTemp) => {
    setTemperature(newTemp);
  };

  const handleIncrease = () => {
    setTemperature(prev => prev + 1);
  };

  const handleDecrease = () => {
    setTemperature(prev => prev - 1);
  };

  return (
    <div className={`thermostat-page ${theme}`}>
      <div className="thermostat-container">
        <h1>Thermostat Control</h1>
        <ToggleUnit unit={unit} onToggle={handleUnitToggle} />
        <TemperatureDisplay value={temperature} unit={unit} />
        <TemperatureInput 
          value={temperature} 
          unit={unit} 
          onChange={handleTemperatureChange} 
        />
        <TemperatureControls 
          onIncrease={handleIncrease} 
          onDecrease={handleDecrease} 
        />
      </div>
    </div>
  );
}

export default ThermostatPage;