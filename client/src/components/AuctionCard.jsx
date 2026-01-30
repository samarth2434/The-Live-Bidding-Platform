import React, { useState, useEffect } from 'react';
import { useAuction } from '../context/AuctionContext';
import { useAuth } from '../context/AuthContext';
import CountdownTimer from './CountdownTimer';

const AuctionCard = ({ item }) => {
  const { placeBid, getServerTime } = useAuction();
  const { user } = useAuth();
  const [isFlashing, setIsFlashing] = useState(false);
  const [flashType, setFlashType] = useState('');
  const [isPlacingBid, setIsPlacingBid] = useState(false);

  const isWinning = item.highestBidder === user?.username;
  const nextBidAmount = item.currentBid + 10;

  // Flash animation when bid updates
  useEffect(() => {
    setIsFlashing(true);
    setFlashType(isWinning ? 'winning' : 'outbid');
    
    const timer = setTimeout(() => {
      setIsFlashing(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [item.currentBid, isWinning]);

  const handleBidClick = async () => {
    if (isPlacingBid) return;
    
    setIsPlacingBid(true);
    placeBid(item.id, nextBidAmount);
    
    // Reset button state after a delay
    setTimeout(() => {
      setIsPlacingBid(false);
    }, 1000);
  };

  const isAuctionEnded = getServerTime() > item.auctionEndTime;

  return (
    <div className={`auction-card ${isFlashing ? `flash-${flashType}` : ''} ${isWinning ? 'winning' : ''}`}>
      <div className="card-header">
        <h3 className="item-title">{item.title}</h3>
        {isWinning && !isAuctionEnded && (
          <div className="winning-badge">🏆 Winning</div>
        )}
        {isAuctionEnded && (
          <div className="ended-badge">Ended</div>
        )}
      </div>

      <div className="price-section">
        <div className="current-price">
          <span className="price-label">Current Bid:</span>
          <span className="price-value">${item.currentBid}</span>
        </div>
        <div className="starting-price">
          Starting: ${item.startingPrice}
        </div>
      </div>

      <CountdownTimer endTime={item.auctionEndTime} />

      <div className="bid-section">
        {!isAuctionEnded ? (
          <button
            className={`bid-button ${isPlacingBid ? 'placing' : ''}`}
            onClick={handleBidClick}
            disabled={isPlacingBid}
          >
            {isPlacingBid ? 'Placing...' : `Bid +$10 (${nextBidAmount})`}
          </button>
        ) : (
          <div className="auction-ended">
            <p>Auction Ended</p>
            <p className="final-winner">
              Winner: {item.highestBidder === userId ? 'You!' : item.highestBidder}
            </p>
          </div>
        )}
      </div>

      <div className="item-info">
        <small>Item ID: {item.id}</small>
      </div>
    </div>
  );
};

export default AuctionCard;