import { processBid } from '../services/bidService.js';

export const initializeSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`👤 User connected: ${socket.id}`);
    
    // Handle server time requests for synchronization
    socket.on('REQUEST_SERVER_TIME', () => {
      socket.emit('SERVER_TIME_RESPONSE', {
        serverTime: Date.now()
      });
    });
    
    // Handle bid placement
    socket.on('PLACE_BID', async (data) => {
      try {
        const { itemId, bidAmount, userId } = data;
        
        console.log(`🔨 Processing bid: $${bidAmount} for item ${itemId} by user ${userId}`);
        
        // Process bid with concurrency protection
        const result = await processBid(itemId, bidAmount, userId);
        
        if (result.success) {
          // Broadcast successful bid to all clients
          io.emit('UPDATE_BID', {
            itemId,
            newBid: bidAmount,
            highestBidder: userId,
            item: result.item
          });
          
          // Send success confirmation to bidder
          socket.emit('BID_SUCCESS', {
            itemId,
            bidAmount,
            message: result.message
          });
          
        }
      } catch (error) {
        console.log(`❌ Bid rejected: ${error.message}`);
        
        // Send error to the specific client who made the invalid bid
        socket.emit('BID_ERROR', {
          itemId: data.itemId,
          error: error.message,
          type: error.message.includes('higher than current bid') ? 'OUTBID' : 'INVALID_BID'
        });
      }
    });
    
    // Handle user joining auction room
    socket.on('JOIN_AUCTION', (data) => {
      const { userId } = data;
      socket.userId = userId;
      socket.join('auction-room');
      console.log(`🏠 User ${userId} joined auction room`);
      
      // Send current server time for synchronization
      socket.emit('SERVER_TIME_RESPONSE', {
        serverTime: Date.now()
      });
    });
    
    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`👋 User disconnected: ${socket.id}`);
    });
  });
  
  console.log('🔌 Socket handlers initialized');
};