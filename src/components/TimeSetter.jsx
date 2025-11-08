import React, { useState } from 'react';
import HoursInput from './HoursInput';
import MinutesInput from './MinutesInput';
import SecondsInput from './SecondsInput';

function TimeSetter({ onTimeSet }) {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const handleSet = () => {
    onTimeSet(hours, minutes, seconds);
  };

  return (
    <div className="time-setter">
      <div className="time-inputs">
        <HoursInput value={hours} onChange={setHours} />
        <span className="time-separator">:</span>
        <MinutesInput value={minutes} onChange={setMinutes} />
        <span className="time-separator">:</span>
        <SecondsInput value={seconds} onChange={setSeconds} />
      </div>
      <button className="set-button" onClick={handleSet}>
        Set Timer
      </button>
    </div>
  );
}

export default TimeSetter;