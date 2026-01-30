import React from 'react';
import { TrendingUp, Users, Package, DollarSign } from 'lucide-react';

const AdminStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Items',
      value: stats.totalItems,
      icon: Package,
      color: 'blue'
    },
    {
      title: 'Active Auctions',
      value: stats.activeItems,
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Total Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      icon: DollarSign,
      color: 'orange'
    }
  ];

  return (
    <div className="admin-stats">
      {statCards.map((stat, index) => (
        <div key={index} className={`stat-card ${stat.color}`}>
          <div className="stat-icon">
            <stat.icon size={24} />
          </div>
          <div className="stat-content">
            <h3>{stat.value}</h3>
            <p>{stat.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;