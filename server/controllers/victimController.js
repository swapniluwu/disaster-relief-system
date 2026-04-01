import { validationResult } from 'express-validator';
import Victim from '../models/Victim.js';
import { calculatePriority } from '../utils/priorityCalculator.js';

export const createVictimRequest = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const payload = {
    ...req.body,
    citizen: req.user._id
  };

  payload.priorityScore = calculatePriority({
    severity: payload.severity,
    familySize: payload.familySize,
    vulnerability: payload.vulnerability
  });

  const victim = await Victim.create(payload);
  return res.status(201).json(victim);
};

export const getVictimRequests = async (req, res) => {
  const victims = await Victim.find().sort({ priorityScore: -1, createdAt: 1 });
  return res.status(200).json(victims);
};

export const getMyVictimRequests = async (req, res) => {
  const victims = await Victim.find({ citizen: req.user._id }).sort({ createdAt: -1 });
  return res.status(200).json(victims);
};

export const updateVictimStatus = async (req, res) => {
  const { requestStatus } = req.body;
  const victim = await Victim.findById(req.params.id);

  if (!victim) {
    return res.status(404).json({ message: 'Victim request not found' });
  }

  victim.requestStatus = requestStatus;
  await victim.save();

  return res.status(200).json(victim);
};
