// In-memory auction data store
let auctionItems = [];
let itemIdCounter = 1;

export const initializeAuctionData = () => {
  const now = Date.now();
  const auctionDuration = 5 * 60 * 1000; // 5 minutes from now
  
  auctionItems = [
    {
      id: '1',
      title: 'Vintage Watch Collection',
      description: 'Rare collection of vintage watches from the 1950s',
      startingPrice: 500,
      currentBid: 750,
      highestBidder: 'testuser',
      auctionEndTime: now + auctionDuration,
      bidCount: 5,
      createdAt: new Date()
    },
    {
      id: '2', 
      title: 'Rare Baseball Card',
      description: 'Mickey Mantle rookie card in mint condition',
      startingPrice: 200,
      currentBid: 350,
      highestBidder: 'testuser',
      auctionEndTime: now + auctionDuration,
      bidCount: 3,
      createdAt: new Date()
    },
    {
      id: '3',
      title: 'Antique Vase',
      description: 'Ming Dynasty porcelain vase',
      startingPrice: 100,
      currentBid: 180,
      highestBidder: 'testuser',
      auctionEndTime: now + auctionDuration,
      bidCount: 2,
      createdAt: new Date()
    },
    {
      id: '4',
      title: 'Limited Edition Sneakers',
      description: 'Air Jordan 1 Chicago - Size 10',
      startingPrice: 300,
      currentBid: 450,
      highestBidder: 'testuser',
      auctionEndTime: now + auctionDuration,
      bidCount: 4,
      createdAt: new Date()
    }
  ];
  
  itemIdCounter = 5;
  console.log(`📦 Initialized ${auctionItems.length} auction items`);
};

export const getAuctionItems = () => {
  return auctionItems;
};

export const getItemById = (itemId) => {
  return auctionItems.find(item => item.id === itemId);
};

export const updateItemBid = (itemId, newBid, bidderId) => {
  const item = auctionItems.find(item => item.id === itemId);
  if (item) {
    item.currentBid = newBid;
    item.highestBidder = bidderId;
    item.bidCount = (item.bidCount || 0) + 1;
    return item;
  }
  return null;
};

export const addAuctionItem = (itemData) => {
  const now = Date.now();
  const auctionDuration = itemData.auctionDuration * 60 * 1000; // Convert minutes to milliseconds
  
  const newItem = {
    id: itemIdCounter.toString(),
    title: itemData.title,
    description: itemData.description || '',
    startingPrice: itemData.startingPrice,
    currentBid: itemData.startingPrice,
    highestBidder: null,
    auctionEndTime: now + auctionDuration,
    bidCount: 0,
    createdAt: new Date()
  };
  
  auctionItems.push(newItem);
  itemIdCounter++;
  
  return newItem;
};

export const updateAuctionItem = (itemId, updates) => {
  const itemIndex = auctionItems.findIndex(item => item.id === itemId);
  if (itemIndex === -1) return null;
  
  const item = auctionItems[itemIndex];
  
  // Only allow certain fields to be updated
  const allowedUpdates = ['title', 'description', 'auctionEndTime'];
  const filteredUpdates = {};
  
  allowedUpdates.forEach(field => {
    if (updates[field] !== undefined) {
      filteredUpdates[field] = updates[field];
    }
  });
  
  auctionItems[itemIndex] = { ...item, ...filteredUpdates };
  return auctionItems[itemIndex];
};

export const deleteAuctionItem = (itemId) => {
  const itemIndex = auctionItems.findIndex(item => item.id === itemId);
  if (itemIndex === -1) return false;
  
  auctionItems.splice(itemIndex, 1);
  return true;
};