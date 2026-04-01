import express from 'express';
import { body } from 'express-validator';
import {
  createVictimRequest,
  getMyVictimRequests,
  getVictimRequests,
  updateVictimStatus
} from '../controllers/victimController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post(
  '/',
  protect,
  authorizeRoles('citizen'),
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('location').notEmpty().withMessage('Location is required'),
    body('familySize').isInt({ min: 1 }).withMessage('Family size must be at least 1'),
    body('severity').isInt({ min: 1, max: 10 }).withMessage('Severity must be between 1 and 10'),
    body('vulnerability').optional().isInt({ min: 0, max: 10 }).withMessage('Vulnerability must be between 0 and 10')
  ],
  createVictimRequest
);

router.get('/', protect, authorizeRoles('admin', 'volunteer', 'ngo'), getVictimRequests);
router.get('/my', protect, authorizeRoles('citizen'), getMyVictimRequests);
router.patch(
  '/:id/status',
  protect,
  authorizeRoles('admin', 'volunteer'),
  [body('requestStatus').isIn(['pending', 'approved', 'rejected', 'fulfilled'])],
  updateVictimStatus
);

export default router;
