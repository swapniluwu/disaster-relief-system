import mongoose from 'mongoose';

const distributionItemSchema = new mongoose.Schema(
  {
    inventoryItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Inventory',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  },
  { _id: false }
);

const distributionSchema = new mongoose.Schema(
  {
    victim: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Victim',
      required: true
    },
    disaster: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Disaster'
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    assignedVolunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    items: {
      type: [distributionItemSchema],
      validate: [(arr) => arr.length > 0, 'At least one distribution item is required']
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'delivered'],
      default: 'pending'
    },
    deliveredAt: {
      type: Date
    },
    remarks: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

distributionSchema.index({ victim: 1, disaster: 1, status: 1 });

const Distribution = mongoose.model('Distribution', distributionSchema);

export default Distribution;
