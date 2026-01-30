import React from 'react';
import { useAuction } from '../context/AuctionContext';
import CountdownTimer from './CountdownTimer';
import { Trash2, Edit } from 'lucide-react';

const AdminAuctionCard = ({ item, onDelete }) => {
  const { getServerTime } = useAuction();
  
  const isAuctionEnded = getServerTime() > item.auctionEndTime;

  const handleDelete = () => {
    onDelete(item.id);
  };

  return (
    <div className={`auction-card admin-card ${isAuctionEnded ? 'ended' : ''}`}>
      <div className="card-header">
        <h3 className="item-title">{item.title}</h3>
        <div className="admin-actions">
          <button className="action-btn edit-btn" title="Edit">
            <Edit size={16} />
          </button>
          <button 
            className="action-btn delete-btn" 
            onClick={handleDelete}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {item.description && (
        <p className="item-description">{item.description}</p>
      )}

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

      <div className="admin-info">
        <div className="bid-info">
          <span>Bids: {item.bidCount || 0}</span>
          {item.highestBidder && (
            <span>Winner: {item.highestBidder}</span>
          )}
        </div>
        <div className="item-status">
          {isAuctionEnded ? (
            <span className="status ended">Ended</span>
          ) : (
            <span className="status active">Active</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAuctionCard;