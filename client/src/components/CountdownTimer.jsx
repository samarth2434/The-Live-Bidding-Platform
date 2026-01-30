import React, { useState, useEffect } from 'react';
import { useAuction } from '../context/AuctionContext';

const CountdownTimer = ({ endTime }) => {
  const { getServerTime } = useAuction();
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    const updateTimer = () => {
      const serverTime = getServerTime();
      const remaining = Math.max(0, endTime - serverTime);
      setTimeRemaining(remaining);
    };

    // Update immediately
    updateTimer();

    // Update every second
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [endTime, getServerTime]);

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return {
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      isExpired: milliseconds <= 0,
      isCritical: totalSeconds <= 30 && totalSeconds > 0
    };
  };

  const time = formatTime(timeRemaining);

  return (
    <div className={`countdown-timer ${time.isExpired ? 'expired' : ''} ${time.isCritical ? 'critical' : ''}`}>
      <div className="timer-display">
        {time.isExpired ? (
          <span className="expired-text">ENDED</span>
        ) : (
          <span className="time-text">
            {time.minutes}:{time.seconds}
          </span>
        )}
      </div>
      <div className="timer-label">
        {time.isExpired ? 'Auction Ended' : 'Time Remaining'}
      </div>
    </div>
  );
};

export default CountdownTimer;