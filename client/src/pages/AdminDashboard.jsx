import React, { useState, useEffect } from 'react';
import { useAuction } from '../context/AuctionContext';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import Header from '../components/Header';
import AdminStats from '../components/AdminStats';
import AdminAuctionCard from '../components/AdminAuctionCard';
import CreateAuctionModal from '../components/CreateAuctionModal';
import { Plus } from 'lucide-react';

const AdminDashboard = () => {
  const { items } = useAuction();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const [statsResponse, usersResponse] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers()
      ]);

      if (statsResponse.success) {
        setStats(statsResponse.stats);
      }

      if (usersResponse.success) {
        setUsers(usersResponse.users);
      }
    } catch (error) {
      console.error('Failed to load admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateItem = async (itemData) => {
    try {
      const response = await adminService.createAuctionItem(itemData);
      if (response.success) {
        setShowCreateModal(false);
        // Refresh data
        loadAdminData();
        // The auction context will automatically update via socket
      }
      return response;
    } catch (error) {
      return { success: false, error: 'Failed to create auction item' };
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this auction item?')) {
      try {
        const response = await adminService.deleteAuctionItem(itemId);
        if (response.success) {
          loadAdminData();
        }
        return response;
      } catch (error) {
        return { success: false, error: 'Failed to delete auction item' };
      }
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <Header />
        <div className="loading-container">
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard admin-dashboard">
      <Header />
      
      <div className="dashboard-content">
        <div className="admin-header">
          <div>
            <h2>Admin Dashboard 👑</h2>
            <p>Welcome back, {user?.username}! Manage your auction platform</p>
          </div>
          <button 
            className="create-auction-btn"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={20} />
            Create Auction
          </button>
        </div>

        {stats && <AdminStats stats={stats} />}

        <div className="admin-section">
          <h3>Auction Items ({items.length})</h3>
          <div className="auction-grid">
            {items.map(item => (
              <AdminAuctionCard 
                key={item.id} 
                item={item} 
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
          
          {items.length === 0 && (
            <div className="empty-state">
              <p>No auction items yet. Create your first auction!</p>
            </div>
          )}
        </div>

        <div className="admin-section">
          <h3>Users ({users.length})</h3>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <CreateAuctionModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateItem}
        />
      )}
    </div>
  );
};

export default AdminDashboard;