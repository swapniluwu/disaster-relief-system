import { validationResult } from 'express-validator';
import Distribution from '../models/Distribution.js';
import Inventory from '../models/Inventory.js';
import Victim from '../models/Victim.js';

export const createDistribution = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { victim, disaster, assignedVolunteer, items, remarks } = req.body;

  const victimExists = await Victim.findById(victim);
  if (!victimExists) {
    return res.status(404).json({ message: 'Victim request not found' });
  }

  const existingAllocation = await Distribution.findOne({
    victim,
    status: { $in: ['pending', 'in_progress'] }
  });

  // Prevent duplicate active distributions for the same victim.
  if (existingAllocation) {
    return res.status(409).json({ message: 'An active distribution already exists for this victim' });
  }

  for (const entry of items) {
    const stock = await Inventory.findById(entry.inventoryItem);

    if (!stock) {
      return res.status(404).json({ message: `Inventory item not found: ${entry.inventoryItem}` });
    }

    if (stock.quantity < entry.quantity) {
      return res.status(400).json({ message: `Insufficient stock for ${stock.itemName}` });
    }
  }

  // Update stock only after all items pass validation.
  for (const entry of items) {
    const stock = await Inventory.findById(entry.inventoryItem);
    stock.quantity -= entry.quantity;
    await stock.save();
  }

  const distribution = await Distribution.create({
    victim,
    disaster,
    assignedBy: req.user._id,
    assignedVolunteer,
    items,
    remarks
  });

  await victimExists.updateOne({ requestStatus: 'approved' });

  return res.status(201).json(distribution);
};

export const getDistributions = async (req, res) => {
  const distributions = await Distribution.find()
    .populate('victim', 'name location priorityScore')
    .populate('assignedVolunteer', 'name email')
    .populate('items.inventoryItem', 'itemName category unit')
    .sort({ createdAt: -1 });

  return res.status(200).json(distributions);
};

export const updateDistributionStatus = async (req, res) => {
  const { status } = req.body;
  const distribution = await Distribution.findById(req.params.id);

  if (!distribution) {
    return res.status(404).json({ message: 'Distribution record not found' });
  }

  distribution.status = status;

  if (status === 'delivered') {
    distribution.deliveredAt = new Date();

    await Victim.findByIdAndUpdate(distribution.victim, {
      requestStatus: 'fulfilled'
    });
  }

  await distribution.save();
  return res.status(200).json(distribution);
};

export const getDashboardStats = async (req, res) => {
  const [totalVictims, pendingRequests, distributedItemsResult, inventoryStatsResult] = await Promise.all([
    Victim.countDocuments(),
    Victim.countDocuments({ requestStatus: 'pending' }),
    Distribution.aggregate([
      { $unwind: '$items' },
      { $group: { _id: null, totalDistributedItems: { $sum: '$items.quantity' } } }
    ]),
    Inventory.aggregate([
      {
        $group: {
          _id: '$category',
          totalQuantity: { $sum: '$quantity' }
        }
      }
    ])
  ]);

  return res.status(200).json({
    totalVictims,
    pendingRequests,
    totalDistributedItems: distributedItemsResult[0]?.totalDistributedItems || 0,
    inventoryStats: inventoryStatsResult
  });
};
