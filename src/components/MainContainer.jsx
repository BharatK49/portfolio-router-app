import React from 'react';
import QuickSetTray from './QuickSetTray';
import TimerBox from './TimerBox';
import StatusBar from './StatusBar';

function MainContainer({ 
  time, 
  isRunning, 
  onQuickSet, 
  onTimeSet, 
  onStart, 
  onStop, 
  onReset, 
  statusText 
}) {
  return (
    <div className="main-container">
      <h1>Timer</h1>
      <QuickSetTray onQuickSet={onQuickSet} />
      <TimerBox
        time={time}
        isRunning={isRunning}
        onTimeSet={onTimeSet}
        onStart={onStart}
        onStop={onStop}
        onReset={onReset}
      />
      <StatusBar statusText={statusText} />
    </div>
  );
}

export default MainContainer;