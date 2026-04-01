import { validationResult } from 'express-validator';
import Disaster from '../models/Disaster.js';

export const createDisaster = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const disaster = await Disaster.create({
    ...req.body,
    createdBy: req.user._id
  });

  return res.status(201).json(disaster);
};

export const getDisasters = async (req, res) => {
  const { active } = req.query;
  const filter = {};

  if (active !== undefined) {
    filter.active = active === 'true';
  }

  const disasters = await Disaster.find(filter).sort({ createdAt: -1 });
  return res.status(200).json(disasters);
};

export const getDisasterById = async (req, res) => {
  const disaster = await Disaster.findById(req.params.id);

  if (!disaster) {
    return res.status(404).json({ message: 'Disaster not found' });
  }

  return res.status(200).json(disaster);
};

export const updateDisaster = async (req, res) => {
  const disaster = await Disaster.findById(req.params.id);

  if (!disaster) {
    return res.status(404).json({ message: 'Disaster not found' });
  }

  Object.assign(disaster, req.body);
  const updatedDisaster = await disaster.save();

  return res.status(200).json(updatedDisaster);
};

export const deleteDisaster = async (req, res) => {
  const disaster = await Disaster.findById(req.params.id);

  if (!disaster) {
    return res.status(404).json({ message: 'Disaster not found' });
  }

  await disaster.deleteOne();
  return res.status(200).json({ message: 'Disaster deleted successfully' });
};
