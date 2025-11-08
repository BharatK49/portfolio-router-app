import React from 'react';
import TimeSetter from './TimeSetter';
import TimerDisplay from './TimerDisplay';
import ControlButtons from './ControlButtons';

function TimerBox({ time, isRunning, onTimeSet, onStart, onStop, onReset }) {
  return (
    <div className="timer-box">
      <TimeSetter onTimeSet={onTimeSet} />
      <TimerDisplay time={time} />
      <ControlButtons
        isRunning={isRunning}
        hasTime={time > 0}
        onStart={onStart}
        onStop={onStop}
        onReset={onReset}
      />
    </div>
  );
}

export default TimerBox;