import { Mutex } from 'async-mutex';
import { getItemById, updateItemBid } from '../data/auctionData.js';

// Per-item mutex locks to handle race conditions
const itemMutexes = new Map();

// Get or create mutex for specific item
const getItemMutex = (itemId) => {
  if (!itemMutexes.has(itemId)) {
    itemMutexes.set(itemId, new Mutex());
  }
  return itemMutexes.get(itemId);
};

export const processBid = async (itemId, bidAmount, userId) => {
  const mutex = getItemMutex(itemId);
  
  // Critical section - only one bid per item at a time
  return await mutex.runExclusive(async () => {
    const item = getItemById(itemId);
    
    if (!item) {
      throw new Error('Item not found');
    }
    
    // Check if auction has ended
    if (Date.now() > item.auctionEndTime) {
      throw new Error('Auction has ended');
    }
    
    // Check if bid is higher than current bid
    if (bidAmount <= item.currentBid) {
      throw new Error(`Bid must be higher than current bid of $${item.currentBid}`);
    }
    
    // Check if user is bidding against themselves
    if (item.highestBidder === userId) {
      throw new Error('You are already the highest bidder');
    }
    
    // Update the bid - this is the critical operation
    const updatedItem = updateItemBid(itemId, bidAmount, userId);
    
    console.log(`✅ Bid accepted: $${bidAmount} for item ${itemId} by user ${userId}`);
    
    return {
      success: true,
      item: updatedItem,
      message: 'Bid placed successfully'
    };
  });
};

export const validateBidAmount = (bidAmount, currentBid) => {
  const minIncrement = 10;
  return bidAmount >= currentBid + minIncrement;
};