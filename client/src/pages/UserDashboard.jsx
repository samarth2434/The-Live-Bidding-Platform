import React from 'react';
import { useAuction } from '../context/AuctionContext';
import { useAuth } from '../context/AuthContext';
import AuctionCard from '../components/AuctionCard';
import ConnectionStatus from '../components/ConnectionStatus';
import NotificationList from '../components/NotificationList';
import Header from '../components/Header';

const UserDashboard = () => {
  const { items, connectionStatus } = useAuction();
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <Header />
      <ConnectionStatus status={connectionStatus} />
      <NotificationList />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>Welcome back, {user?.username}! 👋</h2>
          <p>Place your bids on live auctions</p>
        </div>

        <div className="auction-grid">
          {items.map(item => (
            <AuctionCard key={item.id} item={item} />
          ))}
        </div>
        
        {items.length === 0 && (
          <div className="empty-state">
            <p>Loading auction items...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;