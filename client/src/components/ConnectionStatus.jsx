import React from 'react';

const ConnectionStatus = ({ status }) => {
  const getStatusInfo = () => {
    switch (status) {
      case 'connected':
        return { icon: '🟢', text: 'Connected', className: 'connected' };
      case 'connecting':
        return { icon: '🟡', text: 'Connecting...', className: 'connecting' };
      case 'disconnected':
        return { icon: '🔴', text: 'Disconnected', className: 'disconnected' };
      default:
        return { icon: '⚪', text: 'Unknown', className: 'unknown' };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className={`connection-status ${statusInfo.className}`}>
      <span className="status-icon">{statusInfo.icon}</span>
      <span className="status-text">{statusInfo.text}</span>
    </div>
  );
};

export default ConnectionStatus;