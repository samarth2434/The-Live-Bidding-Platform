import express from 'express';
import { 
  createAuctionItem, 
  updateAuctionItemController, 
  deleteAuctionItemController,
  getAuctionStats,
  getAllUsersController,
  createItemValidation 
} from '../controllers/adminController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authenticateToken);
router.use(requireAdmin);

router.post('/items', createItemValidation, createAuctionItem);
router.put('/items/:itemId', updateAuctionItemController);
router.delete('/items/:itemId', deleteAuctionItemController);
router.get('/stats', getAuctionStats);
router.get('/users', getAllUsersController);

export default router;