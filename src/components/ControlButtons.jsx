import React from 'react';
import StartButton from './StartButton';
import StopButton from './StopButton';
import ResetButton from './ResetButton';

function ControlButtons({ isRunning, hasTime, onStart, onStop, onReset }) {
  return (
    <div className="control-buttons">
      <StartButton onStart={onStart} disabled={isRunning || !hasTime} />
      <StopButton onStop={onStop} disabled={!isRunning} />
      <ResetButton onReset={onReset} />
    </div>
  );
}

export default ControlButtons;