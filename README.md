# 🔨 Live Bidding Platform

A real-time auction platform built with Node.js, Socket.io, and React that handles concurrent bidding with race condition protection.

## 🚀 Features

- **Real-time bidding** with Socket.io
- **Race condition handling** using async mutex locks
- **Server-time synchronization** for accurate countdowns
- **Visual feedback** with animations and notifications
- **Docker containerization** for easy deployment
- **Production-ready architecture** with proper error handling

## 🏗️ Architecture

### Backend (Node.js + Socket.io)
- **Express.js** REST API for auction items
- **Socket.io** for real-time bidding events
- **Async-mutex** for concurrency control
- **Modular architecture** with controllers, services, and routes

### Frontend (React + Vite)
- **React Context** for state management
- **Socket.io-client** for real-time updates
- **Server-time sync** for accurate countdowns
- **CSS animations** for visual feedback

## 🔥 Race Condition Solution

The core challenge is handling simultaneous bids. Here's how it's solved:

### Problem
When two users bid $100 at the exact same millisecond, only the first should be accepted.

### Solution
```javascript
// Per-item mutex locks in bidService.js
const itemMutexes = new Map();

export const processBid = async (itemId, bidAmount, userId) => {
  const mutex = getItemMutex(itemId);
  
  // Critical section - only one bid per item at a time
  return await mutex.runExclusive(async () => {
    const item = getItemById(itemId);
    
    // Validate bid
    if (bidAmount <= item.currentBid) {
      throw new Error('Bid too low');
    }
    
    // Update bid atomically
    updateItemBid(itemId, bidAmount, userId);
    
    return { success: true, item };
  });
};
```

### Key Points
1. **Per-item locking**: Each auction item has its own mutex
2. **Atomic operations**: Bid validation and update happen atomically
3. **First-wins policy**: First bid to acquire lock wins
4. **Immediate feedback**: Rejected bids get instant error response

## ⏱️ Server Time Synchronization

Client countdown timers use server time to prevent manipulation:

```javascript
// Calculate server time offset
const clientTime = Date.now();
const offset = serverTime - clientTime;

// Use server time for countdown
const getServerTime = () => Date.now() + offset;
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 20+
- Docker & Docker Compose (optional)

### Local Development

1. **Clone and install dependencies**
```bash
npm install
cd client && npm install
```

2. **Start backend**
```bash
npm run dev
```

3. **Start frontend** (in new terminal)
```bash
npm run client
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Docker Deployment

1. **Build and run with Docker Compose**
```bash
docker-compose up --build
```

2. **Access the application**
- Frontend: http://localhost
- Backend API: http://localhost:3001

## 📡 API Endpoints

### REST API
- `GET /api/items` - Get all auction items
- `GET /health` - Health check

### Socket Events

#### Client → Server
- `JOIN_AUCTION` - Join auction room
- `PLACE_BID` - Place a bid
- `REQUEST_SERVER_TIME` - Get server time

#### Server → Client
- `UPDATE_BID` - Broadcast new bid to all clients
- `BID_SUCCESS` - Confirm successful bid
- `BID_ERROR` - Bid rejection with reason
- `SERVER_TIME_RESPONSE` - Server time for sync

## 🧪 Testing Race Conditions

To test concurrent bidding:

1. Open multiple browser tabs
2. Navigate to the same auction item
3. Click "Bid +$10" simultaneously on multiple tabs
4. Observe that only one bid succeeds, others get "Outbid" error

## 📁 Project Structure

```
├── server/
│   ├── controllers/     # Request handlers
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── sockets/        # Socket.io handlers
│   ├── data/          # Data management
│   ├── utils/         # Utility functions
│   └── server.js      # Entry point
├── client/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # State management
│   │   ├── services/    # API & Socket services
│   │   ├── pages/       # Page components
│   │   └── hooks/       # Custom hooks
│   └── package.json
├── docker-compose.yml   # Multi-container setup
├── Dockerfile.backend   # Backend container
└── Dockerfile.frontend  # Frontend container
```

## 🎯 Key Implementation Details

### Concurrency Control
- **Async-mutex** library for per-item locking
- **Map-based mutex storage** for scalability
- **Atomic bid processing** prevents race conditions

### Real-time Updates
- **Socket.io rooms** for efficient broadcasting
- **Event-driven architecture** for loose coupling
- **Error handling** with specific error types

### Time Synchronization
- **Server time offset calculation** on connection
- **Periodic sync requests** for accuracy
- **Client-side countdown** using server time

### Visual Feedback
- **CSS animations** for bid updates
- **Color-coded notifications** for different states
- **Real-time status indicators** for connection

## 🔧 Configuration

### Environment Variables
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment mode
- `REDIS_URL` - Redis connection (if using Redis)

### Docker Configuration
- **Multi-stage builds** for optimized images
- **Health checks** for container monitoring
- **Volume mounts** for development

## 🚦 Production Considerations

1. **Database**: Replace in-memory storage with Redis/PostgreSQL
2. **Authentication**: Add user authentication and authorization
3. **Rate limiting**: Implement bid rate limiting per user
4. **Monitoring**: Add logging and metrics collection
5. **Scaling**: Use Redis adapter for Socket.io clustering
6. **Security**: Add input validation and sanitization

## 📈 Performance Features

- **Efficient mutex management** per auction item
- **Optimized Socket.io events** with minimal payload
- **Client-side caching** of auction data
- **Gzip compression** for static assets
- **CDN-ready** static file serving

This implementation demonstrates production-ready patterns for handling real-time concurrent operations with proper error handling and user feedback.