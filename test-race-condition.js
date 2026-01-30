import { io } from 'socket.io-client';

// Test script to simulate race conditions
const testRaceCondition = async () => {
  console.log('🧪 Testing race condition handling...');
  
  const clients = [];
  const numClients = 5;
  const itemId = '1';
  const bidAmount = 800;
  
  // Create multiple socket connections
  for (let i = 0; i < numClients; i++) {
    const client = io('http://localhost:3001');
    const userId = `test_user_${i}`;
    
    client.on('connect', () => {
      console.log(`✅ Client ${i} connected`);
      client.emit('JOIN_AUCTION', { userId });
    });
    
    client.on('BID_SUCCESS', (data) => {
      console.log(`🎉 Client ${i} bid SUCCESS: $${data.bidAmount}`);
    });
    
    client.on('BID_ERROR', (data) => {
      console.log(`❌ Client ${i} bid REJECTED: ${data.error}`);
    });
    
    clients.push({ client, userId });
  }
  
  // Wait for all connections
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  console.log('🔥 Placing simultaneous bids...');
  
  // Place simultaneous bids
  clients.forEach(({ client, userId }, index) => {
    client.emit('PLACE_BID', {
      itemId,
      bidAmount: bidAmount + (index * 10), // Slightly different amounts
      userId
    });
  });
  
  // Wait for responses
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Cleanup
  clients.forEach(({ client }) => client.disconnect());
  
  console.log('🏁 Race condition test completed');
  process.exit(0);
};

// Run test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testRaceCondition().catch(console.error);
}