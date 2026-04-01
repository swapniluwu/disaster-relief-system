import mongoose from 'mongoose';

const victimSchema = new mongoose.Schema(
  {
    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    familySize: {
      type: Number,
      required: true,
      min: 1
    },
    severity: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    vulnerability: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    requiredItems: [{
      type: String,
      trim: true
    }],
    priorityScore: {
      type: Number,
      default: 0
    },
    requestStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'fulfilled'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

victimSchema.index({ priorityScore: -1, createdAt: 1 });

const Victim = mongoose.model('Victim', victimSchema);

export default Victim;
