import React, { useState, useEffect, useRef } from 'react';
import MainContainer from '../components/MainContainer';

function TimerPage({ theme }) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => {
          if (prevTime <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, time]);

  const handleQuickSet = (duration) => {
    setTime(duration);
    setInitialTime(duration);
    setIsRunning(false);
  };

  const handleTimeSet = (hours, minutes, seconds) => {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    setTime(totalSeconds);
    setInitialTime(totalSeconds);
    setIsRunning(false);
  };

  const handleStart = () => {
    if (time > 0) {
      setIsRunning(true);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setTime(initialTime);
    setIsRunning(false);
  };

  const getStatusText = () => {
    if (time === 0 && initialTime > 0) return "Time's up!";
    if (isRunning) return "Timer running...";
    if (time > 0) return "Timer paused";
    return "Set a timer to get started";
  };

  return (
    <div className={`timer-page ${theme}`}>
      <MainContainer
        time={time}
        isRunning={isRunning}
        onQuickSet={handleQuickSet}
        onTimeSet={handleTimeSet}
        onStart={handleStart}
        onStop={handleStop}
        onReset={handleReset}
        statusText={getStatusText()}
      />
    </div>
  );
}

export default TimerPage;