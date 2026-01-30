import { getAuctionItems } from '../data/auctionData.js';

export const getItems = (req, res) => {
  try {
    const items = getAuctionItems();
    res.json({
      success: true,
      data: items,
      serverTime: Date.now()
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch auction items'
    });
  }
};