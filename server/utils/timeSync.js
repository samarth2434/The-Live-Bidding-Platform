// Utility functions for server time synchronization

export const getCurrentServerTime = () => {
  return Date.now();
};

export const isAuctionActive = (auctionEndTime) => {
  return Date.now() < auctionEndTime;
};

export const getTimeRemaining = (auctionEndTime) => {
  const remaining = auctionEndTime - Date.now();
  return Math.max(0, remaining);
};

export const formatTimeRemaining = (milliseconds) => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  return {
    minutes,
    seconds: remainingSeconds,
    totalSeconds: seconds,
    isExpired: milliseconds <= 0
  };
};