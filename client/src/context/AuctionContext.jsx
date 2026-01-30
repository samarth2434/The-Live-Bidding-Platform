import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { socketService } from '../services/socketService';
import { apiService } from '../services/apiService';
import { useAuth } from './AuthContext';

const AuctionContext = createContext();

const initialState = {
  items: [],
  serverTimeOffset: 0,
  connectionStatus: 'disconnected',
  notifications: []
};

const auctionReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    
    case 'SET_SERVER_TIME_OFFSET':
      return { ...state, serverTimeOffset: action.payload };
    
    case 'UPDATE_BID':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.itemId
            ? { ...item, currentBid: action.payload.newBid, highestBidder: action.payload.highestBidder }
            : item
        )
      };
    
    case 'SET_CONNECTION_STATUS':
      return { ...state, connectionStatus: action.payload };
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { ...action.payload, id: Date.now() }]
      };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
    
    default:
      return state;
  }
};

export const AuctionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(auctionReducer, initialState);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    // Initialize socket connection
    socketService.connect();
    
    // Set up socket event listeners
    socketService.on('connect', () => {
      dispatch({ type: 'SET_CONNECTION_STATUS', payload: 'connected' });
      socketService.joinAuction(user.username);
    });

    socketService.on('disconnect', () => {
      dispatch({ type: 'SET_CONNECTION_STATUS', payload: 'disconnected' });
    });

    socketService.on('SERVER_TIME_RESPONSE', (data) => {
      const clientTime = Date.now();
      const offset = data.serverTime - clientTime;
      dispatch({ type: 'SET_SERVER_TIME_OFFSET', payload: offset });
    });

    socketService.on('UPDATE_BID', (data) => {
      dispatch({ type: 'UPDATE_BID', payload: data });
      
      // Add notification for bid updates
      const isMyBid = data.highestBidder === user?.username;
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          type: isMyBid ? 'success' : 'info',
          message: isMyBid 
            ? `You're winning with $${data.newBid}!` 
            : `New bid: $${data.newBid}`,
          itemId: data.itemId
        }
      });
    });

    socketService.on('BID_SUCCESS', (data) => {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          type: 'success',
          message: `Bid placed successfully: $${data.bidAmount}`,
          itemId: data.itemId
        }
      });
    });

    socketService.on('BID_ERROR', (data) => {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          type: 'error',
          message: data.error,
          itemId: data.itemId
        }
      });
    });

    // Load initial auction items
    loadAuctionItems();

    return () => {
      socketService.disconnect();
    };
  }, [isAuthenticated, user]);

  const loadAuctionItems = async () => {
    try {
      const response = await apiService.getItems();
      if (response.success) {
        dispatch({ type: 'SET_ITEMS', payload: response.data });
        
        // Sync server time
        const clientTime = Date.now();
        const offset = response.serverTime - clientTime;
        dispatch({ type: 'SET_SERVER_TIME_OFFSET', payload: offset });
      }
    } catch (error) {
      console.error('Failed to load auction items:', error);
    }
  };

  const placeBid = (itemId, bidAmount) => {
    if (user) {
      socketService.placeBid(itemId, bidAmount, user.username);
    }
  };

  const getServerTime = () => {
    return Date.now() + state.serverTimeOffset;
  };

  const removeNotification = (id) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  const value = {
    ...state,
    placeBid,
    getServerTime,
    removeNotification
  };

  return (
    <AuctionContext.Provider value={value}>
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuction = () => {
  const context = useContext(AuctionContext);
  if (!context) {
    throw new Error('useAuction must be used within an AuctionProvider');
  }
  return context;
};