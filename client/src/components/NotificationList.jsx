import React, { useEffect } from 'react';
import { useAuction } from '../context/AuctionContext';

const NotificationList = () => {
  const { notifications, removeNotification } = useAuction();

  useEffect(() => {
    // Auto-remove notifications after 5 seconds
    notifications.forEach(notification => {
      setTimeout(() => {
        removeNotification(notification.id);
      }, 5000);
    });
  }, [notifications, removeNotification]);

  if (notifications.length === 0) return null;

  return (
    <div className="notification-list">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`notification ${notification.type}`}
          onClick={() => removeNotification(notification.id)}
        >
          <div className="notification-content">
            <span className="notification-message">{notification.message}</span>
            <button className="notification-close">×</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;