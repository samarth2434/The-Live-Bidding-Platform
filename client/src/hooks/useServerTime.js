import { useState, useEffect } from 'react';
import { useAuction } from '../context/AuctionContext';

export const useServerTime = () => {
  const { getServerTime } = useAuction();
  const [serverTime, setServerTime] = useState(getServerTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setServerTime(getServerTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [getServerTime]);

  return serverTime;
};