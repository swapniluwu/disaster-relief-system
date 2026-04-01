import express from 'express';
import { body } from 'express-validator';
import {
  createDistribution,
  getDashboardStats,
  getDistributions,
  updateDistributionStatus
} from '../controllers/distributionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/stats/dashboard', protect, authorizeRoles('admin'), getDashboardStats);

router
  .route('/')
  .post(
    protect,
    authorizeRoles('admin'),
    [
      body('victim').notEmpty().withMessage('Victim ID is required'),
      body('items').isArray({ min: 1 }).withMessage('Items array is required'),
      body('items.*.inventoryItem').notEmpty().withMessage('Inventory item ID is required'),
      body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
    ],
    createDistribution
  )
  .get(protect, authorizeRoles('admin', 'volunteer'), getDistributions);

router.patch(
  '/:id/status',
  protect,
  authorizeRoles('admin', 'volunteer'),
  [body('status').isIn(['pending', 'in_progress', 'delivered'])],
  updateDistributionStatus
);

export default router;
