import { validationResult } from 'express-validator';
import Inventory from '../models/Inventory.js';

export const addInventoryItem = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const inventoryItem = await Inventory.create({
    ...req.body,
    addedBy: req.user._id,
    sourceType: req.user.role === 'ngo' ? 'ngo' : 'admin'
  });

  return res.status(201).json(inventoryItem);
};

export const getInventoryItems = async (req, res) => {
  const items = await Inventory.find().sort({ createdAt: -1 });
  return res.status(200).json(items);
};

export const updateInventoryItem = async (req, res) => {
  const item = await Inventory.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: 'Inventory item not found' });
  }

  Object.assign(item, req.body);
  await item.save();

  return res.status(200).json(item);
};

export const deleteInventoryItem = async (req, res) => {
  const item = await Inventory.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: 'Inventory item not found' });
  }

  await item.deleteOne();
  return res.status(200).json({ message: 'Inventory item deleted successfully' });
};
