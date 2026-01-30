import { body, validationResult } from 'express-validator';
import { addAuctionItem, updateAuctionItem, deleteAuctionItem, getAuctionItems } from '../data/auctionData.js';
import { getAllUsers } from '../data/userData.js';

export const createItemValidation = [
  body('title').isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('startingPrice').isNumeric().withMessage('Starting price must be a number'),
  body('auctionDuration').isNumeric().withMessage('Auction duration must be a number (minutes)')
];

export const createAuctionItem = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, startingPrice, auctionDuration, description } = req.body;
    
    const newItem = addAuctionItem({
      title,
      startingPrice: parseFloat(startingPrice),
      auctionDuration: parseInt(auctionDuration),
      description: description || ''
    });

    res.status(201).json({
      success: true,
      message: 'Auction item created successfully',
      item: newItem
    });

  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};

export const updateAuctionItemController = async (req, res) => {
  try {
    const { itemId } = req.params;
    const updates = req.body;

    const updatedItem = updateAuctionItem(itemId, updates);
    
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        error: 'Auction item not found'
      });
    }

    res.json({
      success: true,
      message: 'Auction item updated successfully',
      item: updatedItem
    });

  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};

export const deleteAuctionItemController = async (req, res) => {
  try {
    const { itemId } = req.params;

    const deleted = deleteAuctionItem(itemId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Auction item not found'
      });
    }

    res.json({
      success: true,
      message: 'Auction item deleted successfully'
    });

  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};

export const getAuctionStats = async (req, res) => {
  try {
    const items = getAuctionItems();
    const users = getAllUsers();
    
    const stats = {
      totalItems: items.length,
      activeItems: items.filter(item => Date.now() < item.auctionEndTime).length,
      endedItems: items.filter(item => Date.now() >= item.auctionEndTime).length,
      totalUsers: users.length,
      totalBids: items.reduce((sum, item) => sum + (item.bidCount || 0), 0),
      totalValue: items.reduce((sum, item) => sum + item.currentBid, 0)
    };

    res.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};

export const getAllUsersController = async (req, res) => {
  try {
    const users = getAllUsers();
    
    res.json({
      success: true,
      users
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};