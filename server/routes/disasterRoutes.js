import express from 'express';
import { body } from 'express-validator';
import {
  createDisaster,
  deleteDisaster,
  getDisasterById,
  getDisasters,
  updateDisaster
} from '../controllers/disasterController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router
  .route('/')
  .post(
    protect,
    authorizeRoles('admin'),
    [
      body('title').notEmpty().withMessage('Title is required'),
      body('location').notEmpty().withMessage('Location is required'),
      body('description').notEmpty().withMessage('Description is required')
    ],
    createDisaster
  )
  .get(protect, getDisasters);

router
  .route('/:id')
  .get(protect, getDisasterById)
  .put(protect, authorizeRoles('admin'), updateDisaster)
  .delete(protect, authorizeRoles('admin'), deleteDisaster);

export default router;
