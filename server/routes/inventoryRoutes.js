import express from 'express';
import { body } from 'express-validator';
import {
  addInventoryItem,
  deleteInventoryItem,
  getInventoryItems,
  updateInventoryItem
} from '../controllers/inventoryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router
  .route('/')
  .post(
    protect,
    authorizeRoles('admin', 'ngo'),
    [
      body('itemName').notEmpty().withMessage('Item name is required'),
      body('category').isIn(['food', 'medicine', 'clothes', 'shelter', 'hygiene', 'other']).withMessage('Invalid category'),
      body('quantity').isInt({ min: 0 }).withMessage('Quantity must be 0 or more')
    ],
    addInventoryItem
  )
  .get(protect, getInventoryItems);

router
  .route('/:id')
  .put(protect, authorizeRoles('admin', 'ngo'), updateInventoryItem)
  .delete(protect, authorizeRoles('admin'), deleteInventoryItem);

export default router;
