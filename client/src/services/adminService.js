const API_BASE_URL = 'http://localhost:3001/api';

class AdminService {
  getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }

  async createAuctionItem(itemData) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/items`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(itemData),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Create item error:', error);
      throw error;
    }
  }

  async updateAuctionItem(itemId, updates) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/items/${itemId}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(updates),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Update item error:', error);
      throw error;
    }
  }

  async deleteAuctionItem(itemId) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/items/${itemId}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Delete item error:', error);
      throw error;
    }
  }

  async getStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/stats`, {
        headers: this.getAuthHeaders(),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Get stats error:', error);
      throw error;
    }
  }

  async getUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/users`, {
        headers: this.getAuthHeaders(),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Get users error:', error);
      throw error;
    }
  }
}

export const adminService = new AdminService();